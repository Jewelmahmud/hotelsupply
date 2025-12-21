# Hotel Management System - Backend

## Overview
Backend API for the Hotel Management System built with Node.js, Express, TypeScript, PostgreSQL, and Redis.

## Features
- RESTful API architecture
- JWT-based authentication
- Role-based access control
- PostgreSQL database
- Redis caching
- Docker containerization
- Comprehensive logging

## Prerequisites
- Node.js 20+
- Docker and Docker Compose
- PostgreSQL 15+
- Redis 7+

## Setup

### Using Docker (Recommended)

1. Copy environment file:
```bash
cp .env.example .env
```

2. Update `.env` with your configuration

3. Start services:
```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379
- Backend API on port 3000

### Manual Setup

1. Install dependencies:
```bash
npm install
```

2. Set up database:
```bash
# Create database
createdb hotel_management

# Run schema
psql -d hotel_management -f src/database/schema.sql
```

3. Start Redis server

4. Copy `.env.example` to `.env` and configure

5. Build and run:
```bash
npm run build
npm start
```

For development:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Hotels
- `GET /api/hotels` - Get all hotels
- `GET /api/hotels/:id` - Get hotel by ID
- `POST /api/hotels` - Create hotel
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
- `GET /api/housekeeping/tasks` - Get tasks

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `POST /api/employees/:id/attendance` - Mark attendance

### Reports
- `GET /api/reports/occupancy` - Get occupancy report
- `GET /api/reports/revenue` - Get revenue report
- `GET /api/reports/stock-consumption` - Get stock consumption report

## Environment Variables

See `.env.example` for all available environment variables.

## Database Schema

The database schema is defined in `src/database/schema.sql`. It includes tables for:
- Users and authentication
- Hotels and room management
- Reservations and check-in/out
- Inventory and stock management
- Housekeeping tasks
- Employee management
- Reporting and audit logs

## Development

The backend uses TypeScript with strict type checking. Code is organized into:
- `src/routes/` - API route definitions
- `src/controllers/` - Business logic
- `src/middleware/` - Authentication and validation
- `src/config/` - Database and Redis configuration
- `src/utils/` - Utility functions

## License

ISC

