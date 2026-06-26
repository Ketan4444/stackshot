'use strict';

const LANG_BADGES = {
  'JavaScript': 'https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black',
  'TypeScript': 'https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white',
  'Python':     'https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white',
  'Java':       'https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white',
  'Go':         'https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white',
  'Rust':       'https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white',
  'Ruby':       'https://img.shields.io/badge/Ruby-CC342D?style=for-the-badge&logo=ruby&logoColor=white',
  'PHP':        'https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white',
  'C#':         'https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=c-sharp&logoColor=white',
  'C++':        'https://img.shields.io/badge/C++-00599C?style=for-the-badge&logo=c%2B%2B&logoColor=white',
  'Swift':      'https://img.shields.io/badge/Swift-FA7343?style=for-the-badge&logo=swift&logoColor=white',
  'Kotlin':     'https://img.shields.io/badge/Kotlin-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white',
  'Dart':       'https://img.shields.io/badge/Dart-0175C2?style=for-the-badge&logo=dart&logoColor=white',
  'HTML':       'https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white',
  'CSS':        'https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white',
  'SCSS':       'https://img.shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white',
  'Shell':      'https://img.shields.io/badge/Shell-121011?style=for-the-badge&logo=gnu-bash&logoColor=white',
  'Vue':        'https://img.shields.io/badge/Vue-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white',
  'Svelte':     'https://img.shields.io/badge/Svelte-FF3E00?style=for-the-badge&logo=svelte&logoColor=white',
};

const FRAMEWORK_BADGES = {
  'React':      'https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB',
  'Next.js':    'https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white',
  'Vue':        'https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D',
  'Nuxt':       'https://img.shields.io/badge/Nuxt-002E3B?style=for-the-badge&logo=nuxt.js&logoColor=00DC82',
  'Angular':    'https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white',
  'Svelte':     'https://img.shields.io/badge/Svelte-FF3E00?style=for-the-badge&logo=svelte&logoColor=white',
  'SvelteKit':  'https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white',
  'Astro':      'https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white',
  'Remix':      'https://img.shields.io/badge/Remix-000000?style=for-the-badge&logo=remix&logoColor=white',
  'Vite':       'https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white',
  'Express':    'https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white',
  'Fastify':    'https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white',
  'NestJS':     'https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white',
  'Django':     'https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white',
  'FastAPI':    'https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white',
  'Flask':      'https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white',
  'Streamlit':  'https://img.shields.io/badge/Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white',
  'Laravel':    'https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white',
  'Rails':      'https://img.shields.io/badge/Rails-CC0000?style=for-the-badge&logo=ruby-on-rails&logoColor=white',
  'Spring Boot':'https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white',
  'Hono':       'https://img.shields.io/badge/Hono-E36002?style=for-the-badge&logo=hono&logoColor=white',
  'Tailwind CSS':'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white',
};

const DB_BADGES = {
  'PostgreSQL': 'https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white',
  'MySQL':      'https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white',
  'MongoDB':    'https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white',
  'Redis':      'https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white',
  'SQLite':     'https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white',
  'Prisma':     'https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white',
  'Supabase':   'https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white',
  'Firebase':   'https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black',
  'Drizzle':    'https://img.shields.io/badge/Drizzle-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black',
};

const TOOL_BADGES = {
  'Docker':          'https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white',
  'GitHub Actions':  'https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white',
  'ESLint':          'https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white',
  'Prettier':        'https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black',
  'Jest':            'https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white',
  'Vitest':          'https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white',
  'Tailwind CSS':    'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white',
  'TypeScript':      'https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white',
  'Webpack':         'https://img.shields.io/badge/Webpack-8DD6F9?style=for-the-badge&logo=webpack&logoColor=black',
  'Turborepo':       'https://img.shields.io/badge/Turborepo-EF4444?style=for-the-badge&logo=turborepo&logoColor=white',
  'pnpm':            'https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white',
  'Yarn':            'https://img.shields.io/badge/Yarn-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white',
  'Vite':            'https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white',
};

function badge(url, alt) {
  return `![${alt}](${url})`;
}

