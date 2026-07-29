# Karan Prasad - Full Stack Developer Portfolio

This repository contains **Karan Prasad's** personal developer portfolio web application and backend API services, organized into separate dedicated folders for easy maintenance and automated deployment.

## Repository Architecture

```
karan-portfolio/
├── frontend/                  # React + Vite + Three.js Frontend Application
│   ├── src/                   # React components & styles
│   ├── public/                # Public assets & project images
│   ├── index.html             # Site entrypoint
│   ├── package.json           # Frontend dependencies & scripts
│   └── vite.config.ts         # Vite build configuration
│
├── backend/                   # Express.js REST API Server
│   ├── routes/                # API route handlers
│   ├── server.js              # Express app entrypoint
│   ├── package.json           # Backend dependencies & scripts
│   └── .env.example           # Environment variables configuration
│
├── netlify.toml               # Automatic Netlify configuration
└── package.json               # Root workspace scripts
```

## Running Locally

### Frontend (React + Vite)
```bash
npm run dev
# Or: cd frontend && npm run dev
```
Access frontend at `http://localhost:5173`.

### Backend (Node.js Express)
```bash
npm run dev:backend
# Or: cd backend && npm run dev
```
Access backend API at `http://localhost:5000`.

---

## Deployment Guide

### Deploying Frontend (Netlify / Vercel)
1. Link your GitHub repository (`karanprasad-stack/My-Portfolio`) to **Netlify** or **Vercel**.
2. **Netlify**: Auto-detected via included `netlify.toml` (`base: frontend`, `publish: dist`).
3. **Vercel**:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Deploying Backend (Render / Railway)
1. Connect repository to **Render** or **Railway**.
2. **Root Directory**: `backend`
3. **Build Command**: `npm install`
4. **Start Command**: `node server.js`
