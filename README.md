# Vijaya Clinics — Website (Phase 1 + Admin Dashboard + Doctor Portal)

Fresh, clean rebuild of the Vijaya Clinics website — public site + working appointment system + admin dashboard + doctor portal.

## What's included

- **Public website**: Home, About, Doctor Profile, Treatments (32 treatments across 4 categories), Treatment Detail pages, Gallery (real clinic photos), Reviews, FAQ, Contact
- **Two working appointment forms**: In-Clinic booking and Tele-Consultation booking, both save to MongoDB
- **Contact form**: saves messages to MongoDB
- **Reviews**: fetched from backend if available, falls back to sample reviews if backend is off (so the site never breaks in the browser)
- **FAQ**: searchable, filterable accordion
- Floating WhatsApp / Call / Book Now / Scroll-to-top buttons
- Fully responsive, glassmorphism cards, smooth Framer Motion animations, animated stat counters
- Colors and branding pulled directly from your logo (deep teal + aqua/mint)
- **Admin Dashboard** (`/admin`): secure JWT login, overview stats, manage appointments (filter/search/status/delete), manage doctor accounts, approve or delete reviews, add/edit/delete FAQs, view & manage contact messages
- **Doctor Portal** (`/doctor`): separate secure login for each doctor, overview of their own appointments (today's schedule + stats), and a consultation view to record diagnosis, prescription & clinical notes per patient, and update appointment status

## Admin Dashboard — setup & login

1. In `backend/.env`, set `ADMIN_USERNAME` and `ADMIN_PASSWORD` (defaults are provided in `.env.example` — **please change the password**).
2. Run once to create your admin login:
   ```bash
   cd backend
   npm run create-admin
   ```
3. Visit `http://localhost:5173/admin/login` and sign in.
4. From the dashboard you can manage appointments, doctors, reviews, FAQs, and contact messages — all the routes that used to be open are now protected by your admin login.

Re-run `npm run create-admin` any time to reset the password (it updates the existing admin instead of duplicating it).

## Doctor Portal — setup & login

There are two ways to create a doctor login:

**Option A — from the Admin Dashboard (recommended for adding doctors later):**
Go to `/admin/doctors` → "Add Doctor" → fill in name, username & password.

**Option B — bootstrap the first doctor via script:**
```bash
cd backend
npm run create-doctor
```
This uses `DOCTOR_NAME`, `DOCTOR_USERNAME`, `DOCTOR_PASSWORD` from `.env` (defaults to Dr. Amit Nikam / `dr.amit` / `ChangeMe@123` — **please change the password**).

Then visit `http://localhost:5173/doctor/login` and sign in.

⚠️ **Important:** a doctor only sees appointments where the "Preferred Doctor" field matches their account's **name** exactly (e.g. `Dr. Amit Nikam`). The public booking form's doctor dropdown now pulls live from active doctor accounts, so this stays in sync automatically once you add doctors from the admin dashboard.

## Coming next (tell me when you're ready)

- Payment integration (Razorpay), e-prescription PDFs, WhatsApp/SMS reminders, multi-language (English/Hindi/Marathi)

## Project structure

```
vijaya-clinics/
├── frontend/     React + Vite + Tailwind + Framer Motion
└── backend/      Node.js + Express + MongoDB (Mongoose)
```

## How to run locally

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed     # loads sample FAQs and reviews into MongoDB
npm run dev      # starts on http://localhost:5000
```

Make sure MongoDB is running locally at `mongodb://127.0.0.1:27017` (or update `MONGO_URI` in `.env` to point to MongoDB Atlas).

### 2. Frontend

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev       # starts on http://localhost:5173
```

Visit `http://localhost:5173`. The frontend proxies `/api` calls to the backend automatically (see `vite.config.js`).

## API endpoints

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/api/health` | Health check | Public |
| POST | `/api/appointments` | Create appointment (in-clinic or tele-consultation) | Public |
| GET | `/api/appointments` | List appointments | 🔒 Admin |
| PATCH | `/api/appointments/:id/status` | Update appointment status | 🔒 Admin |
| DELETE | `/api/appointments/:id` | Delete appointment | 🔒 Admin |
| POST | `/api/contact` | Submit contact message | Public |
| GET | `/api/contact` | List contact messages | 🔒 Admin |
| PATCH | `/api/contact/:id/read` | Mark message read/unread | 🔒 Admin |
| DELETE | `/api/contact/:id` | Delete message | 🔒 Admin |
| POST | `/api/reviews` | Submit a review (pending approval) | Public |
| GET | `/api/reviews` | List approved reviews (public) | Public |
| GET | `/api/reviews/all` | List all reviews | 🔒 Admin |
| PATCH | `/api/reviews/:id/approve` | Approve/reject a review | 🔒 Admin |
| DELETE | `/api/reviews/:id` | Delete a review | 🔒 Admin |
| GET | `/api/faqs` | List FAQs | Public |
| POST/PUT/DELETE | `/api/faqs` | Manage FAQs | 🔒 Admin |
| GET | `/api/doctors` | List active doctors (for booking dropdown) | Public |
| POST | `/api/admin/login` | Admin login (returns JWT) | Public |
| GET | `/api/admin/me` | Current admin profile | 🔒 Admin |
| GET | `/api/admin/stats` | Dashboard overview stats | 🔒 Admin |
| GET | `/api/admin/doctors` | List all doctor accounts | 🔒 Admin |
| POST | `/api/admin/doctors` | Create a doctor account | 🔒 Admin |
| PATCH | `/api/admin/doctors/:id` | Edit / activate / deactivate a doctor | 🔒 Admin |
| DELETE | `/api/admin/doctors/:id` | Delete a doctor account | 🔒 Admin |
| POST | `/api/doctor/login` | Doctor login (returns JWT) | Public |
| GET | `/api/doctor/me` | Current doctor profile | 🔒 Doctor |
| GET | `/api/doctor/stats` | Doctor's own dashboard stats | 🔒 Doctor |
| GET | `/api/doctor/appointments` | List the doctor's own appointments | 🔒 Doctor |
| PATCH | `/api/doctor/appointments/:id` | Update status/diagnosis/prescription/notes | 🔒 Doctor |

🔒 Admin/Doctor routes require an `Authorization: Bearer <token>` header, obtained by logging in at `/admin/login` or `/doctor/login` respectively. Tokens expire after 7 days. Admin and Doctor logins are completely separate accounts/tokens — logging into one does not grant access to the other.

## Notes

- Uploaded reports are saved to `backend/uploads/reports/` and served at `/uploads/reports/<filename>`.
- All clinic content (phone, address, hours, treatment list) lives in one place: `frontend/src/utils/clinicData.js` — edit this file to update text across the whole site instead of hunting through pages.
