# Akshaya Centre Queue Management System

A full-stack Queue Management System for government service offices, built with React + Tailwind CSS frontend and Node.js + Express + MongoDB backend.

## Features

- 🎫 **Digital Ticket System** — Get queue tickets online with QR codes
- 📊 **Live Queue Display** — Real-time queue status with Socket.IO
- 🔐 **Admin Dashboard** — Manage tickets, serve/complete, view analytics
- 📱 **Responsive Design** — Mobile-first, works on all devices
- ⚡ **Real-Time Updates** — WebSocket push when queue status changes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Tailwind CSS v4, Vite |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Real-Time | Socket.IO |
| Auth | JWT + bcrypt |

## Project Structure

```
hackathon/
├── backend/          # Express API server
│   ├── config/       # Database connection
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── middleware/    # JWT auth
│   ├── server.js     # Entry point
│   └── seed.js       # Database seeder
└── frontend/         # React SPA
    └── src/
        ├── components/  # Header, Footer, TicketModal
        └── pages/       # Home, Services, TakeTicket, LiveQueue, Admin, About
```

## Getting Started

### Prerequisites
- Node.js 20+
- MongoDB running locally (default: `mongodb://127.0.0.1:27017`)

### 1. Backend Setup

```bash
cd backend
npm install
node seed.js        # Seeds services & admin user
npm start           # Starts on port 5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev         # Starts on port 5173
```

### 3. Open the App
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Admin Login**: http://localhost:5173/admin
  - Username: `admin`
  - Password: `admin123`

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/tickets` | Create new ticket |
| GET | `/api/tickets` | List tickets (filter: status, serviceType) |
| GET | `/api/tickets/:id` | Get single ticket |
| GET | `/api/queue/status` | Current queue status per service |
| GET | `/api/services` | List all services |
| POST | `/api/admin/login` | Admin authentication |
| PUT | `/api/admin/tickets/:id/serve` | Mark ticket as serving |
| PUT | `/api/admin/tickets/:id/complete` | Mark ticket as completed |
| GET | `/api/admin/analytics` | Dashboard analytics |

## Pages

1. **Home** — Hero section, quick stats, how-it-works
2. **Services** — Grid of available government services
3. **Take a Ticket** — Registration form with QR code ticket
4. **Live Queue** — Real-time queue board with filters
5. **Admin Dashboard** — Ticket management + analytics
6. **About** — Office info, contact form, FAQs

## License

MIT
