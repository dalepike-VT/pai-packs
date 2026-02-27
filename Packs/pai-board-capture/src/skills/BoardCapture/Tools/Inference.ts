#!/usr/bin/env bun
/**
 * ============================================================================
 * INFERENCE - Unified inference tool with three run levels
 * ============================================================================
 *
 * PURPOSE:
 * Single inference tool with configurable speed/capability trade-offs.
 * Auto-detects whether `claude` or `opencode` CLI is available and adapts.
 *
 * LEVELS:
 * - Fast: Haiku - quick tasks, simple generation, basic classification
 * - Standard: Sonnet - balanced reasoning, typical analysis
 * - Smart: Opus - deep reasoning, strategic decisions, complex analysis
 *
 * USAGE:
 *   bun Inference.ts --level fast <system_prompt> <user_prompt>
 *   bun Inference.ts --level standard <system_prompt> <user_prompt>
 *   bun Inference.ts --level smart <system_prompt> <user_prompt>
 *   bun Inference.ts --json --level fast <system_prompt> <user_prompt>
 *   bun Inference.ts --image /path/to/image.jpg --level smart <system_prompt> <user_prompt>
 *
 * BACKENDS:
 *   claude    - Claude Code CLI (subscription-based, no API key needed)
 *   opencode  - OpenCode CLI (uses configured provider/model)
 *
 * ============================================================================
 */

import { spawn, execSync } from "child_process";

export type InferenceLevel = 'fast' | 'standard' | 'smart';
type Backend = 'claude' | 'opencode';

export interface InferenceOptions {
  systemPrompt: string;
  userPrompt: string;
  level?: InferenceLevel;
  expectJson?: boolean;
  timeout?: number;
  imagePath?: string;
}

export interface InferenceResult {
  success: boolean;
  output: string;
  parsed?: unknown;
  error?: string;
  latencyMs: number;
  level: InferenceLevel;
  backend: Backend;
}

// Model mappings per backend
const CLAUDE_MODELS: Record<InferenceLevel, string> = {
  fast: 'haiku',
  standard: 'sonnet',
  smart: 'opus',
};

const OPENCODE_MODELS: Record<InferenceLevel, string> = {
  fast: 'anthropic/claude-haiku-4-5-20251001',
  standard: 'anthropic/claude-sonnet-4-6-20250514',
  smart: 'anthropic/claude-opus-4-6-20250514',
};

const DEFAULT_TIMEOUTS: Record<InferenceLevel, number> = {
  fast: 15000,
  standard: 30000,
  smart: 90000,
};

/**
 * Detect which CLI backend is available. Prefers claude, falls back to opencode.
 */
function detectBackend(): Backend {
  try {
    execSync('which claude', { stdio: 'ignore' });
    return 'claude';
  } catch {
    try {
      execSync('which opencode', { stdio: 'ignore' });
      return 'opencode';
    } catch {
      throw new Error('Neither claude nor opencode CLI found. Install one: https://docs.anthropic.com/en/docs/claude-code or https://opencode.ai');
    }
  }
}

/**
 * Build CLI args for claude backend
 */
function buildClaudeArgs(options: InferenceOptions, level: InferenceLevel, userPrompt: string, hasImage: boolean): string[] {
  return [
    '--print',
    '--model', CLAUDE_MODELS[level],
    ...(hasImage ? ['--tools', 'Read', '--dangerously-skip-permissions'] : []),
    '--output-format', 'text',
    '--setting-sources', '',
    '--system-prompt', options.systemPrompt,
    userPrompt,
  ];
}

/**
 * Build CLI args for opencode backend.
 * OpenCode lacks --system-prompt, so we prepend it to the user prompt.
 */
function buildOpencodeArgs(options: InferenceOptions, level: InferenceLevel, userPrompt: string, hasImage: boolean): string[] {
  // Combine system + user prompt since opencode has no --system-prompt flag
  const combinedPrompt = `<system>\n${options.systemPrompt}\n</system>\n\n${userPrompt}`;

  return [
    '-p', combinedPrompt,
    '-m', OPENCODE_MODELS[level],
    ...(hasImage ? ['--allowedTools', 'view,glob'] : []),
    '-f', 'text',
    '-q',  // quiet mode, no spinner
  ];
}

