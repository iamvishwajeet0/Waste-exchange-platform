# ReCycleHub — Advanced React Frontend

A responsive waste exchange marketplace prototype built with React + Vite.

## Features
- Buyer, Seller and Admin view switcher
- Marketplace with search, category filters and sorting
- Material listing form with category, quantity, price, condition and location
- Material detail view and buyer request flow
- Collection request tracking with status timeline
- Reward points dashboard
- Analytics summary and category chart
- Admin console for request status moderation
- Responsive layout for desktop, tablet and mobile
- Local browser persistence using `localStorage`

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal inside `ReCycleHub_Advanced`.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Important: prototype vs production
This is a frontend prototype. Data is saved in the current browser only. For a real multi-user platform, add:
- Backend API (Node.js + Express)
- Database (MongoDB or PostgreSQL)
- Secure authentication and role-based authorization
- Server-side validation and file upload storage
- Payment/quote workflow and verified recycler onboarding
- Notifications (email/SMS) and logistics provider integration
- Admin audit logs and moderation rules

Never rely on a frontend role selector to secure admin functions. Enforce roles on the backend.
