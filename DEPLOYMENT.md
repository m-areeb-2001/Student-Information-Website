# Deployment Guide to Vercel

This guide will help you deploy your Student Information Management Website to Vercel.

## 🚀 Method 1: Deploy via Vercel CLI (Quickest)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```
This will open your browser to authenticate with Vercel.

### Step 3: Deploy
From your project directory, run:
```bash
vercel
```

First time deployment:
- **Set up and deploy?** → Yes
- **Which scope?** → Select your account
- **Link to existing project?** → No (for first deployment)
- **Project name?** → Press Enter (or type a custom name)
- **Directory?** → Press Enter (uses current directory)
- **Override settings?** → No

### Step 4: Deploy to Production
After the preview deployment succeeds:
```bash
vercel --prod
```

Your site will be live at: `https://your-project-name.vercel.app`

---

## 🌐 Method 2: Deploy via GitHub (Recommended)

This method allows automatic deployments on every push to GitHub.

### Step 1: Initialize Git Repository (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: Student Information Management Website"
```

### Step 2: Create GitHub Repository
1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name your repository (e.g., "student-information-website")
4. **Don't** initialize with README (you already have one)
5. Click "Create repository"

### Step 3: Push to GitHub
Copy the commands GitHub shows you (replace with your repository URL):
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 4: Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub account)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Vercel will auto-detect:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Click **"Deploy"**

### Step 5: Wait for Deployment
Vercel will:
- Install dependencies
- Build your project
- Deploy to production
- Provide you with a live URL

---

## ✅ Configuration Already Done

Your project is already configured for Vercel:
- ✅ `vercel.json` file is set up
- ✅ Build settings are configured
- ✅ React Router rewrites are configured for client-side routing
- ✅ Vite framework is detected

---

## 🔄 Future Updates

### If using Vercel CLI:
```bash
vercel --prod
```

### If using GitHub:
Just push your changes:
```bash
git add .
git commit -m "Update description"
git push
```
Vercel will automatically deploy the changes!

---

## 📝 Custom Domain (Optional)

After deployment:
1. Go to your project on Vercel dashboard
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain
4. Follow DNS configuration instructions

---

## 🐛 Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Verify `npm run build` works locally
- Check Vercel build logs for errors

### 404 Errors on Routes
- Your `vercel.json` already has rewrites configured
- If issues persist, check that `vercel.json` is in the root directory

### Environment Variables
- If needed, add them in Vercel dashboard: Settings → Environment Variables

---

## 📊 Your Deployment URLs

After deployment, Vercel provides:
- **Production URL**: `https://your-project.vercel.app`
- **Preview URLs**: For each branch/PR

---

**Need help?** Check Vercel documentation: https://vercel.com/docs
