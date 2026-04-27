# ZoomRide — Context Document

## What is ZoomRide?

ZoomRide is an internal employee travel management web app that bridges **Zoom meetings** and **Uber for Business**. It makes ride booking context-aware — when an employee has a Zoom meeting tagged with a physical venue, the app suggests a ride, books it to the company account, and auto-links the receipt back to that meeting for finance.

The core insight comes from a real Uber for Business case study with Zoom: expense reporting went from an all-day process to 5 minutes. ZoomRide operationalises that by adding meeting intelligence on top.

---

## Problem Being Solved

| Pain Point | Current State | ZoomRide Solution |
|---|---|---|
| Expense reporting | Employees keep receipts manually; finance reconciles all day | Auto-receipt linked to Zoom meeting, pushed to finance instantly |
| Booking for meetings | Employee books Uber separately, copies address manually | App detects meeting venue, pre-fills pickup + destination |
| Employee onboarding/offboarding | Admin manually manages Uber for Business portal | In-app group management with role-based controls |
| Policy enforcement | Rides outside policy discovered after the fact | Real-time gate at booking; out-of-policy routes to approval |
| Spend visibility | Finance exports CSVs from Uber portal manually | Unified dashboard with filters by employee, team, date, cost center |

---

## User Roles

### Employee
- Sees upcoming Zoom meetings that have physical venues
- Gets a ride suggestion notification per meeting
- Books ride in-app (pre-filled, company-billed)
- Views their own ride history and receipts

### Admin / Finance
- Manages employee groups and Uber for Business access
- Sets ride policies per team (spend cap, allowed hours, geo-limits)
- Views spend analytics across all employees
- Approves out-of-policy ride requests
- Exports reports for accounting

---

## External APIs Used

### Zoom API
- `GET /users/{userId}/meetings` — fetch upcoming meetings
- `GET /meetings/{meetingId}` — get meeting details (location field used for venue detection)
- Zoom Webhooks — `meeting.created` and `meeting.updated` events to trigger ride suggestions

### Uber for Business API
- Ride booking, trip history, receipt retrieval
- Employee group management (add, remove, assign policy)
- Policy enforcement via business rules

### Anthropic Claude API
- Powers the AI assistant for natural language spend summaries
- Flags anomalous ride patterns
- Used via `/v1/messages` endpoint with `claude-sonnet-4-20250514`

---

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React (Vite), TailwindCSS |
| Backend | Node.js + Express |
| Auth | Zoom OAuth 2.0 |
| Database | PostgreSQL (employees, rides, meetings, receipts) |
| AI | Anthropic Claude API |
| Hosting | Any cloud (Railway, Render, or AWS) |

---

## Data Model (Core Entities)

```
User          { id, zoom_user_id, name, email, role: 'employee'|'admin', uber_profile_id, team_id }
Team          { id, name, policy_id }
Policy        { id, max_ride_cost, allowed_hours_start, allowed_hours_end, geo_limit_radius_km }
Meeting       { id, zoom_meeting_id, user_id, title, start_time, venue_address, venue_detected: bool }
Ride          { id, user_id, meeting_id, uber_trip_id, status, cost, pickup, destination, booked_at }
Receipt       { id, ride_id, meeting_id, amount, currency, pdf_url, sent_to_finance: bool }
ApprovalRequest { id, ride_id, requested_by, reviewed_by, status: 'pending'|'approved'|'denied' }
```

---

## Key Business Logic

1. **Venue detection**: When a Zoom meeting is fetched, check if the `location` field is a non-empty, non-URL string. If yes, mark as a physical venue and trigger a ride suggestion.
2. **Policy gate**: Before confirming a booking, check ride cost estimate against the team's policy. If within policy, auto-confirm. If outside, create an `ApprovalRequest` and notify the manager.
3. **Receipt auto-link**: When Uber returns a completed trip, match it to the `meeting_id` stored at booking time and mark receipt as sent to finance.
4. **Role routing**: After Zoom OAuth, check `User.role`. Employees land on the meetings + booking view. Admins land on the analytics dashboard.
