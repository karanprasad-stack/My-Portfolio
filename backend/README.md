# Karan Prasad Portfolio - Backend API

Express.js REST API server providing backend services, health monitoring, and contact inquiry routing for the portfolio web app.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment file:
   ```bash
   cp .env.example .env
   ```
3. Run local server:
   ```bash
   npm run dev
   ```

Server will run at `http://localhost:5000`.

## Deployment

Deploy directly to **Render**, **Railway**, or **Vercel Serverless Functions**:
- **Build Command**: `npm install`
- **Start Command**: `node server.js`
- **Environment Variables**:
  - `PORT`: `5000`
  - `CLIENT_URL`: `https://your-portfolio-domain.netlify.app`
