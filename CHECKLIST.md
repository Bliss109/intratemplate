# ✅ IntraTemplate Setup Checklist

Follow this checklist to get IntraTemplate fully set up.

---

## 📥 Part 1: Initial Setup (First Time Only)

### ☐ Step 1: Download IntraTemplate
- [ ] Download the `IntraTemplate` folder from outputs
- [ ] Move to `/Documents/PersonalProjects/WebDev/`

### ☐ Step 2: Navigate to Directory
```bash
cd /Documents/PersonalProjects/WebDev/IntraTemplate
```

### ☐ Step 3: Verify Files
```bash
ls -la
```
You should see:
- `apps/` directory
- `packages/` directory  
- `package.json`
- `setup-github.sh`
- `README.md`

---

## 🔗 Part 2: GitHub Setup

### ☐ Step 4: Make Script Executable
```bash
chmod +x setup-github.sh
```

### ☐ Step 5: Run GitHub Setup Script
```bash
./setup-github.sh
```
When prompted, enter:
- Your GitHub username: `_______________`
- Repository name: `intratemplate` (or custom name)

### ☐ Step 6: Create GitHub Repository
1. Go to: https://github.com/new
2. Repository name: `intratemplate`
3. Description: `Multi-tenant employee intranet portal`
4. **IMPORTANT:** Do NOT initialize with README
5. Click "Create repository"

### ☐ Step 7: Push to GitHub
```bash
git push -u origin main
```

### ☐ Step 8: Verify on GitHub
- [ ] Visit `https://github.com/YOUR_USERNAME/intratemplate`
- [ ] Confirm all files are there
- [ ] Check that you see the folder structure

---

## 📦 Part 3: Install Dependencies

### ☐ Step 9: Install All Packages
```bash
npm install
```
⏱️ This takes 3-5 minutes on first install

### ☐ Step 10: Verify Installation
```bash
# Check that node_modules exists
ls node_modules/@worknest
```
You should see: `config`, `utils`, `ui`

---

## ⚙️ Part 4: Configuration

### ☐ Step 11: Copy Environment File
```bash
cd apps/web
cp .env.example .env.local
```

### ☐ Step 12: Edit Environment Variables
Open `.env.local` in your editor and set:
```bash
NEXT_PUBLIC_DEFAULT_TENANT=creditabank
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### ☐ Step 13: Return to Root
```bash
cd ../..
```

---

## 🚀 Part 5: First Run

### ☐ Step 14: Start Dev Server
```bash
npm run dev
```

### ☐ Step 15: Open Browser
- [ ] Go to: http://localhost:3000
- [ ] Verify you see the IntraTemplate dashboard
- [ ] Check that navigation works

### ☐ Step 16: Test Different Tenants
Try these URLs:
- [ ] http://localhost:3000?tenant=creditabank (Banking)
- [ ] http://localhost:3000?tenant=techco (Technology)
- [ ] http://localhost:3000?tenant=demo (Generic)

Verify each shows different:
- [ ] Company name
- [ ] Colors/theme
- [ ] Departments

---

## ✅ Part 6: Verification

### ☐ Step 17: Run Type Check
```bash
npm run type-check
```
Should complete with no errors

### ☐ Step 18: Run Lint
```bash
npm run lint
```
Should complete with no errors

### ☐ Step 19: Build for Production
```bash
npm run build
```
Should create `apps/web/.next/` directory

---

## 🎓 Part 7: Next Steps

### ☐ Step 20: Read Documentation
- [ ] Read `README.md`
- [ ] Read `QUICKSTART.md`
- [ ] Read `docs/INSTALLATION.md`
- [ ] Read `docs/CICD.md`

### ☐ Step 21: Explore Code
- [ ] Look at `apps/web/app/(portal)/dashboard/`
- [ ] Check out `packages/config/tenant.types.ts`
- [ ] Review `apps/web/middleware.ts`

### ☐ Step 22: Customize
- [ ] Modify a tenant's theme in `packages/config/industry.presets.ts`
- [ ] See changes in browser (hot reload)

---

## 🔧 Troubleshooting Checks

If something doesn't work:

### ☐ Check Node Version
```bash
node --version  # Should be v20+
npm --version   # Should be v10+
```

### ☐ Check Git Status
```bash
git status
git remote -v
```

### ☐ Clean and Reinstall
```bash
npm run clean
npm install
```

### ☐ Check Port Availability
```bash
npx kill-port 3000
npm run dev
```

---

## 📊 Success Criteria

You've successfully set up IntraTemplate when:

- [x] Code is on GitHub
- [x] `npm install` completed
- [x] Dev server runs on localhost:3000
- [x] You can see the dashboard
- [x] Different tenants show different themes
- [x] No TypeScript errors
- [x] Build succeeds

---

## 🎯 Your Status

Current Status: [ ] Not Started / [ ] In Progress / [ ] Complete

Last Step Completed: ___________

Next Step: ___________

---

## 📞 Need Help?

- **Issue:** Dependencies won't install
  - **Fix:** `npm run clean && npm install`

- **Issue:** Port 3000 in use
  - **Fix:** `npx kill-port 3000`

- **Issue:** Can't find module
  - **Fix:** `npm install --force`

- **Issue:** Git push fails
  - **Fix:** Check `git remote -v` and GitHub repo exists

---

**Once all boxes are checked, you're ready to start building!** 🚀

Save this file and check off items as you go.