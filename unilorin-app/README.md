# UNILORIN Student Survival App — MVP Scaffold

A working full-stack scaffold for the UNILORIN Student Survival App, covering the
Core MVP feature set: auth, student profile, dashboard, campus map, GPA/CGPA
calculator, course manager, timetable, announcements, "I'm New Here" student
guide, services directory, and an admin dashboard with role-based access.

Marketplace, Community, Accommodation listings, and Events are intentionally
**not** included yet — build and validate the MVP first, per the original spec.

---

## Stack

- **Frontend:** React + Vite (JavaScript), Tailwind CSS, React Router, Leaflet/react-leaflet for the map
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt (see "About authentication" below)

---

## Project structure

```
unilorin-app/
  server/            Express API
    config/          DB connection, grade scale config
    middleware/       auth, role checks, error handling
    models/           Mongoose schemas
    routes/           REST endpoints, grouped by resource
    seed/             demo/development seed data + runner
    server.js
  client/            React + Vite app
    src/
      components/     Navbar, Sidebar, BottomNav, Card, Badge
      layouts/         MainLayout (sidebar + bottom nav), AdminLayout (role-gated)
      pages/           one file per screen
      hooks/           useAuth (JWT session)
      services/        axios API client
```

---

## 1. Prerequisites

- Node.js 18+
- A MongoDB instance — either:
  - Local: `mongodb://127.0.0.1:27017` (install MongoDB Community Server, or run `docker run -d -p 27017:27017 mongo`)
  - Or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (use its connection string)

## 2. Backend setup

```bash
cd server
npm install
cp .env.example .env
# edit .env: set MONGODB_URI and a real JWT_SECRET
npm run seed   # populates demo faculties, departments, campus locations, announcements, services, sample courses
npm run dev    # starts the API on http://localhost:5000
```

## 3. Frontend setup

```bash
cd client
npm install
cp .env.example .env   # VITE_API_URL defaults to http://localhost:5000/api
npm run dev             # starts the app on http://localhost:5173
```

Open `http://localhost:5173`, register an account, and explore.

## 4. Making yourself an admin (for the /admin dashboard)

The first user registers as a normal `student`. To test the admin dashboard,
promote yourself directly in MongoDB:

```js
// in mongosh, connected to your unilorin_survival database
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "super_admin" } })
```

Then visit `/admin` in the app.

---

## About authentication

The spec calls for Clerk (or a similar managed auth provider) so passwords are
never handled manually. For a scaffold you can run locally without setting up
a third-party account, this build uses a standard **JWT + bcrypt** flow instead
— passwords are hashed with bcrypt before storage, never stored or logged in
plaintext, and short-lived signed tokens are issued on login.

To swap in Clerk later:
1. Replace `server/routes/auth.js` and `server/middleware/auth.js` with Clerk's
   Express SDK middleware (verifies Clerk's session token instead of your own JWT).
2. Replace `client/src/hooks/useAuth.jsx` with Clerk's React SDK (`@clerk/clerk-react`).
3. Everything else (routes, models, RBAC middleware) stays the same — `requireAuth`
   just needs to keep attaching a `req.user` with a `role` field.

---

## About the campus map data

Coordinates in `server/seed/seedData.js` are **approximate placeholders**
scattered around Ilorin for local testing — they are **not verified real
locations**. Every seeded location is marked `verified: false` and
`source: "unverified"` on purpose. Before treating any location as trustworthy:

1. Have a content_admin/super_admin verify the real coordinates and details
   (e.g. by walking the location with GPS, or cross-checking an official
   campus map).
2. Update it via `PATCH /api/campus-locations/:id` with `verified: true` — this
   automatically stamps `lastVerifiedAt`.

The same "never fabricate, always label source" rule applies to announcements
and services — the `Badge` component in the UI shows OFFICIAL / COMMUNITY /
UNVERIFIED consistently across the app.

---

## What's built vs. what's a stub

**Fully working:** auth, profile, dashboard, campus map (search + filter +
Leaflet map + directions link out to OpenStreetMap), GPA calculator, CGPA
tracker (save/compare semesters), course manager (add/edit status/remove),
timetable (add/remove, grouped by day), announcements (filter by category),
"I'm New Here" onboarding with progress tracking, services directory, admin
stats + user role management.

**Stubbed / clear extension points:**
- Admin "suspend user" endpoint returns a stub message — add an `isSuspended`
  field to `User` and check it in `requireAuth` to finish this.
- File storage (profile pictures, resource uploads) isn't wired up — the spec
  calls for a dedicated object storage service (e.g. S3, Cloudinary) rather
  than storing files in MongoDB; add a small upload route + client-side file
  input when you're ready.
- Global search across faculties/courses/locations/announcements (spec §17) —
  each resource already has its own filtered `GET`, so this mainly needs a
  fan-out endpoint that queries a few collections and merges results.
- Notifications system (spec §19) — no real-time layer yet; would need
  something like Socket.io or scheduled polling plus a `Notification` model.

## Next features (post-MVP, per the original spec)

Marketplace, Accommodation listings, Student Community, Events, and the AI
Student Assistant were deliberately left out of this MVP scaffold. The
database/route/RBAC patterns already established here (resource model →
routes with `requireAuth`/`requireRole` → matching frontend page) should make
each of those a fairly mechanical addition when you're ready to expand.
