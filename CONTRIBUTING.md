# Contributing to NexusVerse

Thank you for your interest in contributing to **NexusVerse**! We welcome contributions from developers worldwide to build the next-generation digital learning and gaming ecosystem.

---

## 🚀 Getting Started

1. **Fork the Repository**
   Fork the repo on GitHub and clone your fork locally:
   ```bash
   git clone https://github.com/kalyan123304/project_git.git
   cd project_git
   ```

2. **Branching Strategy**
   Always create a new branch from `main` with a descriptive name:
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

3. **Install Dependencies & Run Tests**
   ```bash
   npm install
   npm test
   ```

---

## 📐 Coding & Architectural Standards

- **Zero External Frontend Dependencies**: All UI components, charts, and game engines must be written in vanilla JavaScript (ES6+), CSS3 custom properties, and semantic HTML5.
- **Node.js Native HTTP**: Server endpoints must utilize native Node.js standard library APIs without heavyweight frameworks.
- **Conventional Commits**: Format your commit messages as:
  - `feat(...)`: A new feature
  - `fix(...)`: A bug fix
  - `docs(...)`: Documentation updates
  - `test(...)`: Adding or updating test cases
  - `ci(...)`: Changes to CI/CD workflows

---

## 📥 Submitting a Pull Request

1. Push your branch to GitHub.
2. Open a Pull Request against the `main` branch.
3. Fill out the Pull Request template with details of your changes and test results.
4. Ensure all automated GitHub Actions CI checks pass.
