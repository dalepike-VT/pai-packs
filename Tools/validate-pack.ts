#!/usr/bin/env bun
/**
 * PAI Pack Validator (Forked from upstream PAI)
 *
 * Validates that packs meet completeness and portability requirements:
 * - Required files: README.md, INSTALL.md, VERIFY.md
 * - Skill/agent packs: SKILL.md with valid workflow references
 * - Plugin packs: package.json present
 * - Personal reference detection (no leaked paths, emails, API keys)
 * - Cross-pack independence check
 *
 * Usage:
 *   bun run Tools/validate-pack.ts                      # Validate all packs
 *   bun run Tools/validate-pack.ts pai-higher-ed-unit-research     # Validate specific pack
 *   bun run Tools/validate-pack.ts --changed-only        # Validate changed packs (CI)
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'fs';
import { join, basename, relative } from 'path';

const ROOT_DIR = join(import.meta.dir, '..');
const PACKS_DIR = join(ROOT_DIR, 'Packs');
const BLOCKLIST_PATH = join(ROOT_DIR, '.personal-refs-blocklist');

// Pack type classification based on README.md frontmatter
type PackType = 'skill' | 'agent' | 'plugin' | 'unknown';

interface ValidationResult {
  pack: string;
  type: PackType;
  valid: boolean;
  errors: string[];
  warnings: string[];
}

function loadBlocklist(): string[] {
  if (!existsSync(BLOCKLIST_PATH)) return [];
  return readFileSync(BLOCKLIST_PATH, 'utf-8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'));
}

function detectPackType(packDir: string): PackType {
  const readmePath = join(packDir, 'README.md');
  if (!existsSync(readmePath)) return 'unknown';

  const content = readFileSync(readmePath, 'utf-8');
  // Extract type from YAML frontmatter
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (frontmatterMatch) {
    const typeMatch = frontmatterMatch[1].match(/^type:\s*(.+)$/m);
    if (typeMatch) {
      const type = typeMatch[1].trim().toLowerCase();
      if (type === 'skill') return 'skill';
      if (type === 'agent') return 'agent';
      if (type === 'plugin') return 'plugin';
    }
  }
  return 'unknown';
}

function findSkillMd(packDir: string): string | null {
  // Check root
  if (existsSync(join(packDir, 'SKILL.md'))) {
    return join(packDir, 'SKILL.md');
  }
  // Check src/skills/*/SKILL.md (mirrored install path)
  const skillsDir = join(packDir, 'src', 'skills');
  if (existsSync(skillsDir)) {
    const skills = readdirSync(skillsDir, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => join(skillsDir, d.name, 'SKILL.md'))
      .filter(p => existsSync(p));
    if (skills.length > 0) return skills[0];
  }
  return null;
}

function extractWorkflowRefs(skillMdContent: string): string[] {
  const refs: string[] = [];
  const workflowPattern = /Workflows\/([A-Za-z0-9_-]+\.md)/g;
  let match;
  while ((match = workflowPattern.exec(skillMdContent)) !== null) {
    refs.push(match[1]);
  }
  return [...new Set(refs)];
}

