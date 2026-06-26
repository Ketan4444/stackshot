'use strict';
const fs = require('fs');
const path = require('path');

// ── Language detection by file extension ────────────────────────────────────
const LANGUAGE_MAP = {
  '.js': 'JavaScript', '.mjs': 'JavaScript', '.cjs': 'JavaScript',
  '.ts': 'TypeScript', '.tsx': 'TypeScript',
  '.py': 'Python',
  '.java': 'Java',
  '.go': 'Go',
  '.rs': 'Rust',
  '.rb': 'Ruby',
  '.php': 'PHP',
  '.cs': 'C#',
  '.cpp': 'C++', '.cc': 'C++', '.cxx': 'C++',
  '.c': 'C',
  '.swift': 'Swift',
  '.kt': 'Kotlin',
  '.dart': 'Dart',
  '.vue': 'Vue',
  '.svelte': 'Svelte',
  '.html': 'HTML', '.htm': 'HTML',
  '.css': 'CSS', '.scss': 'SCSS', '.sass': 'SASS', '.less': 'LESS',
  '.sh': 'Shell', '.bash': 'Shell',
  '.r': 'R', '.R': 'R',
  '.lua': 'Lua',
  '.ex': 'Elixir', '.exs': 'Elixir',
  '.hs': 'Haskell',
  '.ml': 'OCaml',
  '.scala': 'Scala',
};

// ── Framework detection rules ────────────────────────────────────────────────
const FRAMEWORK_RULES = [
  // JS Frameworks
  { name: 'React',      files: [], pkg: ['react'],           icon: '⚛️'  },
  { name: 'Next.js',    files: ['next.config.js','next.config.ts'], pkg: ['next'], icon: '▲' },
  { name: 'Vue',        files: ['vue.config.js'],            pkg: ['vue'],            icon: '💚' },
  { name: 'Nuxt',       files: ['nuxt.config.js','nuxt.config.ts'], pkg: ['nuxt'],   icon: '💚' },
  { name: 'Angular',    files: ['angular.json'],             pkg: ['@angular/core'],  icon: '🔴' },
  { name: 'Svelte',     files: ['svelte.config.js'],         pkg: ['svelte'],         icon: '🔥' },
  { name: 'SvelteKit',  files: ['svelte.config.js'],         pkg: ['@sveltejs/kit'],  icon: '🔥' },
  { name: 'Vite',       files: ['vite.config.js','vite.config.ts'], pkg: ['vite'],   icon: '⚡' },
  { name: 'Astro',      files: ['astro.config.mjs'],         pkg: ['astro'],          icon: '🚀' },
  { name: 'Remix',      files: ['remix.config.js'],          pkg: ['@remix-run/react'], icon: '💿' },
  // Backend JS
  { name: 'Express',    files: [],                           pkg: ['express'],        icon: '🚂' },
  { name: 'Fastify',    files: [],                           pkg: ['fastify'],        icon: '⚡' },
  { name: 'NestJS',     files: [],                           pkg: ['@nestjs/core'],   icon: '🐈' },
  { name: 'Hono',       files: [],                           pkg: ['hono'],           icon: '🔥' },
  // Python
  { name: 'Django',     files: ['manage.py','settings.py'],  pkg: [],                 icon: '🎸' },
  { name: 'FastAPI',    files: [],                           pipPkg: ['fastapi'],     icon: '⚡' },
  { name: 'Flask',      files: [],                           pipPkg: ['flask'],       icon: '🌶️' },
  { name: 'Streamlit',  files: [],                           pipPkg: ['streamlit'],   icon: '🎈' },
  // Other
  { name: 'Laravel',    files: ['artisan'],                  pkg: [],                 icon: '🔴' },
  { name: 'Rails',      files: ['Gemfile','config/routes.rb'], pkg: [],               icon: '💎' },
  { name: 'Spring Boot',files: ['pom.xml'],                  pkg: [],                 icon: '☕' },
];

