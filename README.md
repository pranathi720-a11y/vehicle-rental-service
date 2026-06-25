# DriveEase Vehicle Rental

DriveEase is a full-stack Vehicle Rental Service web application built using the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS v4. The application features user authentication, rental bookings, vehicle searching/filtering, and a management panel for administrators.

## Features

### 1. Authentication
- User registration and login.
- JWT-based authorization (persisted via LocalStorage).
- Password hashing using `bcryptjs` on the database.
- User profile management.

### 2. User Features
- Browse all available rental vehicles.
- Filter vehicles by category (Car, Bike, SUV, Van), location, pricing, and availability.
- Text search for brands/models.
- View individual vehicle details.
- Book vehicles for specific dates with real-time price calculation in Indian Rupees (₹).
- View and manage personal booking history.
- Cancel bookings prior to the rental start date.

### 3. Admin Features
- Admin dashboard displaying overall stats (Total Users, Active Bookings, Vehicle Inventory, Total Revenue).
- Add new vehicles, modify existing specifications, or delete vehicles.
- Toggle vehicle availability.
- View list of registered users and their authorization roles.
- View all bookings made on the platform and update their status (Confirm, Cancel).

### 4. Technical Extras
- **Full Light & Dark Theme Support**: Toggled instantly and persisted in LocalStorage.
- **Offline Storage Database Fallback**: If MongoDB is not active or offline, the frontend's Axios client automatically falls back to an offline simulated database in `localStorage` containing identical seeds. This guarantees the entire application is testable out-of-the-box in a standard browser environment!

---

## Folder Structure

```
driveease/
├── client/                      # React Frontend (Vite + Tailwind CSS v4)
│   ├── src/
│   │   ├── components/          # Shared Layout & UI Components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── VehicleCard.jsx
│   │   │   ├── BookingCard.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── context/             # Global Context Providers
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/               # Page Views
│   │   │   ├── Home.jsx
│   │   │   ├── VehicleListing.jsx
│   │   │   ├── VehicleDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/            # API Services & Mock fallback
│   │   │   └── api.js
│   │   ├── App.jsx              # Routing config
│   │   ├── main.jsx
│   │   └── index.css            # Tailwind Imports
│   ├── vite.config.js
│   └── package.json
└── server/                      # Node.js + Express Backend
    ├── config/                  # Database Connections
    │   └── db.js
    ├── controllers/             # Express Endpoint Controllers
    │   ├── authController.js
    │   ├── vehicleController.js
    │   ├── bookingController.js
    │   └── adminController.js
    ├── middleware/              # Authentication & Route Protection
    │   └── authMiddleware.js
    ├── models/                  # Mongoose Database Models
    │   ├── User.js
    │   ├── Vehicle.js
    │   └── Booking.js
    ├── routes/                  # Express Router Modules
    │   ├── authRoutes.js
    │   ├── vehicleRoutes.js
    │   ├── bookingRoutes.js
    │   └── adminRoutes.js
    ├── scripts/                 # Seeding scripts
    │   └── seed.js
    ├── server.js                # App entrypoint
    └── package.json
```

---

## Quick Start Setup

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- MongoDB (Running locally on `mongodb://127.0.0.1:27017` or an Atlas connection URI)

---

### Run Everything with One Command (Concurrently)

1. Install dependencies for the root, frontend, and backend:
   ```bash
   npm install && npm run install-all
   ```
2. Seed the database with mock Indian vehicles and test users:
   ```bash
   npm run seed
   ```
3. Start both backend and frontend servers concurrently:
   ```bash
   npm start
   ```

The client web app will open at [http://localhost:5173](http://localhost:5173) and the backend will run at [http://localhost:5000](http://localhost:5000).

---

## Testing Credentials

You can test user registration or log in with the following seeded mock accounts:

### 1. Administrator Account
- **Email**: `admin@driveease.com`
- **Password**: `admin123`
- **Role**: `admin`
- **Privileges**: View admin metrics, manage users, edit/delete/add vehicles, confirm/cancel client bookings.

### 2. Regular User Account
- **Email**: `user@driveease.com`
- **Password**: `user123`
- **Role**: `user`
- **Privileges**: Browse vehicles, search and filter listings, view details, calculate rates, book a rental, cancel bookings.

---

## Offline Fallback Mode
If your local MongoDB server is not running, the application will display a warning toast but remains **fully operational**! The Axios API handler automatically redirects all database operations to a simulated browser `localStorage` database, meaning you can test:
1. Creating new bookings and checking pricing.
2. The dynamic Dark/Light visual styling.
3. Adding, updating, or deleting cars in the Admin dashboard.
4. Logging out and logging in as admin or user.

Any changes made in offline mode will persist locally inside your browser's Cache/LocalStorage.
