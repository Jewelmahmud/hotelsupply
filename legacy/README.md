# Hotel Management System

A comprehensive Hotel Management System (HMS) built with modern web technologies, designed to digitize hotel operations, improve occupancy efficiency, reduce stock loss, and provide management-level visibility.

## Project Structure

```
app/
├── backend/          # Node.js/Express backend API
├── frontend/         # React frontend application
└── Hotel_Management_Software_Plan.pdf  # Project plan document
```

## Features

### Core Modules
- **Hotel & Property Management** - Hotel profiles, room types, pricing rules
- **Check-In / Check-Out Management** - Guest registration, reservations, billing
- **Stock & Inventory Management** - Central/departmental stores, vendor management
- **Housekeeping Management** - Room status tracking, task assignment
- **Employee & HR Management** - Employee profiles, attendance, leave management
- **Reporting & Analytics** - Occupancy, revenue, stock consumption, staff productivity

### Technical Features
- RESTful API architecture
- JWT-based authentication
- Role-based access control (Admin, Manager, Front Desk, Housekeeping, Store Manager, HR)
- PostgreSQL database
- Redis caching
- Docker containerization
- Modern React frontend with TypeScript

## Quick Start

### Prerequisites
- Node.js 20+
- Docker and Docker Compose
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd app/backend
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration

4. Start with Docker:
```bash
docker-compose up -d
```

Or manually:
```bash
npm install
npm run build
npm start
```

The backend API will be available at `http://localhost:3000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd app/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3001`

## Database Setup

The database schema is defined in `app/backend/src/database/schema.sql`. When using Docker Compose, the database is automatically created. For manual setup:

```bash
createdb hotel_management
psql -d hotel_management -f app/backend/src/database/schema.sql
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Hotels
- `GET /api/hotels` - Get all hotels
- `POST /api/hotels` - Create hotel
- `GET /api/hotels/:id` - Get hotel by ID
- `PUT /api/hotels/:id` - Update hotel
- `DELETE /api/hotels/:id` - Delete hotel

### Check-In/Check-Out
- `GET /api/check-in-out/reservations` - Get all reservations
- `POST /api/check-in-out/reservations` - Create reservation
- `POST /api/check-in-out/check-in/:reservationId` - Check in guest
- `POST /api/check-in-out/check-out/:reservationId` - Check out guest

### Inventory
- `GET /api/inventory/items` - Get all items
- `POST /api/inventory/items` - Create item
- `GET /api/inventory/vendors` - Get all vendors
- `POST /api/inventory/purchase-orders` - Create purchase order

### Housekeeping
- `GET /api/housekeeping/rooms/statuses` - Get room statuses
- `PUT /api/housekeeping/rooms/:roomId/status` - Update room status
- `POST /api/housekeeping/tasks` - Assign task

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `POST /api/employees/:id/attendance` - Mark attendance

### Reports
- `GET /api/reports/occupancy` - Get occupancy report
- `GET /api/reports/revenue` - Get revenue report
- `GET /api/reports/stock-consumption` - Get stock consumption report

## User Roles

- **admin** - Full system access
- **manager** - Hotel operations management
- **front_desk** - Check-in/check-out operations
- **housekeeping** - Housekeeping tasks
- **store_manager** - Inventory management
- **hr** - Employee and HR management

## Development

### Backend
- TypeScript with strict type checking
- Express.js REST API
- PostgreSQL with connection pooling
- Redis for caching
- Winston for logging
- JWT for authentication

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- React Router for navigation
- React Query for data fetching
- Modern responsive UI

## Docker

The backend is fully containerized with Docker Compose, including:
- PostgreSQL database
- Redis cache
- Backend API service

To start all services:
```bash
cd app/backend
docker-compose up -d
```

To stop all services:
```bash
docker-compose down
```

## License

ISC