function getAllSourceFiles(dir: string): string[] {
  const files: string[] = [];
  if (!existsSync(dir)) return files;

  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      files.push(...getAllSourceFiles(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function checkPersonalRefs(packDir: string, blocklist: string[]): { file: string; pattern: string; line: number }[] {
  const violations: { file: string; pattern: string; line: number }[] = [];
  if (blocklist.length === 0) return violations;

  const srcDir = join(packDir, 'src');
  const files = getAllSourceFiles(srcDir);

  for (const filePath of files) {
    // Skip binary files
    const ext = filePath.split('.').pop()?.toLowerCase();
    if (['png', 'jpg', 'jpeg', 'gif', 'ico', 'woff', 'woff2', 'ttf', 'eot'].includes(ext || '')) continue;

    try {
      const content = readFileSync(filePath, 'utf-8');
      const lines = content.split('\n');
      for (let i = 0; i < lines.length; i++) {
        for (const pattern of blocklist) {
          if (lines[i].includes(pattern)) {
            violations.push({
              file: relative(packDir, filePath),
              pattern,
              line: i + 1
            });
          }
        }
      }
    } catch {
      // Skip files that can't be read as text
    }
  }
  return violations;
}

function checkCrossPackRefs(packDir: string, packName: string, allPackNames: string[]): string[] {
  const violations: string[] = [];
  const otherPacks = allPackNames.filter(n => n !== packName);
  if (otherPacks.length === 0) return violations;

  const srcDir = join(packDir, 'src');
  const files = getAllSourceFiles(srcDir);

  for (const filePath of files) {
    const ext = filePath.split('.').pop()?.toLowerCase();
    if (['png', 'jpg', 'jpeg', 'gif', 'ico', 'woff', 'woff2', 'ttf', 'eot'].includes(ext || '')) continue;

    try {
      const content = readFileSync(filePath, 'utf-8');
      for (const other of otherPacks) {
        // Check for direct pack directory references
        if (content.includes(`Packs/${other}`) || content.includes(`pai-packs/${other}`)) {
          violations.push(`${relative(packDir, filePath)} references pack "${other}"`);
        }
      }
    } catch {
      // Skip
    }
  }
  return violations;
}

function validatePack(packName: string, allPackNames: string[], blocklist: string[]): ValidationResult {
  const packDir = join(PACKS_DIR, packName);
  const result: ValidationResult = {
    pack: packName,
    type: 'unknown',
    valid: true,
    errors: [],
    warnings: []
  };

  if (!existsSync(packDir)) {
    result.valid = false;
    result.errors.push(`Pack directory not found: ${packDir}`);
    return result;
  }

  result.type = detectPackType(packDir);

  // Check required files
  const requiredFiles = ['README.md', 'INSTALL.md', 'VERIFY.md'];
  for (const file of requiredFiles) {
    if (!existsSync(join(packDir, file))) {
      result.errors.push(`Missing required file: ${file}`);
      result.valid = false;
    }
  }

  // Check src/ directory exists
  if (!existsSync(join(packDir, 'src'))) {
    result.errors.push('Missing src/ directory');
    result.valid = false;
  }

  // Check README.md has YAML frontmatter
  const readmePath = join(packDir, 'README.md');
  if (existsSync(readmePath)) {
    const readme = readFileSync(readmePath, 'utf-8');
    if (!readme.startsWith('---')) {
      result.warnings.push('README.md missing YAML frontmatter');
    }
  }

  // Type-specific validation
  if (result.type === 'skill' || result.type === 'agent') {
    const skillMdPath = findSkillMd(packDir);
    if (!skillMdPath) {
      result.valid = false;
      result.errors.push(`${result.type} pack missing SKILL.md`);
    } else {
      const skillMdContent = readFileSync(skillMdPath, 'utf-8');
      const workflowRefs = extractWorkflowRefs(skillMdContent);

      if (workflowRefs.length === 0) {
        result.warnings.push('No workflow references found in SKILL.md');
      } else {
        const skillDir = join(skillMdPath, '..');
        const workflowsDir = join(skillDir, 'Workflows');
        for (const ref of workflowRefs) {
          if (!existsSync(join(workflowsDir, ref))) {
            result.valid = false;
            result.errors.push(`Missing workflow: Workflows/${ref} (referenced in SKILL.md)`);
          }
        }
      }
    }
  } else if (result.type === 'plugin') {
    // Plugin packs should have package.json
    if (!existsSync(join(packDir, 'src', 'package.json')) && !existsSync(join(packDir, 'package.json'))) {
      result.warnings.push('Plugin pack has no package.json');
    }
  }

  if (result.type === 'unknown') {
    result.warnings.push('Pack type not detected from README.md frontmatter (expected type: skill|agent|plugin)');
  }

  // Personal reference check
  const personalViolations = checkPersonalRefs(packDir, blocklist);
  for (const v of personalViolations) {
    result.valid = false;
    result.errors.push(`Personal reference in ${v.file}:${v.line} - pattern: "${v.pattern}"`);
  }

  // Cross-pack independence check
  const crossPackViolations = checkCrossPackRefs(packDir, packName, allPackNames);
  for (const v of crossPackViolations) {
    result.valid = false;
    result.errors.push(`Cross-pack dependency: ${v}`);
  }

  return result;
}

function validateAllPacks(blocklist: string[]): ValidationResult[] {
  if (!existsSync(PACKS_DIR)) {
    // No packs directory = no packs to validate (valid for empty scaffold)
    return [];
  }

  const packs = readdirSync(PACKS_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .filter(name => !name.startsWith('.'));

  const results: ValidationResult[] = [];
  for (const pack of packs) {
    results.push(validatePack(pack, packs, blocklist));
  }
  return results;
}

function printResults(results: ValidationResult[]): boolean {
  let hasErrors = false;

  console.log('\n📦 PAI Pack Validation Results\n');
  console.log('═'.repeat(60));

  if (results.length === 0) {
    console.log('\n  No packs found in Packs/ directory.');
    console.log('  This is valid for an empty scaffold.\n');
    console.log('═'.repeat(60));
    console.log('\n✅ Validation PASSED (0 packs)\n');
    return true;
  }

  const typeIcons: Record<PackType, string> = {
    skill: '🎯',
    agent: '🤖',
    plugin: '🔌',
    unknown: '❓'
  };

  for (const result of results) {
    const icon = result.valid ? '✅' : '❌';
    const typeIcon = typeIcons[result.type];

    console.log(`\n${icon} ${result.pack} ${typeIcon} (${result.type})`);

    for (const error of result.errors) {
      hasErrors = true;
      console.log(`   ❌ ${error}`);
    }

    for (const warning of result.warnings) {
      console.log(`   ⚠️  ${warning}`);
    }

    if (result.valid && result.errors.length === 0 && result.warnings.length === 0) {
      console.log('   All checks passed');
    }
  }

  console.log('\n' + '═'.repeat(60));

  const valid = results.filter(r => r.valid).length;
  const total = results.length;
  console.log(`\n📊 Summary: ${valid}/${total} packs valid`);

  if (hasErrors) {
    console.log('\n❌ Validation FAILED - fix errors before merging\n');
  } else {
    console.log('\n✅ Validation PASSED\n');
  }

  return !hasErrors;
}

// Main
const args = process.argv.slice(2);
const blocklist = loadBlocklist();

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
PAI Pack Validator

Usage:
  bun run Tools/validate-pack.ts                      # Validate all packs
  bun run Tools/validate-pack.ts pai-higher-ed-unit-research     # Validate specific pack
  bun run Tools/validate-pack.ts --changed-only        # Validate changed packs (CI)

Pack Types:
  - Skill packs (🎯): Must have SKILL.md with valid workflow references
  - Agent packs (🤖): Must have SKILL.md (same as skill)
  - Plugin packs (🔌): Should have package.json

Checks:
  - Required files: README.md, INSTALL.md, VERIFY.md, src/
  - YAML frontmatter in README.md
  - Personal reference detection (.personal-refs-blocklist)
  - Cross-pack independence (no pack references another)
`);
  process.exit(0);
}

let results: ValidationResult[];

if (args.length > 0 && !args[0].startsWith('--')) {
  const allPacks = existsSync(PACKS_DIR)
    ? readdirSync(PACKS_DIR, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)
    : [];
  results = [validatePack(args[0], allPacks, blocklist)];
} else {
  results = validateAllPacks(blocklist);
}

const success = printResults(results);
process.exit(success ? 0 : 1);
