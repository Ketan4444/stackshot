# Contributing to stackshot

Thank you for your interest in contributing! Here's how to get started.

## Setup

```bash
git clone https://github.com/Ketan4444/stackshot.git
cd stackshot
npm install
```

## Running Tests

```bash
npm test
```

All 17 tests should pass before submitting a PR.

## Adding Framework Detection

To add a new framework, edit `src/detector.js` and add an entry to `FRAMEWORK_RULES`:

```js
{ name: 'MyFramework', files: ['my.config.js'], pkg: ['my-framework'], icon: '🔥' },
```

- `files`: config files that indicate the framework is used
- `pkg`: npm package names in dependencies
- `pipPkg`: Python pip package names

## Adding Badge Support

To add a badge for a new framework or language, edit `src/generator.js` and add to the relevant `*_BADGES` object:

```js
const FRAMEWORK_BADGES = {
  'MyFramework': 'https://img.shields.io/badge/MyFramework-COLOR?style=for-the-badge&logo=...',
  ...
};
```

## Pull Request Guidelines

- Keep PRs focused on a single change
- Add tests for new detection rules
- Update README if you add new detected stacks
- Run `npm test` before submitting
