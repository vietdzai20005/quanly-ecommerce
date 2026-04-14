# Quanly E-Commerce Deployment Guide

## Deployment Architecture
- **Backend**: Node.js Express server on Railway
- **Database**: PostgreSQL on Railway  
- **Frontend**: React/Vite on Vercel

## Quick Deployment Steps

### 1. Deploy Backend on Railway

#### Step 1.1: Go to Railway
1. Visit https://railway.app
2. Sign up with GitHub (vietdzai20005)

#### Step 1.2: Create New Project
1. Click **New Project**
2. Select **Deploy from GitHub repo**
3. Find and select `quanly-ecommerce`
4. Railway auto-detects Node.js
5. Click **Deploy**

#### Step 1.3: Add PostgreSQL Database
After backend deploys:
1. In Railway dashboard, click **+ New**
2. Select **Database** → **PostgreSQL**
3. Railway creates database automatically
4. Copy the **DATABASE_URL** variable

#### Step 1.4: Configure Environment Variables
In Railway project **Variables**:
```
PORT=5000
NODE_ENV=production
DB_HOST=<from DATABASE_URL>
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=<from DATABASE_URL>
DB_NAME=railway
CORS_ORIGIN=https://your-vercel-domain.vercel.app
DUMMY_JSON_BASE_URL=https://dummyjson.com
```

**Result**: Your backend URL will be like:
`https://quanly-ecommerce-production.up.railway.app`

---

### 2. Deploy Frontend on Vercel

#### Step 2.1: Go to Vercel
1. Visit https://vercel.com
2. Sign up with GitHub

#### Step 2.2: Import Project
1. Click **Add New** → **Project**
2. Select `quanly-ecommerce` repo
3. Select **Root Directory**: `frontend`
4. Vercel auto-detects Vite

#### Step 2.3: Configure Environment
Add **Environment Variables**:
```
VITE_API_BASE_URL=https://quanly-ecommerce-production.up.railway.app
```

#### Step 2.4: Deploy
Click **Deploy** button

**Result**: Your frontend URL will be like:
`https://quanly-ecommerce.vercel.app`

---

### 3. Update CORS Configuration
After both deploys complete:

1. Update Railway backend env:
   ```
   CORS_ORIGIN=https://quanly-ecommerce.vercel.app
   ```

2. Redeploy Railway backend

---

## Status Tracking

- [ ] GitHub repo created and pushed
- [ ] Backend deployed on Railway
- [ ] PostgreSQL database added
- [ ] Backend environment variables set
- [ ] Get backend URL
- [ ] Frontend deployed on Vercel
- [ ] Frontend environment variables set
- [ ] Update CORS on Railway
- [ ] Test API connection

---

## Troubleshooting

**Frontend can't connect to backend?**
- Check if `VITE_API_BASE_URL` is set correctly
- Verify Railway backend URL is working
- Check CORS settings on Railway

**Database connection failed?**
- Check `DATABASE_URL` in Railway
- Verify all DB environment variables match

**Build fails on Vercel?**
- Clear build cache: Settings → Build Cache → Clear All
- Redeploy

---

## Commands Reference

**Local testing:**
```bash
# Backend
cd backend && npm run dev

# Frontend (in separate terminal)
cd frontend && npm run dev
```

**Push changes to GitHub:**
```bash
git add .
git commit -m "Your message"
git push
```

