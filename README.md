# Healthcare & Diagnostic Center Management System — Frontend

A modern, responsive React + TypeScript + Vite + Tailwind CSS frontend for managing a multi-branch Healthcare & Diagnostic Center. Connects directly to the Node.js / Express / PostgreSQL / Prisma / Socket.IO backend.

## Features
- **Role-Based Dashboards**: Tailored interfaces for `SUPER_ADMIN`, `ADMIN`, `RECEPTIONIST`, `DOCTOR`, `LAB_TECHNICIAN`, `ACCOUNTANT`, and `PATIENT`.
- **Secure Authentication**: Login, patient registration, forgot/reset password, automatic single-flight access-token refresh, and in-memory access token storage via Zustand.
- **Appointment Management**: Search, filter, book available doctor time slots, status updates, and cancellation confirmation dialogs.
- **Real-Time Queue & Notifications**: Live Socket.IO updates for patient tokens, doctor consultation calls, and notifications.
- **Laboratory & Reports**: Sample collection, test result entry, review, approval controls, and printable report views.
- **Billing & Payments**: Invoice management, cash/card/bank/mobile payment recording, and printable receipts.
- **Analytics**: Dashboard KPIs and interactive Recharts visualizations.

## Tech Stack
- React 18, TypeScript, Vite, Tailwind CSS
- React Router DOM, TanStack Query, Zustand
- React Hook Form + Zod
- Axios, Socket.IO Client, Recharts, Lucide React, React Hot Toast
- Vitest + React Testing Library

## Setup & Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `VITE_API_BASE_URL` and `VITE_SOCKET_URL` if your backend runs on a different host/port.
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Running Tests & Typecheck
```bash
npm run typecheck
npm test
```

## Demo Credentials (Password: `Password123!`)
| Role | Email |
| --- | --- |
| Super Admin | `superadmin@healthcare.com` |
| Admin | `admin@healthcare.com` |
| Receptionist | `receptionist1@healthcare.com` |
| Doctor | `doctor1@healthcare.com` |
| Lab Technician | `labtech1@healthcare.com` |
| Accountant | `accountant1@healthcare.com` |
| Patient | `patient1@healthcare.com` |

