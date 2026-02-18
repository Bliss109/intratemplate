# 🎯 IntraTemplate - Local Setup Instructions

## Step 1: Move to Your Project Directory

### Option A: On Your Local Machine

```bash
# Download the IntraTemplate folder from outputs
# Move it to your desired location:
mv ~/Downloads/IntraTemplate /Documents/PersonalProjects/WebDev/

# Navigate to the directory
cd /Documents/PersonalProjects/WebDev/IntraTemplate
```

### Option B: If Starting Fresh

```bash
# Create the directory structure
mkdir -p /Documents/PersonalProjects/WebDev
cd /Documents/PersonalProjects/WebDev

# Download or clone IntraTemplate here
```

---

## Step 2: Initialize GitHub Repository

### Make the setup script executable (Mac/Linux)

```bash
chmod +x setup-github.sh
```

### Run the GitHub setup

```bash
./setup-github.sh
```

**The script will ask you:**
1. Your GitHub username
2. Repository name (default: `intratemplate`)

---

## Step 3: Create Repository on GitHub

Go to: **https://github.com/new**

```
Repository name: intratemplate
Description: Multi-tenant employee intranet portal template
Public or Private: Your choice

❌ DO NOT check "Initialize with README"
❌ DO NOT check "Add .gitignore"
❌ DO NOT check "Choose a license"
```

Click **"Create repository"**

---

## Step 4: Push to GitHub

```bash
git push -u origin main
```

**Your repository is now on GitHub!** 🎉

---

## Step 5: Install Dependencies

```bash
# This installs all workspace packages
npm install
```

**Wait 3-5 minutes** for the first install.

---

## Step 6: Configure Environment

```bash
cd apps/web
cp .env.example .env.local
```

Edit `.env.local` and set:

```bash
NEXT_PUBLIC_DEFAULT_TENANT=creditabank
```

---

## Step 7: Start Development Server

```bash
# Go back to root
cd ../..

# Start the dev server
npm run dev
```

**Open your browser:** http://localhost:3000

---

## ✅ Verification Checklist

- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] Dependencies installed (`node_modules/` exists)
- [ ] `.env.local` created and configured
- [ ] Dev server running on localhost:3000
- [ ] Can see IntraTemplate dashboard

---

## 🎯 Test Different Tenants

Once the dev server is running, try:

- **Banking:** http://localhost:3000?tenant=creditabank
- **Tech:** http://localhost:3000?tenant=techco
- **Generic:** http://localhost:3000?tenant=demo

Each tenant has different:
- Colors and theme
- Company name
- Departments
- Available features (based on tier)

---

## 🔧 Common Issues & Fixes

### "Command not found: npm"

Install Node.js from: https://nodejs.org/

### "Permission denied: setup-github.sh"

```bash
chmod +x setup-github.sh
```

### "Port 3000 already in use"

```bash
# Kill the process
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

### "Cannot find module '@worknest/config'"

```bash
npm run clean
npm install
```

---

## 📂 Your File Structure Should Look Like

```
/Documents/PersonalProjects/WebDev/IntraTemplate/
├── .git/                      ← Git repository
├── .github/workflows/         ← CI/CD pipelines
├── apps/web/                  ← Next.js app
├── packages/                  ← Shared packages
├── node_modules/              ← Dependencies
├── docs/                      ← Documentation
├── .gitignore                 ← Git ignore rules
├── package.json               ← Root package file
├── README.md                  ← Main readme
├── QUICKSTART.md              ← Quick start guide
└── setup-github.sh            ← GitHub setup script
```

---

## 🚀 Next Steps After Setup

1. ✅ **Explore the Dashboard**
   - Visit http://localhost:3000
   - Click through the navigation
   - See the different modules

2. ✅ **Read the Documentation**
   - Open `docs/INSTALLATION.md`
   - Review `docs/CICD.md` for deployment

3. ✅ **Customize Your First Tenant**
   - Edit `packages/config/industry.presets.ts`
   - Modify colors, departments, workflows

4. ✅ **Build Your First Module**
   - Start with announcements or documents
   - Follow the existing patterns

5. ✅ **Set Up Backend** (optional)
   - See `backend/README.md` (when created)
   - Connect Spring Boot API

---

## 📞 Need Help?

Check these resources:

- **Quick Start:** `QUICKSTART.md`
- **Installation:** `docs/INSTALLATION.md`
- **CI/CD:** `docs/CICD.md`
- **GitHub Issues:** Create an issue in your repo

---

**You're all set! Happy coding!** 🎉