# Vua Kazi — Job Search & Applications

A full-stack job search platform where job seekers can discover and apply for roles from entry-level to executive across every industry, and employers can post jobs and manage applications.

## Features

- **Job search & filtering** — keyword, location, category, job type, experience level, salary range, remote-only
- **Job seeker accounts** — register, sign in, profile, resumes, application tracking with status
- **One-click apply** — apply to jobs with a cover letter; duplicate applications prevented
- **Employer dashboard** — post jobs, manage your listings, review applications, update application status
- **Admin panel** — platform stats, user and job management, role assignment
- **Role-based access control** — job seeker, employer, admin
- **Demo data** — seeded jobs and accounts for exploration

## Tech stack

- **Backend:** Node.js, Express, SQLite (file-based, zero native dependencies), JWT authentication, bcrypt password hashing
- **Frontend:** React 18, React Router, Vite, Tailwind CSS, Lucide icons

## Quick start

### Prerequisites
- Node.js 18+

### Backend
```bash
cd server
npm install
npm start
# API runs on http://localhost:5000
```

### Frontend
```bash
cd client
npm install
npm run dev   # http://localhost:5173
npm run build # production build
```

The frontend proxies `/api` to `http://localhost:5000` in development.

## Demo accounts (password: `password123`)

| Role | Email |
|------|-------|
| Job seeker | seeker@vua-kazi.dev |
| Employer | employer@vua-kazi.dev |
| Admin | admin@vua-kazi.dev |

## Project structure

```
vua-kazi-jobs/
├── server/            # Express API + file-based store
│   ├── server.js
│   ├── db.js          # data store + seeding
│   ├── middleware/auth.js
│   ├── routes/        # auth, jobs, applications, users, admin
│   └── data.json      # persisted store (created on first run)
├── client/            # React + Vite frontend
│   ├── src/
│   │   ├── components/   # Navbar, JobCard, ApplicationCard, ProtectedRoute
│   │   ├── context/      # AuthContext
│   │   ├── lib/          # API client
│   │   └── pages/        # Home, JobDetail, ApplyJob, MyApplications, Login, Register, PostJob, EmployerDashboard, AdminDashboard, Profile
│   └── dist/             # production build
├── LICENSE             # MIT
├── TERMS_OF_SERVICE.md
├── EULA.md
├── COOKIES_AND_DATA.md
└── README.md
```

## Legal

- [MIT License](LICENSE)
- [Terms of Service](TERMS_OF_SERVICE.md)
- [End-User License Agreement](EULA.md)
- [Cookies and Data Permissions](COOKIES_AND_DATA.md)

## Author

Built by **Neon**.
