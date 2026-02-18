# IntraTemplate 🏢

> **Multi-tenant Employee Intranet Portal Template**  
> Built with Next.js 16, React 19, TypeScript & Microsoft Entra ID

A production-ready, customizable employee portal system that supports unlimited organizations with isolated data and custom branding.

---

## ✨ What is IntraTemplate?

IntraTemplate is a full-featured, multi-tenant employee intranet portal that organizations can use to:

- 📢 Share announcements and company news
- 📄 Centralize documents and downloads
- ⚙️ Manage approval workflows
- 💡 Collect and vote on ideas
- 💼 Post internal job openings
- 👥 Browse staff directory
- 🎂 Celebrate team birthdays
- 👤 Manage profiles and settings

**Each tenant gets:**
- Their own subdomain or custom domain
- Isolated database and file storage
- Custom colors, logo, and branding
- Feature toggles based on tier (Free/Pro/Enterprise)

---

## 🚀 Quick Start

```bash
# 1. Clone or download this template
cd /Documents/PersonalProjects/WebDev/IntraTemplate

# 2. Set up GitHub
./setup-github.sh

# 3. Install dependencies
npm install

# 4. Configure
cd apps/web && cp .env.example .env.local

# 5. Start development
cd ../.. && npm run dev
```

**Open:** http://localhost:3000

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16 (App Router) |
| **Language** | TypeScript 5.9 |
| **Styling** | CSS Modules + CSS Variables |
| **Auth** | Microsoft Entra ID (OAuth2/JWT) |
| **Backend** | Spring Boot 3.x |
| **Database** | Microsoft SQL Server |

---

## 📚 Documentation

- [QUICKSTART.md](./QUICKSTART.md) - Get started in 5 minutes
- [docs/INSTALLATION.md](./docs/INSTALLATION.md) - Detailed setup
- [docs/CICD.md](./docs/CICD.md) - Deployment pipelines

---

## 📄 License

MIT License - Free to use, modify, and distribute.

---

**Built for organizations that need modern employee portals** ❤️