function getInstallSection(stack) {
  const { languages, frameworks, tools } = stack;
  const fnames = frameworks.map(f => f.name);
  const isPython = languages.includes('Python') && !languages.includes('JavaScript');
  const hasYarn = tools.includes('Yarn');
  const hasPnpm = tools.includes('pnpm');

  let install = '';

  if (isPython) {
    install = `\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/${stack.name}.git
cd ${stack.name}

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\\Scripts\\activate

# Install dependencies
pip install -r requirements.txt
\`\`\``;
  } else {
    const pm = hasPnpm ? 'pnpm' : hasYarn ? 'yarn' : 'npm';
    const installCmd = pm === 'npm' ? 'npm install' : `${pm} install`;
    const devCmd = pm === 'npm' ? 'npm run dev' : `${pm} dev`;
    const buildCmd = pm === 'npm' ? 'npm run build' : `${pm} build`;

    install = `\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/${stack.name}.git
cd ${stack.name}

# Install dependencies
${installCmd}

# Start development server
${devCmd}
\`\`\``;
  }

  return install;
}

function getUsageSection(stack) {
  const { type, frameworks } = stack;
  const fnames = frameworks.map(f => f.name);

  if (type === 'CLI Tool') {
    return `\`\`\`bash
# Run the CLI
node bin/${stack.name}.js --help

# Example usage
node bin/${stack.name}.js <command> [options]
\`\`\``;
  }

  if (fnames.includes('FastAPI') || fnames.includes('Flask') || fnames.includes('Django')) {
    return `\`\`\`bash
# Run the server
python main.py
# or
uvicorn main:app --reload

# API available at http://localhost:8000
\`\`\``;
  }

  return `\`\`\`bash
# Development
npm run dev

# Build for production
npm run build

# Run tests
npm test
\`\`\``;
}

function generate(stack) {
  const {
    name, description, type, languages,
    frameworks, databases, tools, dir
  } = stack;

  const displayName = name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());

  const desc = description || `A ${type.toLowerCase()} built with ${
    frameworks.length ? frameworks.map(f => f.name).join(', ') : languages[0] || 'modern technologies'
  }.`;

  // Build badge rows
  const langBadges   = languages.filter(l => LANG_BADGES[l]).map(l => badge(LANG_BADGES[l], l));
  const frameBadges  = frameworks.filter(f => FRAMEWORK_BADGES[f.name]).map(f => badge(FRAMEWORK_BADGES[f.name], f.name));
  const dbBadges     = databases.filter(d => DB_BADGES[d]).map(d => badge(DB_BADGES[d], d));
  const toolBadges   = tools.filter(t => TOOL_BADGES[t]).map(t => badge(TOOL_BADGES[t], t));

  const allBadges = [...langBadges, ...frameBadges, ...dbBadges, ...toolBadges];

  const techTableRows = [];
  if (languages.length)        techTableRows.push(`| Languages  | ${languages.join(', ')} |`);
  if (frameworks.length)       techTableRows.push(`| Frameworks | ${frameworks.map(f => `${f.icon} ${f.name}`).join(', ')} |`);
  if (databases.length)        techTableRows.push(`| Databases  | ${databases.join(', ')} |`);
  if (tools.length)            techTableRows.push(`| Tools      | ${tools.join(', ')} |`);

  const readme = `# ${displayName}

> ${desc}

${allBadges.join('\n')}

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

${displayName} is a **${type}** that ${desc.toLowerCase().replace(/^a /, '')}

<!-- Add your project overview here -->

## 🛠️ Tech Stack

| Category   | Technologies |
|------------|-------------|
${techTableRows.join('\n')}

## 🚀 Getting Started

### Prerequisites

${languages.includes('Python')
  ? '- Python 3.8 or higher\n- pip'
  : '- Node.js 14 or higher\n- npm / yarn / pnpm'}

### Installation

${getInstallSection(stack)}

## 💻 Usage

${getUsageSection(stack)}

## 📁 Project Structure

\`\`\`
${name}/
├── src/              # Source files
├── tests/            # Test files
${tools.includes('Docker') ? '├── Dockerfile\n├── docker-compose.yml\n' : ''}${tools.includes('GitHub Actions') ? '├── .github/\n│   └── workflows/\n' : ''}├── README.md
└── package.json
\`\`\`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Generated with ❤️ by <a href="https://github.com/Ketan4444/stackshot">stackshot</a>
</p>
`;

  return readme;
}

module.exports = { generate };
