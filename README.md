# Northstar College Assistant

A local-first RAG college chatbot based on the supplied project specification.

## Run locally

### Frontend
```powershell
cd frontend
npm run dev
```
Open http://localhost:5173.

### Backend
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The frontend includes a seeded offline demo when `VITE_API_URL` is not set. With it set, chat requests go to FastAPI. The backend uses PostgreSQL when `DATABASE_URL` is configured and creates the `documents` table plus seed rows on startup.

## Deploy

1. Create a PostgreSQL database in Supabase or Render and copy its connection string.
2. Deploy the repository to Render using `render.yaml`, with `DATABASE_URL` set to the database connection string and `CORS_ORIGINS` set to the future Vercel URL.
3. Deploy the `frontend` folder to Vercel. Set `VITE_API_URL` to the Render service URL, for example `https://northstar-college-api.onrender.com`.
4. After Vercel gives you its final URL, add that exact URL to Render's `CORS_ORIGINS`, separated by commas if you also want local development.

Deployment files: `render.yaml`, `backend/.env.example`, `frontend/.env.example`, and `frontend/vercel.json`.
