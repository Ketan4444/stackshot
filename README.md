# stackshot ⚡

> Auto-detect your project's tech stack and generate a beautiful, badge-rich README in seconds.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CLI](https://img.shields.io/badge/CLI-Tool-blueviolet?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)

---

## ✨ What it does

Point `stackshot` at any project directory and it will:

1. **Detect** your languages, frameworks, databases, and tools automatically
2. **Generate** a professional, badge-rich `README.md` tailored to your stack
3. **Save you 30+ minutes** of writing boilerplate documentation

Works on **JavaScript, TypeScript, Python, Go, Rust, Ruby, PHP, Java, C#** projects and more.

---

## 🚀 Quick Start

\`\`\`bash
npx stackshot scan .
\`\`\`

That's it. Your README.md is ready.

---

## 📦 Installation

\`\`\`bash
# Use without installing
npx stackshot scan .

# Or install globally
npm install -g stackshot
stackshot scan .
\`\`\`

---

## 💻 Usage

\`\`\`bash
# Scan current directory and generate README.md
stackshot scan .

# Scan a specific project folder
stackshot scan /path/to/project

# Preview without writing to disk
stackshot scan . --dry-run

# Save to a custom file
stackshot scan . --output DOCS.md

# Only detect stack (no README generation)
stackshot detect .
\`\`\`

---

## 🔍 What stackshot detects

### Languages
JavaScript, TypeScript, Python, Go, Rust, Java, C#, C++, Ruby, PHP, Swift, Kotlin, Dart, Shell, HTML, CSS, SCSS, Vue, Svelte, and more.

### Frameworks
| Category         | Frameworks |
|------------------|-----------|
| Frontend         | React, Vue, Angular, Svelte, SvelteKit, Astro, Remix |
| Meta-frameworks  | Next.js, Nuxt, SvelteKit |
| Backend (JS)     | Express, Fastify, NestJS, Hono |
| Backend (Python) | Django, FastAPI, Flask, Streamlit |
| Other            | Laravel, Rails, Spring Boot |

### Databases & ORMs
PostgreSQL, MySQL, MongoDB, Redis, SQLite, Prisma, Drizzle, Supabase, Firebase

### Tools & DevOps
Docker, GitHub Actions, ESLint, Prettier, Jest, Vitest, Tailwind CSS, TypeScript, Webpack, Turborepo, pnpm, Yarn, Vite

---

## 🏗️ Project Structure

\`\`\`
stackshot/
├── bin/
│   └── stackshot.js       # CLI entry point
├── src/
│   ├── index.js           # Commander CLI setup
│   ├── detector.js        # Stack detection engine
│   ├── generator.js       # README markdown generator
│   └── printer.js         # Terminal output formatting
├── tests/
│   └── test.js            # Unit tests (17 tests)
└── package.json
\`\`\`

---

## 🤝 Contributing

Contributions are very welcome! Ideas for improvement:
- Add more framework detection rules
- Support for more languages (Elixir, Haskell, etc.)
- Custom README templates
- GitHub Actions badge auto-generation

\`\`\`bash
npm install
npm test
\`\`\`

1. Fork the project
2. Create your branch: \`git checkout -b feature/my-feature\`
3. Commit: \`git commit -m 'Add my feature'\`
4. Push: \`git push origin feature/my-feature\`
5. Open a Pull Request

---

## 📄 License

MIT © [Ketan4444](https://github.com/Ketan4444)

---

<p align="center">
  If stackshot saved you time, consider giving it a ⭐ on GitHub!
</p>
