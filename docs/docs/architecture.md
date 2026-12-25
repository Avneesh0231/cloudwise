# CloudWise Architecture & Rules

## Recommendation Rules
- **Service model:** Defaults to `PaaS` for custom web workloads without OS-level control requirements; switches when OS control or SaaS/IaaS criteria apply.
- **Deployment model:** `Private` when `onCampusOnly` or sensitive-data constraints are enabled; otherwise public/hybrid as configured.
- **Configuration:** Rates and thresholds live in `backend/cloudwise.config.js` and are evaluated by `backend/services/pricingEngine.js`.

## Elasticity & Cost Split
- Simulates 24-hour traffic curves (`trafficCurve`) against active instances and scale-up delay.
- Tracks `slaBreachHours`, over-provisioning waste %, fixed-peak baseline, and savings vs. fixed peak.
- Cost tables break down Compute, Storage, Transfer, and Total across On-demand IaaS, Reserved IaaS, PaaS, SaaS, and On-prem.

## Persistence & CORS
- Scenarios are stored in MongoDB Atlas under the `cloudwise` database.
- Local dev uses `http://localhost:5173` -> `http://localhost:5000`.
- Production sets `CORS_ORIGIN` on Render to the Vercel frontend URL.