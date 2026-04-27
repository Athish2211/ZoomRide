# ZoomRide — Build Roadmap

## Overview

4-phase delivery. Each phase is independently deployable and testable. Start with mock APIs in Phase 1–2, swap to real credentials in Phase 3.

---

## Phase 1 — Foundation (Week 1–2)
**Goal: Working skeleton with auth, mock data, and basic UI**

### Backend
- [ ] Init Node.js + Express project with folder structure from `prompt.md`
- [ ] Set up PostgreSQL with schema migrations (all tables from `context.md`)
- [ ] Implement Zoom OAuth 2.0 flow (`/auth/zoom` → `/auth/zoom/callback`)
- [ ] Role detection middleware (check `User.role` on every protected route)
- [ ] Mock Zoom service (`MOCK_ZOOM=true`) — returns 3 hardcoded meetings, one with venue
- [ ] Mock Uber service (`MOCK_UBER=true`) — returns fare estimate, confirms booking, returns receipt

### Frontend
- [ ] Init React + Vite + TailwindCSS
- [ ] Login page with "Sign in with Zoom" button
- [ ] Basic routing: `/dashboard` (employee), `/admin` (admin), protected by role
- [ ] Employee dashboard skeleton — meeting cards with venue badge
- [ ] `RideSuggestion` component with "Book Ride" CTA

### Done when:
Employee can log in, see mock meetings, click "Book Ride", and see a confirmation. Admin can log in and see the dashboard shell.

---

## Phase 2 — Core Features (Week 3–4)
**Goal: Full booking flow, admin controls, and policy gate — all on mock APIs**

### Booking Flow
- [ ] `BookRide` page — pre-filled pickup + destination from meeting venue
- [ ] Fare estimate display (from mock Uber)
- [ ] Policy check logic on server (compare estimate vs team policy)
- [ ] Happy path: within policy → confirm booking, save `Ride`, show tracking stub
- [ ] Unhappy path: outside policy → create `ApprovalRequest`, show pending state

### Admin Dashboard
- [ ] Overview tab: spend total, active rides, violations (metric cards)
- [ ] Employees tab: table with add/remove from Uber group actions
- [ ] Policies tab: editable form per team (max cost, hours, geo-limit radius)
- [ ] Approvals tab: list of pending requests with approve/deny buttons

### Receipt Auto-Link
- [ ] On ride completion (mock webhook): save receipt, set `sent_to_finance = true`
- [ ] Link `receipt.meeting_id` to the meeting that triggered the ride
- [ ] Employee ride history shows receipt with meeting name

### Done when:
Full booking loop works end-to-end in mock mode. Admin can approve/deny out-of-policy rides. Receipts appear linked to meetings.

---

## Phase 3 — AI + Real API Integration (Week 5–6)
**Goal: Claude AI assistant live, swap mock services for real APIs**

### AI Assistant
- [ ] `/admin/ai` chat page with message thread UI
- [ ] `/api/ai/chat` endpoint — fetches spend data from DB, injects as context
- [ ] Claude API integration (`claude-sonnet-4-20250514`, server-side only)
- [ ] Support 3 query types: spend summary by team, out-of-policy employee list, anomaly detection
- [ ] Response streams to UI (use streaming if possible, else full response)

### Real API Swap
- [ ] Zoom API: replace mock with real `GET /users/me/meetings` and `GET /meetings/:id`
- [ ] Venue detection logic on real meeting `location` field
- [ ] Zoom Webhooks: handle `meeting.created` and `meeting.updated` to trigger ride suggestion
- [ ] Uber for Business API: replace mock booking, fare estimate, trip history, receipt endpoints
- [ ] Uber Webhook: handle trip completion event to trigger receipt auto-link

### Done when:
AI assistant answers spend queries using real DB data. Zoom meetings populate from real account. (Uber can remain mocked if enterprise credentials unavailable — use `MOCK_UBER=true`.)

---

## Phase 4 — Polish + Export (Week 7–8)
**Goal: Production-ready, exportable, demo-able**

### Finance Report
- [ ] `/admin/finance` page with filterable spend table
- [ ] Filters: employee, team, date range, cost center
- [ ] Export to CSV (server-side generation, `Content-Disposition: attachment`)
- [ ] Cost center column — derived from `Team.name`

### Notifications
- [ ] Email notification to manager when `ApprovalRequest` is created (use Nodemailer or Resend)
- [ ] Email to employee when request is approved/denied

### UX Polish
- [ ] Loading skeletons on all data-fetching pages
- [ ] Empty states for no meetings, no rides, no approvals
- [ ] Toast notifications for booking confirmed, approval sent, receipt linked
- [ ] Mobile-responsive layout (Tailwind breakpoints)
- [ ] `[MOCK]` badge on all mock-sourced data

### Docs + DevEx
- [ ] `README.md` with: setup steps, env var list, mock mode instructions, API reference
- [ ] Seed script: creates 1 admin user, 3 employee users, 2 teams, 1 policy per team, 10 mock rides
- [ ] Postman or Bruno collection for all API endpoints
- [ ] Deploy to Railway or Render (include deployment notes in README)

### Done when:
App is demo-ready. Seeded DB shows a realistic finance dashboard. Admins can export a CSV. All flows work with clear error states and loading feedback.

---

## Milestone Summary

| Phase | Duration | Key Output |
|---|---|---|
| 1 — Foundation | Week 1–2 | Auth + mock meetings + booking shell |
| 2 — Core Features | Week 3–4 | Full booking loop + admin controls + receipts |
| 3 — AI + Real APIs | Week 5–6 | Claude assistant + Zoom live + Uber (mock ok) |
| 4 — Polish + Export | Week 7–8 | Finance CSV + notifications + demo-ready |

---

## Dependencies & Risks

| Risk | Mitigation |
|---|---|
| Uber for Business API requires enterprise approval | `MOCK_UBER=true` flag — full flow works without credentials |
| Zoom Webhooks require a public URL | Use `ngrok` in dev, deploy for production |
| Claude API costs accumulate in AI chat | Add a per-session message limit (10 messages) in Phase 3 |
| Policy logic complexity grows | Keep policy check in one pure function, unit-test it in Phase 2 |

---

## Out of Scope (for v1)

- Mobile native app (web-responsive only)
- Multi-currency support (USD only)
- Slack / Teams notifications (email only)
- Uber pool / shared rides (standard rides only)
- SSO other than Zoom OAuth