/**
 * Build environment for the subprocess
 */
function buildEnv(backend: Backend): Record<string, string | undefined> {
  const env = { ...process.env };
  if (backend === 'claude') {
    delete env.ANTHROPIC_API_KEY;
    delete env.CLAUDECODE;
  }
  return env;
}

/**
 * Run inference with configurable level. Auto-detects claude or opencode.
 */
export async function inference(options: InferenceOptions): Promise<InferenceResult> {
  const level = options.level || 'standard';
  const startTime = Date.now();
  const timeout = options.timeout || DEFAULT_TIMEOUTS[level];
  const backend = detectBackend();

  const hasImage = !!options.imagePath;
  const userPrompt = hasImage
    ? `Read the image file at '${options.imagePath}' and then respond to the following:\n\n${options.userPrompt}`
    : options.userPrompt;

  const args = backend === 'claude'
    ? buildClaudeArgs(options, level, userPrompt, hasImage)
    : buildOpencodeArgs(options, level, userPrompt, hasImage);

  const env = buildEnv(backend);

  return new Promise((resolve) => {
    let stdout = '';
    let stderr = '';

    const proc = spawn(backend, args, {
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    proc.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    proc.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    const timeoutId = setTimeout(() => {
      proc.kill('SIGTERM');
      resolve({
        success: false,
        output: '',
        error: `Timeout after ${timeout}ms`,
        latencyMs: Date.now() - startTime,
        level,
        backend,
      });
    }, timeout);

    proc.on('close', (code) => {
      clearTimeout(timeoutId);
      const latencyMs = Date.now() - startTime;

      if (code !== 0) {
        resolve({
          success: false,
          output: stdout,
          error: stderr || `Process exited with code ${code}`,
          latencyMs,
          level,
          backend,
        });
        return;
      }

      const output = stdout.trim();

      if (options.expectJson) {
        const jsonMatch = output.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            const parsed = JSON.parse(jsonMatch[0]);
            resolve({ success: true, output, parsed, latencyMs, level, backend });
            return;
          } catch {
            resolve({ success: false, output, error: 'Failed to parse JSON response', latencyMs, level, backend });
            return;
          }
        }
        resolve({ success: false, output, error: 'No JSON found in response', latencyMs, level, backend });
        return;
      }

      resolve({ success: true, output, latencyMs, level, backend });
    });

    proc.on('error', (err) => {
      clearTimeout(timeoutId);
      resolve({
        success: false,
        output: '',
        error: err.message,
        latencyMs: Date.now() - startTime,
        level,
        backend,
      });
    });
  });
}

/**
 * CLI entry point
 */
async function main() {
  const args = process.argv.slice(2);

  let expectJson = false;
  let timeout: number | undefined;
  let level: InferenceLevel = 'standard';
  let imagePath: string | undefined;
  const positionalArgs: string[] = [];

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--json') {
      expectJson = true;
    } else if (args[i] === '--level' && args[i + 1]) {
      const requestedLevel = args[i + 1].toLowerCase();
      if (['fast', 'standard', 'smart'].includes(requestedLevel)) {
        level = requestedLevel as InferenceLevel;
      } else {
        console.error(`Invalid level: ${args[i + 1]}. Use fast, standard, or smart.`);
        process.exit(1);
      }
      i++;
    } else if (args[i] === '--timeout' && args[i + 1]) {
      timeout = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--image' && args[i + 1]) {
      imagePath = args[i + 1];
      i++;
    } else {
      positionalArgs.push(args[i]);
    }
  }

  if (positionalArgs.length < 2) {
    console.error('Usage: bun Inference.ts [--level fast|standard|smart] [--json] [--timeout <ms>] [--image <path>] <system_prompt> <user_prompt>');
    process.exit(1);
  }

  const [systemPrompt, userPrompt] = positionalArgs;

  const result = await inference({
    systemPrompt,
    userPrompt,
    level,
    expectJson,
    timeout,
    imagePath,
  });

  if (result.success) {
    if (expectJson && result.parsed) {
      console.log(JSON.stringify(result.parsed));
    } else {
      console.log(result.output);
    }
  } else {
    console.error(`Error (${result.backend}): ${result.error}`);
    process.exit(1);
  }
}

if (import.meta.main) {
  main().catch(console.error);
}
