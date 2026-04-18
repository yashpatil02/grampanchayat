# Grampanchayat Website

Full-stack Grampanchayat website with Marathi/English language support, admin panel, and PostgreSQL backend.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Express.js + Prisma ORM
- **Database**: PostgreSQL

## Project Structure
```
Grampanchayat/
├── backend/          Express API + Prisma + PostgreSQL
│   ├── prisma/       Database schema
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   └── uploads/      File uploads
├── frontend/         React + Tailwind
│   └── src/
│       ├── components/   Header, Footer, AdminLayout
│       ├── context/      Language, Auth
│       ├── locales/      Marathi, English translations
│       ├── pages/        All public + admin pages
│       └── utils/        API client
├── start-backend.bat
├── start-frontend.bat
```

## Setup Instructions

### Step 1: PostgreSQL Setup
1. Install PostgreSQL from https://www.postgresql.org/download/windows/
2. Create database:
   ```sql
   CREATE DATABASE grampanchayat_db;
   ```
3. Update `backend/.env` with your PostgreSQL credentials:
   ```
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/grampanchayat_db?schema=public"
   ```

### Step 2: Start Backend
```bash
# Double-click start-backend.bat OR:
cd backend
npm run db:generate
npm run db:push
npm run seed
npm run dev
```
Backend runs at: http://localhost:5000

### Step 3: Start Frontend
```bash
# Double-click start-frontend.bat OR:
cd frontend
npm run dev
```
Frontend runs at: http://localhost:5173

## Default Admin Credentials
- **Email**: admin@grampanchayat.gov.in
- **Password**: admin123
- **Admin Panel**: http://localhost:5173/admin/login

## Features

### Public Website
- **Home**: Hero, Quick Links, Statistics, Members, Schemes, News, Gallery
- **About**: GP info, Vision, Mission, Functions
- **Members**: Sarpanch, Committee Members with categories
- **Schemes**: Central/State/Local schemes with search & filter
- **Gallery**: Photo gallery with lightbox viewer
- **News & Notices**: Paginated news with categories
- **Documents**: Download center with year-wise grouping
- **RTI**: Right to Information guide
- **Contact**: Office info + complaint submission form
- **Marathi/English** language toggle on every page
- **Announcement ticker** (scrolling marquee)

### Admin Panel (/admin)
- Dashboard with live stats
- Manage Members (add/edit/delete with photo upload)
- Manage News & Notices (with image + PDF upload)
- Manage Schemes (with categories)
- Manage Gallery (photo upload)
- Manage Documents (file upload)
- Manage Announcements (scrolling ticker)
- View & Update Complaints
- Site Settings (GP info, hero image, logo)
- Change Password
