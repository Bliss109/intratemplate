#!/bin/bash

# IntraTemplate - GitHub Repository Setup Script
# Run this after creating your GitHub repository

echo "🚀 IntraTemplate - GitHub Setup"
echo "================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Check if already initialized
if [ -d ".git" ]; then
    echo "⚠️  Git repository already initialized."
    read -p "Do you want to reinitialize? (y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 0
    fi
    rm -rf .git
fi

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

# Get repository name (default: intratemplate)
read -p "Enter repository name [intratemplate]: " REPO_NAME
REPO_NAME=${REPO_NAME:-intratemplate}

# Initialize git
echo ""
echo "📦 Initializing Git repository..."
git init
git add .
git commit -m "Initial commit: IntraTemplate multi-tenant portal

- Next.js 16 + React 19 + TypeScript
- Multi-tenant architecture (subdomain/custom domain)
- Industry presets (banking, tech, healthcare, education)
- Complete CI/CD pipelines
- Blue-green deployment ready
- Microsoft Entra ID auth integration"

# Set default branch to main
git branch -M main

# Add remote
echo ""
echo "🔗 Adding GitHub remote..."
git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo ""
echo "✅ Git repository initialized!"
echo ""
echo "📋 Next steps:"
echo ""
echo "1. Create repository on GitHub:"
echo "   https://github.com/new"
echo "   Repository name: $REPO_NAME"
echo "   Description: Multi-tenant employee intranet portal template"
echo "   Public or Private: Your choice"
echo ""
echo "2. Push to GitHub:"
echo "   git push -u origin main"
echo ""
echo "3. Set up GitHub Secrets (for CI/CD):"
echo "   See docs/CICD.md for required secrets"
echo ""
echo "4. Install dependencies:"
echo "   npm install"
echo ""
echo "5. Start development:"
echo "   npm run dev"
echo ""