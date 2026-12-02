import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runBuild } from '../bin/astro-analytics.mjs';
const setup = () => {
 const cwd = mkdtempSync(path.join(os.tmpdir(), 'astro-analytics-build-'));
 mkdirSync(path.join(cwd, 'node_modules/@codeworkslabs/astro-analytics'), { recursive: true });
 writeFileSync(path.join(cwd, 'package.json'), JSON.stringify({ name: 'consumer', scripts: { check: 'astro check', 'build:site': 'astro build' } }));
 writeFileSync(path.join(cwd, 'package-lock.json'), '{}');
 writeFileSync(path.join(cwd, 'node_modules/@codeworkslabs/astro-analytics/package.json'), JSON.stringify({ version: '0.1.1', bin: { 'astro-analytics': './bin/astro-analytics.mjs' } }));
 return cwd;
};
test('normal build refreshes stable latest with enforced peers, then hands off to the installed command', () => {
 const cwd=setup(); const calls=[];
 try { runBuild({cwd,env:{npm_execpath:'npm-cli.js'},execute:(...args)=>{calls.push(args);return {status:0};}});
 assert.equal(calls.length,2);assert.ok(calls[0][1].includes('@codeworkslabs/astro-analytics@latest'));
 assert.ok(calls[0][1].includes('--ignore-scripts'));assert.ok(calls[0][1].includes('--prefer-online'));
 assert.ok(!calls[0][1].includes('--force'));assert.ok(!calls[0][1].includes('--legacy-peer-deps'));
 assert.match(calls[1][1][0],/node_modules.*astro-analytics.*bin.*astro-analytics\.mjs$/);
 assert.deepEqual(calls[1][1].slice(1),['build','--after-refresh']);
 }finally{rmSync(cwd,{recursive:true,force:true});}
});
test('locked reproduction checks, builds and audits without refreshing, and records the actual version', () => {
 const cwd=setup();const calls=[];
 try {runBuild({cwd,locked:true,env:{npm_execpath:'npm-cli.js'},execute:(_node,args)=>{calls.push(args.slice(1));return {status:0};}});
 assert.deepEqual(calls,[['run','check'],['run','build:site'],['audit','--omit=dev']]);
 const receipt=JSON.parse(readFileSync(path.join(cwd,'.local/astro-analytics-build.json'),'utf8'));
 assert.equal(receipt.status,'succeeded');assert.equal(receipt.analytics,'0.1.1');assert.equal(receipt.refresh,'locked');assert.equal(receipt.lockSHA256.length,64);
 }finally{rmSync(cwd,{recursive:true,force:true});}
});
test('an incompatible refresh stops before checks and replaces stale success evidence with failure',()=>{
 const cwd=setup();let calls=0;
 try{assert.throws(()=>runBuild({cwd,env:{npm_execpath:'npm-cli.js'},execute:()=>{calls++;return {status:1};}}),/Build step failed/);
 assert.equal(calls,1);assert.equal(JSON.parse(readFileSync(path.join(cwd,'.local/astro-analytics-build.json'),'utf8')).status,'failed');
 }finally{rmSync(cwd,{recursive:true,force:true});}
});
