#!/usr/bin/env bun
/**
 * BoardCapture - Whiteboard-to-Structured-Content Pipeline
 *
 * Takes a photo of a physical whiteboard and produces a multi-format output
 * package through a Claude Vision pipeline.
 *
 * Usage:
 *   bun BoardCapture.ts <image-path> [--output <dir>] [--enhance] [--quick]
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { resolve, extname, basename } from "node:path";
import { execSync } from "node:child_process";
import { inference } from "./Inference.ts";

// ── Helpers ──────────────────────────────────────────────────────────────

function log(msg: string) {
  process.stderr.write(msg + "\n");
  // Also write to a log file for debugging when stderr is swallowed
  try {
    const { appendFileSync } = require("fs");
    appendFileSync("/tmp/boardcapture-latest.log", msg + "\n");
  } catch { /* best-effort */ }
}

function timestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function extractTitle(pkg: Record<string, unknown>): string | undefined {
  // Try to extract title from structured_summary YAML frontmatter
  const summary = (pkg.structured_summary as string) || "";
  const titleMatch = summary.match(/^title:\s*["']?(.+?)["']?\s*$/m);
  if (titleMatch) return titleMatch[1];
  return undefined;
}

function getOutputBaseDir(): string {
  return process.env.BOARDCAPTURE_OUTPUT_DIR || process.cwd();
}

function loadPrompt(name: string): string {
  const promptPath = resolve(import.meta.dir, "prompts", `${name}.md`);
  if (!existsSync(promptPath)) {
    throw new Error(`Prompt file not found: ${promptPath}`);
  }
  return readFileSync(promptPath, "utf-8");
}

function resolveOutputDir(explicitOutput: string | undefined, pkg: Record<string, unknown>): string {
  // If --output was provided, use it directly
  if (explicitOutput) return explicitOutput;

  const baseDir = getOutputBaseDir();
  const title = extractTitle(pkg);

  if (title) {
    const slug = slugify(title);
    const candidate = resolve(baseDir, slug);
    // If folder already exists, append timestamp to avoid overwriting
    if (existsSync(candidate)) {
      return resolve(baseDir, `${slug}-${timestamp()}`);
    }
    return candidate;
  }

  // Fallback: timestamp-based name
  return resolve(baseDir, `boardcapture-${timestamp()}`);
}

// ── Image Validation & Conversion ────────────────────────────────────────

const SUPPORTED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".heic", ".webp"]);
const IMAGE_MAGIC_BYTES: Record<string, number[]> = {
  jpg: [0xff, 0xd8, 0xff],
  png: [0x89, 0x50, 0x4e, 0x47],
  webp: [0x52, 0x49, 0x46, 0x46], // RIFF
};

function validateImage(filePath: string): void {
  if (!existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const ext = extname(filePath).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(ext)) {
    throw new Error(`Unsupported format: ${ext}. Supported: ${[...SUPPORTED_EXTENSIONS].join(", ")}`);
  }

  // Check magic bytes for non-HEIC formats
  if (ext !== ".heic") {
    const buffer = readFileSync(filePath).slice(0, 8);
    const bytes = [...buffer];
    const isValid = Object.values(IMAGE_MAGIC_BYTES).some(magic =>
      magic.every((byte, i) => bytes[i] === byte)
    );
    if (!isValid) {
      throw new Error(`File does not appear to be a valid image: ${filePath}`);
    }
  }
}

function prepareImage(filePath: string, enhance: boolean): string {
  const ext = extname(filePath).toLowerCase();
  let prepared = resolve(filePath);

  // Convert HEIC to JPEG via sips (macOS native)
  if (ext === ".heic") {
    const jpegPath = `/tmp/boardcapture-${Date.now()}.jpg`;
    try {
      execSync(`sips -s format jpeg "${prepared}" --out "${jpegPath}" 2>/dev/null`);
      prepared = jpegPath;
      log("  Converted HEIC to JPEG");
    } catch {
      throw new Error("Failed to convert HEIC. Ensure sips is available (macOS native).");
    }
  }

  // Check file size and downscale if > 4MB
  const stats = statSync(prepared);
  if (stats.size > 4 * 1024 * 1024) {
    const resizedPath = `/tmp/boardcapture-resized-${Date.now()}.jpg`;
    try {
      execSync(`magick "${prepared}" -resize 2048x2048\\> -quality 85 "${resizedPath}" 2>/dev/null`);
      prepared = resizedPath;
      log("  Downscaled image (was >4MB)");
    } catch {
      log("  Warning: Could not downscale large image (imagemagick not found). Proceeding with original.");
    }
  }

  // Enhancement preprocessing
  if (enhance) {
    const enhancedPath = `/tmp/boardcapture-enhanced-${Date.now()}.jpg`;
    try {
      execSync(`magick "${prepared}" -auto-orient -normalize -contrast-stretch 0.5%x0.5% "${enhancedPath}" 2>/dev/null`);
      prepared = enhancedPath;
      log("  Enhanced image (auto-orient, normalize, contrast-stretch)");
    } catch {
      log("  Warning: --enhance requires imagemagick. Proceeding without enhancement.");
    }
  }

  return prepared;
}

