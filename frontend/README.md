# FoodBridge frontend

Next.js App Router frontend intended for Vercel deployment.

## Local setup

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

## Vercel setup

1. Import the GitHub repository `Tejakm94/food_Bridge`.
2. Set the Root Directory to `frontend`.
3. Framework preset: Next.js.
4. Build command: `npm run build`.
5. Deploy.

The initial landing page is a UI foundation. Registration, login, database access and role-protected dashboards must be connected to Supabase and the FastAPI backend before production use. Do not add secrets to source control.
