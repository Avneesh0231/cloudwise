# CloudWise

Cloud cost and scaling estimation engine built for Problem 2 (cloud sizing, elasticity simulation, and scenario comparison).

- **Author:** Avneesh Kumar Mishra (`2500320100357`)
- **Stack:** Express.js, MongoDB Atlas (`cloudwise`), React + Vite

## Project Structure
- `backend/` — Express API, `pricingEngine.js`, `cloudwise.config.js`, scaling simulator, Mongoose models
- `frontend/` — React/Vite UI (Planner, Compare, Scenario Detail, How We Decide)
- `docs/` — Architecture, pricing rules, and API notes

## API Endpoints
- `GET /health` — Health check (`roll_no`, `problem`, `commit`)
- `POST /api/estimate` — Compute recommendations, cost breakdown, and elasticity simulation
- `GET /api/scenarios` & `POST /api/scenarios` — List and persist scenarios

## Local Setup

### Backend
cd backend
npm install
# Add .env with PORT=5000, MONGODB_URI=..., CORS_ORIGIN=*, GIT_COMMIT_SHA=dev
node server.js

### Frontend
cd frontend
npm install
# Optional: VITE_API_BASE_URL=http://localhost:5000
npm run dev

## Deployment
- **Backend (Render):** Root `backend`, build `npm install`, start `node server.js`
- **Frontend (Vercel):** Root `frontend`, env `VITE_API_BASE_URL=<render-url>`