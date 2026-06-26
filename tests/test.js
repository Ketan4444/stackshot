'use strict';
const assert = require('assert');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { detect } = require('../src/detector');
const { generate } = require('../src/generator');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ ${name}`);
    passed++;
  } catch (err) {
    console.log(`  ❌ ${name}`);
    console.log(`     ${err.message}`);
    failed++;
  }
}

function makeTmpDir(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stackshot-test-'));
  for (const [name, content] of Object.entries(files)) {
    const full = path.join(dir, name);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  }
  return dir;
}

function cleanup(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

console.log('\n🧪 Running stackshot tests...\n');

// ── Detector tests ────────────────────────────────────────────────────────────

test('detects JavaScript from .js files', () => {
  const dir = makeTmpDir({ 'index.js': 'console.log("hello")', 'app.js': '' });
  const stack = detect(dir);
  assert.ok(stack.languages.includes('JavaScript'), 'Expected JavaScript');
  cleanup(dir);
});

test('detects TypeScript from tsconfig.json', () => {
  const dir = makeTmpDir({
    'tsconfig.json': '{}',
    'src/index.ts': 'const x: number = 1;',
  });
  const stack = detect(dir);
  assert.ok(stack.languages.includes('TypeScript'), 'Expected TypeScript');
  assert.ok(stack.tools.includes('TypeScript'), 'Expected TypeScript in tools');
  cleanup(dir);
});

test('detects React from package.json dependencies', () => {
  const dir = makeTmpDir({
    'package.json': JSON.stringify({ name: 'my-app', dependencies: { react: '^18.0.0' } }),
    'src/App.jsx': 'export default function App() {}',
  });
  const stack = detect(dir);
  assert.ok(stack.frameworks.some(f => f.name === 'React'), 'Expected React framework');
  cleanup(dir);
});

test('detects Next.js from next.config.js', () => {
  const dir = makeTmpDir({
    'next.config.js': 'module.exports = {}',
    'package.json': JSON.stringify({ dependencies: { next: '^14.0.0', react: '^18.0.0' } }),
  });
  const stack = detect(dir);
  assert.ok(stack.frameworks.some(f => f.name === 'Next.js'), 'Expected Next.js');
  cleanup(dir);
});

test('detects Python from .py files', () => {
  const dir = makeTmpDir({ 'main.py': 'print("hello")', 'utils.py': '' });
  const stack = detect(dir);
  assert.ok(stack.languages.includes('Python'), 'Expected Python');
  cleanup(dir);
});

test('detects Django from manage.py', () => {
  const dir = makeTmpDir({
    'manage.py': '#!/usr/bin/env python',
    'settings.py': 'DEBUG = True',
  });
  const stack = detect(dir);
  assert.ok(stack.frameworks.some(f => f.name === 'Django'), 'Expected Django');
  cleanup(dir);
});

test('detects Docker from Dockerfile', () => {
  const dir = makeTmpDir({ 'Dockerfile': 'FROM node:18\nRUN npm install' });
  const stack = detect(dir);
  assert.ok(stack.tools.includes('Docker'), 'Expected Docker');
  cleanup(dir);
});

test('detects MongoDB from package.json', () => {
  const dir = makeTmpDir({
    'package.json': JSON.stringify({ dependencies: { mongoose: '^7.0.0' } }),
  });
  const stack = detect(dir);
  assert.ok(stack.databases.includes('MongoDB'), 'Expected MongoDB');
  cleanup(dir);
});

test('detects Tailwind from tailwind.config.js', () => {
  const dir = makeTmpDir({ 'tailwind.config.js': 'module.exports = { content: [] }' });
  const stack = detect(dir);
  assert.ok(stack.tools.includes('Tailwind CSS'), 'Expected Tailwind CSS');
  cleanup(dir);
});

test('detects project name from package.json', () => {
  const dir = makeTmpDir({
    'package.json': JSON.stringify({ name: 'my-cool-project', dependencies: {} }),
  });
  const stack = detect(dir);
  assert.strictEqual(stack.name, 'my-cool-project');
  cleanup(dir);
});

test('uses directory name when no package.json', () => {
  const dir = makeTmpDir({ 'main.py': '' });
  const stack = detect(dir);
  assert.ok(stack.name.length > 0, 'Expected a non-empty name');
  cleanup(dir);
});

test('flags existing README.md', () => {
  const dir = makeTmpDir({ 'README.md': '# Hello', 'index.js': '' });
  const stack = detect(dir);
  assert.strictEqual(stack.hasReadme, true);
  cleanup(dir);
});

// ── Generator tests ───────────────────────────────────────────────────────────

test('generates valid markdown with project name', () => {
  const dir = makeTmpDir({
    'package.json': JSON.stringify({ name: 'test-project', dependencies: { react: '^18' } }),
    'src/App.jsx': '',
  });
  const stack = detect(dir);
  const readme = generate(stack);
  assert.ok(readme.includes('Test Project') || readme.includes('test-project'), 'Expected project name');
  cleanup(dir);
});

test('generates README with Tech Stack section', () => {
  const dir = makeTmpDir({
    'package.json': JSON.stringify({ name: 'demo', dependencies: { express: '^4' } }),
  });
  const stack = detect(dir);
  const readme = generate(stack);
  assert.ok(readme.includes('## 🛠️ Tech Stack'), 'Expected Tech Stack section');
  cleanup(dir);
});

test('generates README with Contributing section', () => {
  const dir = makeTmpDir({ 'index.py': '' });
  const stack = detect(dir);
  const readme = generate(stack);
  assert.ok(readme.includes('## 🤝 Contributing'), 'Expected Contributing section');
  cleanup(dir);
});

test('includes shields.io badges for detected languages', () => {
  const dir = makeTmpDir({
    'package.json': JSON.stringify({ dependencies: {} }),
    'src/app.ts': 'const x = 1;',
    'tsconfig.json': '{}',
  });
  const stack = detect(dir);
  const readme = generate(stack);
  assert.ok(readme.includes('shields.io'), 'Expected shields.io badges');
  cleanup(dir);
});

test('generated README includes stackshot credit', () => {
  const dir = makeTmpDir({ 'index.js': '' });
  const stack = detect(dir);
  const readme = generate(stack);
  assert.ok(readme.includes('stackshot'), 'Expected stackshot credit');
  cleanup(dir);
});

// ── Summary ───────────────────────────────────────────────────────────────────

console.log(`\n${passed + failed} tests: ${passed} passed, ${failed} failed\n`);
if (failed > 0) process.exit(1);
