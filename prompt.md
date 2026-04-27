# ZoomRide — Agent Prompt

## Your Role

You are a senior full-stack engineer building **ZoomRide**, an internal employee travel management app. Read `context.md` fully before writing any code. Follow the spec precisely — do not add features not listed, do not simplify data models without flagging it.

---

## What to Build

A web application with two distinct user experiences (employee and admin), backed by a REST API, with three third-party integrations: Zoom API, Uber for Business API, and Anthropic Claude API.

---

## Implementation Instructions

### 1. Project Setup

```
zoomride/
├── client/          # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── EmployeeDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── BookRide.jsx
│   │   │   └── FinanceReport.jsx
│   │   ├── components/
│   │   │   ├── MeetingCard.jsx
│   │   │   ├── RideSuggestion.jsx
│   │   │   ├── PolicyGate.jsx
│   │   │   ├── SpendChart.jsx
│   │   │   └── AIAssistant.jsx
│   │   └── App.jsx
├── server/          # Node.js + Express
│   ├── routes/
│   │   ├── auth.js
│   │   ├── meetings.js
│   │   ├── rides.js
│   │   ├── admin.js
│   │   └── ai.js
│   ├── services/
│   │   ├── zoom.js
│   │   ├── uber.js
│   │   └── claude.js
│   ├── models/      # Postgres via pg or Prisma
│   └── index.js
├── context.md
├── prompt.md
└── roadmap.md
```

### 2. Auth Flow

- Implement Zoom OAuth 2.0 (authorization code flow)
- On callback, fetch user profile from Zoom API
- Check if user exists in DB; if not, create with role `employee` by default
- Store `zoom_access_token` in session or JWT
- Redirect based on role: employee → `/dashboard`, admin → `/admin`

### 3. Employee Dashboard (`/dashboard`)

Fetch and display:
- Upcoming meetings from Zoom API (`GET /users/me/meetings?type=upcoming`)
- For each meeting, check if `location` field is a non-URL, non-empty string → mark as venue detected
- For meetings with venue detected, show a `RideSuggestion` banner with a "Book Ride" CTA
- Below meetings: ride history table (date, destination, cost, receipt link)

### 4. Ride Booking Flow (`/book/:meetingId`)

Steps:
1. Fetch meeting details to pre-fill destination
2. Ask user to confirm or edit pickup address
3. Call Uber API to get fare estimate
4. Run policy check (compare estimate vs `Policy.max_ride_cost` for user's team)
5a. If within policy → confirm booking via Uber API, save `Ride` record, redirect to tracking
5b. If outside policy → create `ApprovalRequest`, show pending state, notify manager via email

After ride completes (Uber webhook or polling):
- Save receipt, set `sent_to_finance = true`, link `receipt.meeting_id`

### 5. Admin Dashboard (`/admin`)

Tabs:
- **Overview**: total spend this month, active rides count, policy violations count (metric cards)
- **Employees**: table of all employees with their team, Uber profile status (active/inactive), actions to add/remove from group
- **Policies**: form to edit policy per team (max cost, allowed hours, geo-limit)
- **Approvals**: list of pending `ApprovalRequest` records with approve/deny buttons
- **Finance**: filterable spend table (by employee, team, date range), export to CSV button

### 6. AI Assistant (`/admin/ai`)

- Chat-style interface
- System prompt: `"You are a finance assistant for ZoomRide. Analyse ride spend data and flag anomalies. Be concise. Always cite specific numbers."`
- On user message: fetch relevant ride/spend data from DB, inject as context into the Claude API call
- Use `claude-sonnet-4-20250514` via `/v1/messages`
- Support queries like: "Summarise this month's spend by team", "Which employees had rides outside policy?", "Flag any unusual patterns"

### 7. API Endpoints to Implement

```
POST   /auth/zoom/callback          Zoom OAuth callback
GET    /api/meetings                Fetch upcoming meetings for current user
GET    /api/meetings/:id            Get single meeting + venue detection result
POST   /api/rides                   Book a ride
GET    /api/rides                   Get ride history for current user
GET    /api/rides/:id               Get single ride + receipt
POST   /api/rides/:id/approve       Admin: approve a pending ride request
POST   /api/rides/:id/deny          Admin: deny a pending ride request

GET    /api/admin/employees         List all employees
POST   /api/admin/employees         Add employee to Uber group
DELETE /api/admin/employees/:id     Remove employee from Uber group
GET    /api/admin/spend             Spend analytics (query params: team, from, to)
GET    /api/admin/spend/export      CSV export
PATCH  /api/admin/policies/:teamId  Update team policy

POST   /api/ai/chat                 Claude AI assistant message
```

### 8. Environment Variables Required

```
ZOOM_CLIENT_ID=
ZOOM_CLIENT_SECRET=
ZOOM_REDIRECT_URI=

UBER_CLIENT_ID=
UBER_CLIENT_SECRET=
UBER_SERVER_TOKEN=

ANTHROPIC_API_KEY=

DATABASE_URL=
SESSION_SECRET=
PORT=3000
```

---

## Constraints

- Do not use any paid UI component libraries — Tailwind only
- Keep all Claude API calls server-side (never expose `ANTHROPIC_API_KEY` to the client)
- Uber API calls must go through the backend — no direct client calls
- All database writes must be wrapped in try/catch with proper error responses
- The policy check must happen server-side, not client-side
- Use `pg` or `prisma` for database — do not use an ORM that requires a paid tier

---

## Mock Mode

Since Uber for Business API requires enterprise approval, build a `MOCK_UBER=true` env flag. When set:
- `uber.js` service returns hardcoded fare estimates and trip data
- Booking flow works end-to-end without real Uber credentials
- Label mock rides with a `[MOCK]` badge in the UI

Same for Zoom API: `MOCK_ZOOM=true` returns a hardcoded list of meetings with one having a physical venue set.

---

## Code Quality

- Use `async/await` throughout, no raw Promise chains
- Validate all incoming request bodies (use `zod` or `joi`)
- Return consistent error shape: `{ error: string, code: string }`
- Write a `README.md` with setup steps, env var list, and how to run in mock mode
