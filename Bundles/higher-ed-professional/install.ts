#!/usr/bin/env bun
/**
 * Higher Ed Professional Bundle Installer
 *
 * Copies all 5 packs in this bundle to the user's skills directory.
 * Detects the skills directory automatically or accepts it as an argument.
 *
 * Usage:
 *   bun run Bundles/higher-ed-professional/install.ts
 *   bun run Bundles/higher-ed-professional/install.ts --skills-dir ~/.opencode/skills
 */

import { cpSync, existsSync, mkdirSync } from "fs";
import { join, resolve } from "path";

const ROOT = join(import.meta.dir, "..", "..");
const PACKS_DIR = join(ROOT, "Packs");

const BUNDLE_PACKS = [
  { pack: "pai-paper-processor", skill: "PaperProcessor" },
  { pack: "pai-higher-ed-unit-research", skill: "HigherEdUnitResearch" },
  { pack: "pai-learning-science-expert", skill: "LearningScience" },
  { pack: "pai-leadership-mentor", skill: "LeadershipMentor" },
  { pack: "pai-straight-talk-advisor", skill: "StraightTalkAdvisor" },
];

function detectSkillsDir(): string {
  const candidates = [
    join(process.env.HOME || "", ".claude", "skills"),
    join(process.env.HOME || "", ".opencode", "skills"),
  ];
  for (const dir of candidates) {
    if (existsSync(dir)) return dir;
  }
  return candidates[0]; // Default to Claude Code
}

function main() {
  const args = process.argv.slice(2);
  let skillsDir: string;

  const dirIdx = args.indexOf("--skills-dir");
  if (dirIdx !== -1 && args[dirIdx + 1]) {
    skillsDir = resolve(args[dirIdx + 1]);
  } else {
    skillsDir = detectSkillsDir();
  }

  console.log(`\n📦 Higher Ed Professional Bundle Installer\n`);
  console.log(`Skills directory: ${skillsDir}\n`);

  if (!existsSync(skillsDir)) {
    mkdirSync(skillsDir, { recursive: true });
    console.log(`Created: ${skillsDir}`);
  }

  let installed = 0;
  for (const { pack, skill } of BUNDLE_PACKS) {
    const src = join(PACKS_DIR, pack, "src", "skills", skill);
    const dest = join(skillsDir, skill);

    if (!existsSync(src)) {
      console.log(`⚠️  ${pack}: source not found at ${src}, skipping`);
      continue;
    }

    cpSync(src, dest, { recursive: true });
    console.log(`✅ ${skill} installed`);
    installed++;
  }

  console.log(`\n📊 ${installed}/${BUNDLE_PACKS.length} packs installed`);
  console.log(`\nRun verification checks from each pack's VERIFY.md to confirm.\n`);
}

main();
