# FitForge 🏋️ — Smart Virtual Gym Platform

A full-stack ready React application for virtual personal training — connecting trainers and clients through custom workout plans, AI coaching, nutrition tracking and progress analytics.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 AI Coach Setup (Anthropic API Key)

The AI Coach uses Claude (Anthropic). To enable it:

1. Get your API key from [console.anthropic.com](https://console.anthropic.com)
2. Create a `.env` file in the root:

```env
REACT_APP_ANTHROPIC_API_KEY=sk-ant-your-key-here
```

3. Update `src/pages/client/ClientChat.jsx` — replace the fetch headers with:

```js
headers: {
  'Content-Type': 'application/json',
  'x-api-key': process.env.REACT_APP_ANTHROPIC_API_KEY,
  'anthropic-version': '2023-06-01',
  'anthropic-dangerous-direct-browser-access': 'true',
},
```

> ⚠️ For production, route API calls through your own backend to keep the key secure.

---

## 📁 Project Structure

```
fitforge/
├── public/
│   └── index.html
├── src/
│   ├── context/
│   │   └── AppContext.jsx        # Global state, demo data, auth
│   ├── pages/
│   │   ├── LandingPage.jsx       # Marketing landing page
│   │   ├── AuthPage.jsx          # Login / signup with role selection
│   │   ├── trainer/
│   │   │   ├── TrainerDashboard.jsx   # Revenue, clients overview
│   │   │   ├── TrainerClients.jsx     # Client roster & details
│   │   │   ├── TrainerPlanBuilder.jsx # Build workout + nutrition plans
│   │   │   └── TrainerAnalytics.jsx   # Adherence, performance charts
│   │   └── client/
│   │       ├── ClientDashboard.jsx    # Today's summary, quick actions
│   │       ├── ClientWorkout.jsx      # Weekly plan, video demos, timer
│   │       ├── ClientNutrition.jsx    # Meal plan, macros, water tracker
│   │       ├── ClientProgress.jsx     # Charts, milestones, goal tracking
│   │       └── ClientChat.jsx         # AI Coach (Claude-powered)
│   ├── components/
│   │   └── shared/
│   │       └── Layout.jsx        # Sidebar, topbar, notifications
│   ├── index.css                 # Design system, CSS variables
│   ├── index.js
│   └── App.jsx                   # Router, role-based routing
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🎭 Demo Accounts

On the `/auth` page, select a role and click **Sign In** — no real credentials needed.

| Role | Experience |
|------|-----------|
| **Trainer** | Dashboard with clients, plan builder, analytics |
| **Client** | Workout plan with video demos, nutrition, AI coach |

---

## ✨ Features

### Trainer Portal
- 📊 Revenue & client activity dashboard
- 👥 Client roster with progress tracking
- 🗓️ Drag-and-build weekly workout plan builder
- 🍽️ Meal plan creator with macros
- 📈 Adherence & performance analytics charts

### Client Portal
- 🏋️ Weekly PPL workout program with YouTube video demos
- ⏱️ Rest timer with visual ring
- ✅ Exercise completion tracking with streak system
- 🍎 Daily meal plan with macro breakdown & water tracker
- 📉 Progress charts (weight, muscle, body fat)
- 🏆 Milestone badges
- 🤖 AI Coach chatbot powered by Claude (24/7 Q&A)
- 🔔 Notification system for workouts & meals

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **React Router v6** — Client-side routing
- **Recharts** — Analytics and progress charts
- **Lucide React** — Icon library
- **Claude (Anthropic)** — AI Coach backend
- **CSS Variables** — Design token system (dark theme)
- **Google Fonts** — Bebas Neue + DM Sans

---

## 🚢 Deploying to Production

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the /build folder to netlify.com/drop
```

### Manual
```bash
npm run build
# Serve the /build directory with any static host
```

---

## 🗺️ Roadmap / Next Steps

- [ ] Real authentication (Firebase / Supabase / Auth0)
- [ ] Backend API (Node.js / Express or Supabase)
- [ ] Database for plans, check-ins, messages (PostgreSQL)
- [ ] Push notifications (Firebase Cloud Messaging)
- [ ] In-app trainer ↔ client messaging (WebSocket / Supabase Realtime)
- [ ] Stripe payments for subscriptions
- [ ] Mobile app (React Native)
- [ ] Progress photo uploads
- [ ] Custom exercise video upload by trainer
- [ ] Calendar / scheduling for sessions

---

## 📄 License

MIT — use freely for commercial and personal projects.
