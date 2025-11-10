# Quick Start Guide - Push & Deploy

## ✅ What's Already Done

- ✅ Git repository initialized
- ✅ All files committed
- ✅ Postman collection created (`postman_collection.json`)
- ✅ GitHub Actions workflow for deployment
- ✅ README updated with deployment instructions

## 📤 Step 1: Push to GitHub

### Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Name it: `varnan-films-website` (or any name you prefer)
4. Make it **Public** (for free hosting) or **Private**
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Push Your Code

Run these commands in your terminal (replace with your GitHub username and repo name):

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/mayankgaur/varnan-films-website.git
git branch -M main
git push -u origin main
```

## 🚀 Step 2: Deploy to Vercel (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign in with **GitHub**
3. Click **"Add New Project"**
4. Select your repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
6. Click **"Deploy"**
7. Wait 1-2 minutes
8. Your site is live! 🎉

## 🌐 Step 3: Share Your Links

Once deployed, share:

1. **GitHub Repository Link**: `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`
2. **Live Website URL**: `https://your-project.vercel.app`
3. **Postman Collection**: The `postman_collection.json` file is in the repo

## 📮 Postman Collection

The Postman collection is already in your repository at `postman_collection.json`.

To use it:
1. Open Postman
2. Click **Import**
3. Select the `postman_collection.json` file from your repository
4. Test the API endpoint: `https://vernanbackend.ezlab.in/api/contact-us/`

## 🔄 Alternative: Deploy to Netlify

If you prefer Netlify:

1. Go to [netlify.com](https://netlify.com)
2. Sign in with **GitHub**
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your repository
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **"Deploy site"**

## 📝 Summary Checklist

- [ ] Code pushed to GitHub
- [ ] Repository is public/accessible
- [ ] Deployed to Vercel/Netlify/GitHub Pages
- [ ] Live website URL obtained
- [ ] Postman collection ready to share

## 🎯 Final Submission

Share with EZ Labs:
1. **Git Repository Link**: `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`
2. **Deployed Website URL**: `https://your-project.vercel.app`
3. **Postman Collection**: Mention it's in the repo or share the file directly

---

**Need Help?** Check `DEPLOYMENT.md` for detailed instructions.






