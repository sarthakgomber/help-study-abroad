# Help Study Abroad — Admin Dashboard

A full-stack admin dashboard built with **Next.js 16**, **MUI v9**, **Zustand**, and **NextAuth.js**, consuming the [DummyJSON API](https://dummyjson.com/).

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/help-study-abroad.git
cd help-study-abroad

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the root:

```env
NEXTAUTH_SECRET=your-secret-key-change-in-production
NEXTAUTH_URL=http://localhost:3000
```

> For production (Vercel), set `NEXTAUTH_URL` to your deployed URL.

### Run Locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🔐 Demo Login

Use the DummyJSON test credentials:

| Field    | Value        |
|----------|--------------|
| Username | `emilys`     |
| Password | `emilyspass` |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/auth/[...nextauth]/   # NextAuth route handler
│   ├── login/                    # Login page
│   ├── dashboard/                # Dashboard overview
│   ├── users/                    # Users list + [id] detail
│   └── products/                 # Products grid + [id] detail
├── store/
│   └── index.ts                  # Zustand stores (auth, users, products)
└── types/
    └── index.ts                  # TypeScript interfaces
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework |
| MUI v9 | UI Components |
| Zustand | State Management |
| NextAuth.js | Authentication |
| Axios | HTTP Client |
| DummyJSON API | Mock Backend |

---

## ✨ Features

- **Authentication** — NextAuth with JWT, protected routes, token stored in Zustand + localStorage
- **Users List** — Responsive table (desktop) / cards (mobile), search, server-side pagination
- **User Detail** — Full profile with contact info and work details
- **Products Grid** — Category filter dropdown, search bar, pagination with skeletons
- **Product Detail** — Image carousel, specs, ratings breakdown
- **Caching** — Zustand in-memory cache keyed by `limit-skip-search-category` to avoid repeat API calls
- **Performance** — `React.memo` on list rows/cards, `useCallback`/`useMemo` throughout
- **Responsive** — Works on mobile, tablet, and desktop

---

## 🌐 Deploy to Vercel

1. Push this repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add environment variables:
   - `NEXTAUTH_SECRET` → any random string
   - `NEXTAUTH_URL` → your Vercel deployment URL
4. Deploy!

---

## 📝 Why Zustand?

Zustand was chosen over Redux for this project because:
- **Zero boilerplate** — no actions, reducers, or dispatchers
- **Built-in async** — async functions work natively inside stores
- **Tiny footprint** — ~1kb vs Redux's ~16kb
- **Simple API** — direct `useStore` hooks, no Provider needed
- **Perfect scale** — ideal for small-to-medium apps like dashboards
