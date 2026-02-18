# WorkNest 🏢

> Multi-tenant Employee Portal SaaS — Built with Next.js, Spring Boot & Microsoft Entra ID

---

## What is WorkNest?

WorkNest is a full-featured, multi-tenant employee intranet portal that organizations
can use to centralize internal communications, documents, workflows, and engagement.

---

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | Next.js 14 (App Router)           |
| Language    | TypeScript                        |
| Styling     | CSS Modules + CSS Variables       |
| Auth        | Microsoft Entra ID (OAuth2/JWT)   |
| Backend     | Spring Boot                       |
| Database    | Microsoft SQL Server              |
| Jobs        | Python / Spring Boot              |
| Storage     | Azure Blob Storage                |
| Hosting     | Azure (App Service + Static Web)  |

---

## Project Structure

```
worknest/
├── apps/
│   └── web/                  ← Next.js portal app
│       ├── app/
│       │   ├── (marketing)/  ← Public landing pages
│       │   ├── (auth)/       ← Login, register
│       │   ├── (portal)/     ← Authenticated portal
│       │   └── (admin)/      ← Tenant admin panel
│       ├── components/
│       ├── lib/
│       └── styles/
├── packages/
│   ├── config/               ← Shared types & presets
│   └── utils/                ← Shared utilities
└── backend/                  ← Spring Boot API
```

---

## Core Modules

### Free Tier
- 📢 Announcements
- 📄 Documents & Downloads
- 👥 Staff Directory
- ⚙️ Workflows & Approvals
- 👤 Profile & Settings

### Professional Tier
- 💡 Innovation Hub
- 💼 Job Board
- 🎂 Birthdays
- 🎨 Custom Branding
- 🔕 Remove WorkNest Branding

### Enterprise Tier
- 🔐 SSO (Microsoft Entra ID / SAML)
- 🌐 Custom Domain
- 📊 Analytics
- 🔑 API Access
- 📋 Audit Logs

---

## Multi-Tenant Support

WorkNest supports three tenant identification methods:

| Method       | Example                          |
|--------------|----------------------------------|
| Subdomain    | `acme.worknest.com`              |
| Custom Domain| `portal.acme.com`                |
| Path-based   | `worknest.com/acme`              |

---

## Pricing Tiers

| Tier         | Price            | Users    |
|--------------|------------------|----------|
| Free         | $0               | Up to 25 |
| Professional | $6/user/month    | Up to 200|
| Enterprise   | Custom           | Unlimited|

---

## Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/you/worknest.git
cd worknest
npm install
```

### 2. Configure Environment
```bash
cd apps/web
cp .env.example .env.local
# Edit .env.local with your values
```

### 3. Set Default Tenant
```bash
# In .env.local
NEXT_PUBLIC_DEFAULT_TENANT=creditabank  # or techco, demo
```

### 4. Run Development Server
```bash
npm run dev
# Open http://localhost:3000
```

---

## Industry Presets

WorkNest ships with pre-configured setups for:

- 🏦 **Banking & Finance** — Default: Credit A Bank demo
- 💻 **Technology** — Default: TechCo demo
- 🏥 **Healthcare** — Clinical departments, care workflows
- 🎓 **Education** — Academic departments, staff tools
- 🏢 **Generic** — Neutral demo for any industry

---

## Demo Tenants

| Tenant        | URL (Dev)                    | Tier         |
|---------------|------------------------------|--------------|
| Credit A Bank | localhost:3000?t=creditabank | Enterprise   |
| TechCo        | localhost:3000?t=techco      | Professional |
| Demo          | localhost:3000?t=demo        | Free         |

---

## Backend (Spring Boot)

See `/backend/README.md` for API documentation.

API base: `http://localhost:8080/api`

---

## License

MIT — Free to use, modify and distribute.

---

Built with ❤️ using WorkNest