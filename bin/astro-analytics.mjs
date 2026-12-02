#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const packageName = '@codeworkslabs/astro-analytics';
export function runBuild({ cwd = process.cwd(), env = process.env, locked = false, refreshed = false, execute = spawnSync, now = () => new Date().toISOString() } = {}) {
  const project = JSON.parse(readFileSync(path.join(cwd, 'package.json'), 'utf8'));
  if (project.name === packageName) throw new Error('Use this command in a consumer site, not the Analytics package itself.');
  if (!project.scripts?.check || !project.scripts?.['build:site']) throw new Error('Define check and build:site scripts before using astro-analytics build.');
  if (/astro-analytics\s+build/.test(project.scripts.check + project.scripts['build:site'])) throw new Error('check and build:site must not call astro-analytics build recursively.');
  if (!env.npm_execpath) throw new Error('Run this command through an npm script.');
  const receiptPath = path.join(cwd, '.local/astro-analytics-build.json');
  const receipt = { startedAt: now(), status: 'running', refresh: locked ? 'locked' : 'npm-latest-stable', node: process.version };
  const save = () => { mkdirSync(path.dirname(receiptPath), { recursive: true }); writeFileSync(receiptPath, JSON.stringify(receipt, null, 2) + '\n'); };
  const run = (args) => {
    const result = execute(process.execPath, [env.npm_execpath, ...args], { cwd, env, stdio: 'inherit', shell: false });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Build step failed (${result.status ?? 'signal'}): npm ${args.join(' ')}`);
  };
  save();
  try {
    if (!locked && !refreshed) {
      run(['install', '--save-exact', '--prefer-online', '--ignore-scripts', '--no-audit', '--no-fund', `${packageName}@latest`]);
      const installedPath = path.join(cwd, 'node_modules', packageName);
      const installed = JSON.parse(readFileSync(path.join(installedPath, 'package.json'), 'utf8'));
      if (!/^\d+\.\d+\.\d+$/.test(installed.version)) throw new Error('The stable latest tag resolved to a prerelease.');
      // Continue with the newly installed command, not the version that started this process.
      const cli = installed.bin?.['astro-analytics'];
      if (typeof cli !== 'string' || !cli.startsWith('./bin/')) throw new Error('The refreshed package does not expose its supported build command.');
      const result = execute(process.execPath, [path.join(installedPath, cli), 'build', '--after-refresh'], { cwd, env, stdio: 'inherit', shell: false });
      if (result.error) throw result.error;
      if (result.status !== 0) throw new Error(`Refreshed Analytics build failed (${result.status ?? 'signal'}).`);
      return;
    }
    const installed = JSON.parse(readFileSync(path.join(cwd, 'node_modules', packageName, 'package.json'), 'utf8'));
    receipt.analytics = installed.version;
    if (refreshed && !/^\d+\.\d+\.\d+$/.test(installed.version)) throw new Error('The stable latest tag resolved to a prerelease.');
    run(['run', 'check']);
    run(['run', 'build:site']);
    run(['audit', '--omit=dev']);
    receipt.lockSHA256 = createHash('sha256').update(readFileSync(path.join(cwd, 'package-lock.json'))).digest('hex');
    receipt.completedAt = now(); receipt.status = 'succeeded'; save();
    console.log(`Analytics ${receipt.analytics}; ${receipt.refresh}; checks, build and production audit succeeded.`);
  } catch (error) {
    receipt.status = 'failed'; receipt.completedAt = now(); receipt.error = error instanceof Error ? error.message : String(error); save();
    throw error;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...flags] = process.argv.slice(2);
  if (command !== 'build' || flags.some(flag => !['--locked', '--after-refresh'].includes(flag)) || (flags.includes('--locked') && flags.includes('--after-refresh'))) {
    console.error('Usage: astro-analytics build [--locked]'); process.exitCode = 1;
  } else {
    try { runBuild({ locked: flags.includes('--locked'), refreshed: flags.includes('--after-refresh') }); }
    catch (error) { console.error(error instanceof Error ? error.message : error); process.exitCode = 1; }
  }
}