// ── Database / infra detection ───────────────────────────────────────────────
const INFRA_RULES = [
  { name: 'PostgreSQL', files: [], pkg: ['pg','postgres','@supabase/supabase-js'], pipPkg: ['psycopg2','asyncpg'] },
  { name: 'MySQL',      files: [], pkg: ['mysql','mysql2'],       pipPkg: ['mysql-connector-python','pymysql'] },
  { name: 'MongoDB',    files: [], pkg: ['mongoose','mongodb'],   pipPkg: ['pymongo'] },
  { name: 'Redis',      files: [], pkg: ['redis','ioredis'],      pipPkg: ['redis'] },
  { name: 'SQLite',     files: ['*.db','*.sqlite'], pkg: ['better-sqlite3','sqlite3'], pipPkg: ['sqlite3'] },
  { name: 'Prisma',     files: ['prisma/schema.prisma'], pkg: ['@prisma/client'],     pipPkg: [] },
  { name: 'Drizzle',    files: ['drizzle.config.ts','drizzle.config.js'], pkg: ['drizzle-orm'], pipPkg: [] },
  { name: 'Supabase',   files: [],  pkg: ['@supabase/supabase-js'], pipPkg: [] },
  { name: 'Firebase',   files: [],  pkg: ['firebase'],             pipPkg: ['firebase-admin'] },
];

// ── Tooling detection ────────────────────────────────────────────────────────
const TOOL_RULES = [
  { name: 'Docker',       files: ['Dockerfile','docker-compose.yml','docker-compose.yaml'] },
  { name: 'GitHub Actions', files: ['.github/workflows'] },
  { name: 'ESLint',       files: ['.eslintrc','.eslintrc.js','.eslintrc.json','.eslintrc.yml'] },
  { name: 'Prettier',     files: ['.prettierrc','.prettierrc.js','.prettierrc.json'] },
  { name: 'Jest',         files: ['jest.config.js','jest.config.ts'], pkg: ['jest'] },
  { name: 'Vitest',       files: ['vitest.config.js','vitest.config.ts'], pkg: ['vitest'] },
  { name: 'Tailwind CSS', files: ['tailwind.config.js','tailwind.config.ts'], pkg: ['tailwindcss'] },
  { name: 'TypeScript',   files: ['tsconfig.json'] },
  { name: 'Webpack',      files: ['webpack.config.js'], pkg: ['webpack'] },
  { name: 'Turborepo',    files: ['turbo.json'] },
  { name: 'pnpm',         files: ['pnpm-lock.yaml'] },
  { name: 'Yarn',         files: ['yarn.lock'] },
];

function readJSON(filePath) {
  try { return JSON.parse(fs.readFileSync(filePath, 'utf8')); }
  catch { return null; }
}

function fileExists(dir, f) {
  // support glob-like *.ext check
  if (f.startsWith('*')) {
    const ext = f.slice(1);
    try {
      return fs.readdirSync(dir).some(n => n.endsWith(ext));
    } catch { return false; }
  }
  return fs.existsSync(path.join(dir, f));
}

function countFilesByExt(dir, ignore = ['node_modules', '.git', 'dist', 'build', '.next', '__pycache__', 'venv', '.venv']) {
  const counts = {};
  function walk(current, depth) {
    if (depth > 6) return;
    let entries;
    try { entries = fs.readdirSync(current, { withFileTypes: true }); }
    catch { return; }
    for (const e of entries) {
      if (ignore.includes(e.name)) continue;
      const full = path.join(current, e.name);
      if (e.isDirectory()) walk(full, depth + 1);
      else {
        const ext = path.extname(e.name).toLowerCase();
        if (ext) counts[ext] = (counts[ext] || 0) + 1;
      }
    }
  }
  walk(dir, 0);
  return counts;
}

function detectLanguages(dir) {
  const counts = countFilesByExt(dir);
  const langCounts = {};
  for (const [ext, count] of Object.entries(counts)) {
    const lang = LANGUAGE_MAP[ext];
    if (lang) langCounts[lang] = (langCounts[lang] || 0) + count;
  }
  return Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang]) => lang);
}

