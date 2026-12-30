# CloudWise

## 1. Project Overview
Cloud cost and scaling estimation engine built for Problem 2 (cloud sizing, elasticity simulation, and scenario comparison).

## 2. System Parameters
- **Author:** Avneesh Kumar Mishra (`2500320100357`)
- **Problem ID:** `2` (CloudWise — Service-Model & Cloud Cost Advisor)
- **Commit SHA:** `4065afe`
- **Stack:** Express.js, MongoDB Atlas (`cloudwise`), React + Vite
- **Parameter Source Files:** `backend/cloudwise.config.js`, `backend/pricingEngine.js`, and the scaling simulator in `backend/` (documented in `docs/`).

## 3. Technical Architecture
- **Project Structure:** `backend/` (Express API, `pricingEngine.js`, `cloudwise.config.js`, scaling simulator, Mongoose models), `frontend/` (React/Vite UI: Planner, Compare, Scenario Detail, How We Decide + `frontend/vercel.json` SPA rewrite), `docs/` (architecture, pricing rules, API notes).
- **Frontend (Vercel):** Root `frontend`, Vite build, `VITE_API_BASE_URL` pointing to Render backend.
- **Backend (Render):** Root `backend`, build `npm install`, start `node server.js`, `CORS_ORIGIN` restricted to Vercel production URL.
- **Database (MongoDB Atlas):** `cluster0.icara5v.mongodb.net`, database `cloudwise`, Mongoose persistence.

## 4. Proof of Zero Cost
- **Frontend:** Vercel Free/Hobby tier (no card required).
- **Backend:** Render Free web service tier (no paid plan attached).
- **Database:** MongoDB Atlas M0 free shared cluster (`cloudwise`).
- **Total Cost:** `$0 / ₹0`.

## 5. Scaling to 800 Users
- Horizontal API instances behind a load balancer with caching for preset/read-heavy routes.
- Dedicated MongoDB Atlas tier with indexes on scenario IDs/timestamps and Mongoose connection pooling.
- Edge caching via Vercel CDN and rate limiting on write/estimate endpoints (`POST /api/scenarios`, `POST /api/estimate`) calibrated by the 24-hour elasticity simulator.

## 6. Setup and API
```bash
# Backend
cd backend
npm install
# .env: PORT=5000, MONGODB_URI=..., CORS_ORIGIN=*, GIT_COMMIT_SHA=dev
node server.js

# Frontend
cd frontend
npm install
# Optional .env: VITE_API_BASE_URL=http://localhost:5000
npm run dev
```

### API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Health check (`roll_no`, `problem`, `commit`) |
| `POST` | `/api/estimate` | Compute recommendations, cost breakdown, and elasticity simulation |
| `GET` | `/api/scenarios` | List saved scenarios |
| `POST` | `/api/scenarios` | Persist a scenario to MongoDB Atlas |
| `GET` | `/api/scenarios/:id` | Fetch a specific saved scenario by ID |

### Deployment Configuration
- **Backend (Render):** Root `backend`, build `npm install`, start `node server.js`
- **Frontend (Vercel):** Root `frontend`, env `VITE_API_BASE_URL=<render-url>`

## 7. Important Links
- **Live Frontend (Vercel):** `https://cloudwise-taupe.vercel.app/`
- **Backend Health Check (Render):** `https://cloudwise-backend-xipn.onrender.com/health`
- **GitHub Repository:** `[https://github.com/Avneesh0231/cloudwise]`
- **Architecture Diagram (PNG/PDF):** `[https://github.com/Avneesh0231/cloudwise/blob/main/docs/architecture.png]`

- **Demo Video :** `https://drive.google.com/file/d/1LagmeXok8EOfB5B_tzhUkrfwouLAPWZ7/view?usp=drivesdk`

## 8. Declaration
I, **Avneesh Kumar Mishra** (`2500320100357`), declare that CloudWise is my original work submitted for Fundamental Cloud Computing (`25VA302`), Problem 2, and all live services run on free-tier cloud platforms without any paid plans.