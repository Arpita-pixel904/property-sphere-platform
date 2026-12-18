# Assessment 14 — Property Deployment

## Backend & Geo-Search (Render)
1. Go to [Render Dashboard](https://dashboard.render.com) -> **New +** -> **Blueprint**.
2. Connect `Arpita-pixel904/property-sphere-platform`.
3. Render detects `render.yaml` and deploys:
   - `propertysphere-backend` (Node.js/Express)
   - `propertysphere-geo-search` (FastAPI)
4. Copy the live backend URL (e.g., `https://propertysphere-backend.onrender.com`).

## Frontend (Vercel)
1. Go to [Vercel Dashboard](https://vercel.com/new) -> Import `property-sphere-platform`.
2. Set **Root Directory** to `frontend`.
3. Add Environment Variable:
   - Key: `NEXT_PUBLIC_API_BASE_URL`
   - Value: `https://propertysphere-backend.onrender.com` (without trailing `/api/v1`)
4. Click **Deploy**.