// ── Pipeline Passes ──────────────────────────────────────────────────────

async function runPass1(imagePath: string): Promise<string> {
  log("[1/3] Extracting content from whiteboard...");
  const systemPrompt = loadPrompt("pass1-extraction");

  const result = await inference({
    systemPrompt,
    userPrompt: "Analyze this whiteboard image and produce a complete extraction following your instructions.",
    imagePath,
    level: "smart",
    timeout: 120000,
  });

  if (!result.success) {
    throw new Error(`Pass 1 failed: ${result.error}`);
  }

  return result.output;
}

async function runPass2(pass1Output: string, imagePath: string): Promise<Record<string, unknown>> {
  log("[2/3] Analyzing structure and relationships...");
  const systemPrompt = loadPrompt("pass2-analysis");

  const result = await inference({
    systemPrompt,
    userPrompt: `Here is the raw extraction from the whiteboard:\n\n${pass1Output}\n\nAnalyze this extraction and produce the structural analysis JSON as specified in your instructions.`,
    imagePath,
    level: "smart",
    expectJson: true,
    timeout: 120000,
  });

  if (!result.success) {
    throw new Error(`Pass 2 failed: ${result.error}`);
  }

  return result.parsed as Record<string, unknown>;
}

async function runPass3(pass1Output: string, pass2Output: Record<string, unknown>): Promise<Record<string, unknown>> {
  log("[3/3] Generating output package...");
  const systemPrompt = loadPrompt("pass3-generation");

  // Pass 3 generates 4 full markdown documents as a single JSON blob.
  // This produces substantial output, so use smart tier with a 300s timeout.
  const result = await inference({
    systemPrompt,
    userPrompt: `Here is the raw extraction:\n\n${pass1Output}\n\nHere is the structural analysis:\n\n${JSON.stringify(pass2Output, null, 2)}\n\nGenerate the complete output package as specified in your instructions.`,
    level: "smart",
    expectJson: true,
    timeout: 300000,
  });

  if (!result.success) {
    throw new Error(`Pass 3 failed: ${result.error}`);
  }

  return result.parsed as Record<string, unknown>;
}

async function runQuickMode(imagePath: string): Promise<Record<string, unknown>> {
  log("[1/1] Processing whiteboard (quick mode)...");
  const systemPrompt = loadPrompt("quick-mode");

  const result = await inference({
    systemPrompt,
    userPrompt: "Analyze this whiteboard image and produce the complete output package following your instructions.",
    imagePath,
    level: "smart",
    expectJson: true,
    timeout: 120000,
  });

  if (!result.success) {
    throw new Error(`Quick mode failed: ${result.error}`);
  }

  return result.parsed as Record<string, unknown>;
}

// ── Output Writing ───────────────────────────────────────────────────────

function writeOutputPackage(outputDir: string, pkg: Record<string, unknown>, pass1Raw?: string): void {
  mkdirSync(outputDir, { recursive: true });

  // raw-extraction.md
  const rawContent = (pkg.raw_extraction as string) || pass1Raw || "";
  writeFileSync(resolve(outputDir, "raw-extraction.md"), rawContent);
  log(`  Written: raw-extraction.md`);

  // structured-summary.md
  const summary = (pkg.structured_summary as string) || "";
  writeFileSync(resolve(outputDir, "structured-summary.md"), summary);
  log(`  Written: structured-summary.md`);

  // diagrams/
  const diagrams = (pkg.diagrams as Array<{ filename: string; content: string }>) || [];
  if (diagrams.length > 0) {
    const diagramDir = resolve(outputDir, "diagrams");
    mkdirSync(diagramDir, { recursive: true });
    for (const diagram of diagrams) {
      writeFileSync(resolve(diagramDir, diagram.filename), diagram.content);
      log(`  Written: diagrams/${diagram.filename}`);
    }
  }

  // follow-up.md
  const followUp = (pkg.follow_up as string) || "";
  writeFileSync(resolve(outputDir, "follow-up.md"), followUp);
  log(`  Written: follow-up.md`);
}

// ── CLI Entry Point ──────────────────────────────────────────────────────

