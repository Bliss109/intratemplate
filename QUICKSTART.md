# IntraTemplate - Quick Start

## 📍 Your Project Location

```
/Documents/PersonalProjects/WebDev/IntraTemplate/
```

---

## 🚀 Getting Started (First Time)

### 1. Open Terminal in Project Directory

```bash
cd /Documents/PersonalProjects/WebDev/IntraTemplate
```

### 2. Set Up GitHub Repository

```bash
# Run the setup script
./setup-github.sh

# Follow the prompts:
# - Enter your GitHub username
# - Enter repository name (default: intratemplate)
```

### 3. Create GitHub Repository

Go to: https://github.com/new

```
Repository name: intratemplate
Description: Multi-tenant employee intranet portal template
Visibility: Public or Private (your choice)

☑️ Skip "Initialize with README" (we already have one)
☑️ Skip "Add .gitignore" (we have one)
```

Click **"Create repository"**

### 4. Push to GitHub

```bash
git push -u origin main
```

### 5. Install Dependencies

```bash
npm install
```

### 6. Configure Environment

```bash
cd apps/web
cp .env.example .env.local

# Edit .env.local
# Set: NEXT_PUBLIC_DEFAULT_TENANT=creditabank
```

### 7. Start Development Server

```bash
cd ../..
npm run dev
```

Open: **http://localhost:3000**

---

## 📂 Project Structure

```
IntraTemplate/
├── apps/web/              ← Next.js frontend
│   ├── app/              ← Pages (App Router)
│   ├── components/       ← React components
│   └── lib/              ← Utilities
├── packages/
│   ├── config/           ← Types & configs
│   ├── utils/            ← Shared utilities
│   └── ui/               ← Shared components
├── backend/              ← Spring Boot API (to be built)
├── .github/workflows/    ← CI/CD pipelines
└── docs/                 ← Documentation
```

---

## 🎯 Available Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Run production build

# Code Quality
npm run lint             # Lint all code
npm run type-check       # TypeScript check

# Utilities
npm run clean            # Clean all builds
```

---

## 🏢 Demo Tenants

Test different industries:

| Tenant | URL | Industry |
|--------|-----|----------|
| Credit A Bank | localhost:3000?tenant=creditabank | Banking |
| TechCo | localhost:3000?tenant=techco | Technology |
| Demo | localhost:3000?tenant=demo | Generic |

---

## 📚 Documentation

- [README.md](./README.md) - Full overview
- [docs/INSTALLATION.md](./docs/INSTALLATION.md) - Detailed setup
- [docs/CICD.md](./docs/CICD.md) - CI/CD pipelines
- [apps/web/README.md](./apps/web/README.md) - Frontend docs

---

## 🔧 Troubleshooting

### Port already in use
```bash
npx kill-port 3000
# OR
PORT=3001 npm run dev
```

### Module not found
```bash
npm run clean
npm install
```

### Git issues
```bash
git remote -v  # Check remote
git status     # Check status
```

---

## ✅ Next Steps

1. ✅ Set up GitHub ← **START HERE**
2. ⬜ Install dependencies
3. ⬜ Start dev server
4. ⬜ Explore dashboard
5. ⬜ Build first module
6. ⬜ Set up backend
7. ⬜ Deploy to staging

---

**Need help?** Check `docs/INSTALLATION.md` for detailed instructions.