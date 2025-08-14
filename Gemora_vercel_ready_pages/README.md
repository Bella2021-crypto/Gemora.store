# Gemora (Pages Router, Vercel-ready)

This is a minimal, deployable Next.js project using the **Pages Router** so Vercel detects routes correctly.

## Structure
- `pages/` (routing) with home, listing detail, user login, admin login/dashboard
- `components/Layout.js`
- `styles/globals.scss`
- `pages/api/*` mock endpoints so build succeeds without secrets

## Local Dev
```
npm install
npm run dev
```

## Deploy to Vercel
- Upload this folder (the one containing `package.json` and `pages/`).
- Add environment variables later if you wire real Paystack/Cloudinary/Neon.
- First deploy works with the mocks.

## Env Template
See `.env.example` for the variables you can add later.