async function main() {
  const args = process.argv.slice(2);

  // Parse arguments
  let outputDir: string | undefined;
  let enhance = false;
  let quick = false;
  let imagePath: string | undefined;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--output" && args[i + 1]) {
      outputDir = args[i + 1];
      i++;
    } else if (args[i] === "--enhance") {
      enhance = true;
    } else if (args[i] === "--quick") {
      quick = true;
    } else if (args[i] === "--help" || args[i] === "-h") {
      console.log(`BoardCapture - Whiteboard-to-Structured-Content Pipeline

Usage:
  bun BoardCapture.ts <image-path> [options]

Options:
  --output <dir>    Output directory (overrides BOARDCAPTURE_OUTPUT_DIR)
  --enhance         Preprocess image with imagemagick (auto-orient, contrast, glare reduction)
  --quick           Single-pass mode for simple boards (faster, less detailed)
  --help, -h        Show this help

Environment:
  BOARDCAPTURE_OUTPUT_DIR    Base directory for reports (default: current directory)
                             Subdirectory named from whiteboard title, e.g.:
                             $BOARDCAPTURE_OUTPUT_DIR/generative-ai-strategic-planning/

Supported formats: JPEG, PNG, HEIC, WEBP

Examples:
  bun BoardCapture.ts whiteboard.jpg
  bun BoardCapture.ts meeting-photo.heic --enhance --output ./meeting-notes/
  bun BoardCapture.ts simple-board.png --quick
  BOARDCAPTURE_OUTPUT_DIR=~/reports bun BoardCapture.ts whiteboard.jpg`);
      process.exit(0);
    } else if (!imagePath) {
      imagePath = args[i];
    }
  }

  if (!imagePath) {
    console.error("Error: Image path required.\nUsage: bun BoardCapture.ts <image-path> [--output <dir>] [--enhance] [--quick]");
    process.exit(1);
  }

  // Resolve paths
  imagePath = resolve(imagePath);

  // Determine output base (--output flag overrides env var)
  const explicitOutput = outputDir ? resolve(outputDir) : undefined;

  try {
    // Validate and prepare image
    log(`\nBoardCapture - Processing: ${basename(imagePath)}`);
    validateImage(imagePath);
    const preparedImage = prepareImage(imagePath, enhance);

    let finalOutputDir: string;

    if (quick) {
      // Quick mode: single pass
      const pkg = await runQuickMode(preparedImage);
      finalOutputDir = resolveOutputDir(explicitOutput, pkg);
      writeOutputPackage(finalOutputDir, pkg);
    } else {
      // Full pipeline: three passes
      let pass1Output: string;
      try {
        pass1Output = await runPass1(preparedImage);
      } catch (err) {
        throw new Error(`Pipeline failed at Pass 1: ${(err as Error).message}`);
      }

      let pass2Output: Record<string, unknown>;
      try {
        pass2Output = await runPass2(pass1Output, preparedImage);
      } catch (err) {
        // Partial recovery: save Pass 1 output
        log("\nPass 2 failed. Saving partial results...");
        const fallbackDir = explicitOutput || resolve(getOutputBaseDir(), `boardcapture-${timestamp()}`);
        mkdirSync(fallbackDir, { recursive: true });
        writeFileSync(resolve(fallbackDir, "raw-extraction.md"), pass1Output);
        log(`  Written: raw-extraction.md (partial - Pass 2 failed)`);
        throw new Error(`Pipeline failed at Pass 2: ${(err as Error).message}`);
      }

      let pass3Output: Record<string, unknown>;
      try {
        pass3Output = await runPass3(pass1Output, pass2Output);
      } catch (err) {
        // Partial recovery: save Pass 1 + Pass 2 outputs
        log("\nPass 3 failed. Saving partial results...");
        const fallbackDir = explicitOutput || resolve(getOutputBaseDir(), `boardcapture-${timestamp()}`);
        mkdirSync(fallbackDir, { recursive: true });
        writeFileSync(resolve(fallbackDir, "raw-extraction.md"), pass1Output);
        writeFileSync(resolve(fallbackDir, "structural-analysis.json"), JSON.stringify(pass2Output, null, 2));
        log(`  Written: raw-extraction.md, structural-analysis.json (partial - Pass 3 failed)`);
        throw new Error(`Pipeline failed at Pass 3: ${(err as Error).message}`);
      }

      finalOutputDir = resolveOutputDir(explicitOutput, pass3Output);
      writeOutputPackage(finalOutputDir, pass3Output, pass1Output);
    }

    log(`\nDone. Output: ${finalOutputDir}/\n`);
  } catch (err) {
    console.error(`\nError: ${(err as Error).message}`);
    process.exit(1);
  }
}

if (import.meta.main) {
  main().catch(console.error);
}
