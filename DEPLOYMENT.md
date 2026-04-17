# Deployment Guide

## Option 1: Deploy to Netlify (Easiest)

### Method A: Drag & Drop (No Git Required)

1. **Build the project locally:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Go to Netlify:**
   - Visit https://app.netlify.com/drop
   - Drag the `frontend/build` folder to the upload area
   - Done! Your site is live

### Method B: Connect GitHub Repository

1. **Push to GitHub:**
   ```bash
   cd "D:\Semester 4\FSD\Hostel_Laundry_Management_System"
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Netlify:**
   - Go to https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Build settings:
     - Base directory: `frontend`
     - Build command: `npm run build`
     - Publish directory: `frontend/build`
   - Click "Deploy site"

## Option 2: Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   cd frontend
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   Add this line at the top level:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME"
   ```

   Add these scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## Option 3: Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd frontend
   vercel
   ```

## Test Locally First

```bash
cd frontend
npm start
```

Visit http://localhost:3000

**Login Options:**
- Click "Login as Student" - Access student features
- Click "Login as Dhobi" - Access dhobi features

## Features Available:
- ✅ No backend required
- ✅ Direct login (no credentials)
- ✅ Book washing stones and machines
- ✅ Create laundry requests
- ✅ Manage requests (Dhobi)
- ✅ Lost items reporting
- ✅ All data stored in browser memory
