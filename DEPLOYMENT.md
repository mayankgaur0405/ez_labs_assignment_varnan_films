# Deployment Instructions

## Prerequisites
- GitHub account
- Vercel/Netlify account (or GitHub Pages)

## Step 1: Push to GitHub

1. Create a new repository on GitHub (e.g., `varnan-films-website`)

2. Add the remote and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click "Deploy"
6. Your site will be live at `https://your-project.vercel.app`

## Step 3: Deploy to Netlify (Alternative)

1. Go to [netlify.com](https://netlify.com) and sign in with GitHub
2. Click "Add new site" → "Import an existing project"
3. Select your GitHub repository
4. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"
6. Your site will be live at `https://your-project.netlify.app`

## Step 4: Deploy to GitHub Pages (Alternative)

1. In your repository, go to Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` / `dist` folder
4. Or use GitHub Actions:
   - Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [ main ]
   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - uses: actions/setup-node@v2
           with:
             node-version: '18'
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```
5. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

## Postman Collection

The Postman collection file (`postman_collection.json`) is included in the repository. You can:
1. Import it into Postman
2. Test the API endpoint: `https://vernanbackend.ezlab.in/api/contact-us/`
3. Use it to demonstrate API integration

## Notes

- The contact form is already configured with the API endpoint
- No environment variables needed for the API
- The build output will be in the `dist` folder after running `npm run build`