function getPkgDeps(pkgJson) {
  if (!pkgJson) return [];
  return [
    ...Object.keys(pkgJson.dependencies || {}),
    ...Object.keys(pkgJson.devDependencies || {}),
  ];
}

function getPipDeps(dir) {
  const deps = [];
  for (const f of ['requirements.txt', 'Pipfile', 'pyproject.toml']) {
    const fp = path.join(dir, f);
    if (fs.existsSync(fp)) {
      const content = fs.readFileSync(fp, 'utf8').toLowerCase();
      deps.push(content);
    }
  }
  return deps.join('\n');
}

function detectFrameworks(dir, pkgDeps, pipContent) {
  const found = [];
  for (const rule of FRAMEWORK_RULES) {
    const fileMatch = (rule.files || []).some(f => fileExists(dir, f));
    const pkgMatch  = (rule.pkg || []).some(p => pkgDeps.includes(p));
    const pipMatch  = (rule.pipPkg || []).some(p => pipContent.includes(p));
    if (fileMatch || pkgMatch || pipMatch) found.push({ name: rule.name, icon: rule.icon });
  }
  return found;
}

function detectInfra(dir, pkgDeps, pipContent) {
  const found = [];
  for (const rule of INFRA_RULES) {
    const fileMatch = (rule.files || []).some(f => fileExists(dir, f));
    const pkgMatch  = (rule.pkg || []).some(p => pkgDeps.includes(p));
    const pipMatch  = (rule.pipPkg || []).some(p => pipContent.includes(p));
    if (fileMatch || pkgMatch || pipMatch) found.push(rule.name);
  }
  return found;
}

function detectTools(dir, pkgDeps) {
  const found = [];
  for (const rule of TOOL_RULES) {
    const fileMatch = (rule.files || []).some(f => fileExists(dir, f));
    const pkgMatch  = (rule.pkg || []).some(p => pkgDeps.includes(p));
    if (fileMatch || pkgMatch) found.push(rule.name);
  }
  return found;
}

function detectProjectType(pkgJson, languages, frameworks) {
  const fnames = frameworks.map(f => f.name);
  if (fnames.some(f => ['Next.js','Nuxt','Remix','Astro','SvelteKit'].includes(f))) return 'Full Stack Web App';
  if (fnames.some(f => ['React','Vue','Angular','Svelte'].includes(f))) return 'Frontend Web App';
  if (fnames.some(f => ['Express','Fastify','NestJS','Django','FastAPI','Flask'].includes(f))) return 'Backend / API Server';
  if (pkgJson && pkgJson.bin) return 'CLI Tool';
  if (languages.includes('Python') && !frameworks.length) return 'Python Script / Library';
  if (languages.includes('TypeScript') || languages.includes('JavaScript')) return 'JavaScript / Node.js Project';
  return 'Software Project';
}

function getProjectName(dir, pkgJson) {
  if (pkgJson && pkgJson.name) return pkgJson.name;
  return path.basename(dir);
}

function getProjectDescription(pkgJson) {
  return (pkgJson && pkgJson.description) || '';
}

function detect(targetDir) {
  const dir = path.resolve(targetDir);
  const pkgJson = readJSON(path.join(dir, 'package.json'));
  const pkgDeps = getPkgDeps(pkgJson);
  const pipContent = getPipDeps(dir);

  const languages  = detectLanguages(dir);
  const frameworks = detectFrameworks(dir, pkgDeps, pipContent);
  const databases  = detectInfra(dir, pkgDeps, pipContent);
  const tools      = detectTools(dir, pkgDeps);
  const type       = detectProjectType(pkgJson, languages, frameworks);
  const name       = getProjectName(dir, pkgJson);
  const description = getProjectDescription(pkgJson);

  const hasReadme = fs.existsSync(path.join(dir, 'README.md')) ||
                    fs.existsSync(path.join(dir, 'readme.md'));

  return { name, description, type, languages, frameworks, databases, tools, hasReadme, dir };
}

module.exports = { detect };
