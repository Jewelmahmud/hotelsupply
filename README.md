# 🏨 Hotel Management System

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-ISC-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)
![React](https://img.shields.io/badge/React-18.2-blue.svg)

**A comprehensive Hotel Management System (HMS) built with modern web technologies**

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Tech Stack](#-tech-stack)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Development](#-development)
- [Docker](#-docker)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

The Hotel Management System is a full-stack web application designed to digitize hotel operations, improve occupancy efficiency, reduce stock loss, and provide comprehensive management-level visibility. The system supports multi-tenant SaaS deployment, making it suitable for hotel chains and independent properties.

### Key Highlights

- ✨ **Modern UI/UX** - Beautiful, responsive interface built with React and Tailwind CSS
- 🔐 **Secure Authentication** - JWT-based authentication with role-based access control
- 📊 **Real-time Analytics** - Comprehensive reporting and data visualization
- 🏢 **Multi-tenant Support** - Manage multiple hotels/branches from a single platform
- 🐳 **Dockerized** - Easy deployment with Docker and Docker Compose
- 🌐 **Bangla Language Support** - Fully localized interface in Bangla

---

## ✨ Features

### 🏨 Core Modules

#### Hotel & Property Management
- Multi-branch hotel management
- Room type configuration and pricing
- Hotel profile management
- Company-wide overview

#### Check-In / Check-Out Management
- Guest reservation system
- Room booking with availability check
- Check-in/check-out workflow
- Payment tracking and invoicing

#### Stock & Inventory Management
- Central and departmental inventory
- Vendor management
- Purchase order processing
- Low stock alerts
- Stock consumption tracking

#### Housekeeping Management
- Room status tracking (Available, Occupied, Cleaning, Maintenance)
- Task assignment and scheduling
- Staff management
- Cleaning schedule overview

#### Employee & HR Management
- Employee profiles and roles
- Attendance tracking
- Performance monitoring
- Team management

#### Accounting & Financial Management
- Revenue and expense tracking
- Financial reports and analytics
- Transaction management
- Accounts receivable/payable

#### Reporting & Analytics
- Occupancy reports
- Revenue analysis
- Guest statistics
- Department-wise performance
- Custom date range reports

### 🎨 Frontend Features

- **Public Home Page** - Hotel website with booking system
- **Admin Dashboard** - Comprehensive overview with metrics and charts
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Theme Support** - Customizable color scheme
- **Keyboard Shortcuts** - Quick navigation (Ctrl+F for search)
- **Image Slider** - Dynamic hero section with auto-play
- **Interactive Charts** - Data visualization with Recharts

### 🔧 Technical Features

- RESTful API architecture
- JWT-based authentication
- Role-based access control (Admin, Manager, Front Desk, Housekeeping, Store Manager, HR)
- PostgreSQL database with connection pooling
- Redis caching for improved performance
- Docker containerization
- TypeScript for type safety
- Modern React with hooks and context API

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Cache**: Redis
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: express-validator
- **Logging**: Winston
- **Security**: Helmet, CORS, bcryptjs

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **Icons**: Lucide React
- **Charts**: Recharts
- **HTTP Client**: Axios

### DevOps
- **Containerization**: Docker, Docker Compose
- **Version Control**: Git
- **Package Manager**: npm

---

## 📁 Project Structure

```
hotel-management/
├── app/
│   ├── backend/                 # Backend API
│   │   ├── src/
│   │   │   ├── config/         # Database, Redis configs
│   │   │   ├── controllers/    # Business logic
│   │   │   ├── middleware/     # Auth, validation middleware
│   │   │   ├── routes/         # API routes
│   │   │   ├── database/      # SQL schema
│   │   │   ├── utils/         # Utilities (logger, etc.)
│   │   │   └── server.ts      # Entry point
│   │   ├── Dockerfile
│   │   ├── docker-compose.yml
│   │   └── package.json
│   │
│   ├── frontend/               # Frontend Application
│   │   ├── src/
│   │   │   ├── components/     # Reusable components
│   │   │   ├── contexts/       # React contexts
│   │   │   ├── pages/         # Page components
│   │   │   ├── services/      # API services
│   │   │   ├── App.tsx        # Main app component
│   │   │   └── main.tsx       # Entry point
│   │   ├── public/            # Static assets
│   │   └── package.json
│   │
│   └── Hotel_Management_Software_Plan.pdf
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.0.0 or higher)
- **npm** or **yarn**
- **Docker** and **Docker Compose** (for backend)
- **Git**

### Clone the Repository

```bash
git clone https://github.com/Jewelmahmud/hotelsupply.git
cd hotelsupply
```

---

## 📦 Installation

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd app/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   PORT=3000
   NODE_ENV=development
   JWT_SECRET=your-secret-key
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=hotel_management
   DB_USER=postgres
   DB_PASSWORD=your-password
   REDIS_HOST=localhost
   REDIS_PORT=6379
   ```

4. **Start with Docker (Recommended):**
   ```bash
   docker-compose up -d
   ```
   
   This will start:
   - PostgreSQL database
   - Redis cache
   - Backend API server

5. **Or start manually:**
   ```bash
   # Build TypeScript
   npm run build
   
   # Start server
   npm start
   
   # Or for development with auto-reload
   npm run dev
   ```

The backend API will be available at `http://localhost:3000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd app/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:3001`

---

## ⚙️ Configuration

### Database Setup

The database schema is automatically created when using Docker Compose. For manual setup:

```bash
# Create database
createdb hotel_management

# Run schema
psql -d hotel_management -f app/backend/src/database/schema.sql
```

### Environment Variables

#### Backend (.env)
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-jwt-secret-key
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hotel_management
DB_USER=postgres
DB_PASSWORD=your-password
REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## 💻 Usage

### Accessing the Application

1. **Public Home Page**: Navigate to `http://localhost:3001`
   - Browse hotel information
   - Make reservations
   - View room types and packages

2. **Admin Dashboard**: Navigate to `http://localhost:3001/login`
   - Use the "ড্যাশবোর্ডে যান (ডেভ মোড)" button for quick access
   - Or login with credentials

### Default Credentials

For development, you can use the dev mode button on the login page to bypass authentication.

### User Roles

- **Admin** - Full system access
- **Manager** - Hotel operations management
- **Front Desk** - Check-in/check-out operations
- **Housekeeping** - Housekeeping tasks
- **Store Manager** - Inventory management
- **HR** - Employee and HR management

---

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/refresh` | Refresh access token |

### Hotel Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/hotels` | Get all hotels |
| POST | `/api/hotels` | Create hotel |
| GET | `/api/hotels/:id` | Get hotel by ID |
| PUT | `/api/hotels/:id` | Update hotel |
| DELETE | `/api/hotels/:id` | Delete hotel |

### Reservations & Check-In/Out

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/check-in-out/reservations` | Get all reservations |
| POST | `/api/check-in-out/reservations` | Create reservation |
| POST | `/api/check-in-out/check-in/:id` | Check in guest |
| POST | `/api/check-in-out/check-out/:id` | Check out guest |

### Inventory Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/inventory/items` | Get all items |
| POST | `/api/inventory/items` | Create item |
| GET | `/api/inventory/vendors` | Get all vendors |
| POST | `/api/inventory/purchase-orders` | Create purchase order |

### Housekeeping

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/housekeeping/rooms/statuses` | Get room statuses |
| PUT | `/api/housekeeping/rooms/:id/status` | Update room status |
| POST | `/api/housekeeping/tasks` | Assign task |

### Employees

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| POST | `/api/employees` | Create employee |
| POST | `/api/employees/:id/attendance` | Mark attendance |

### Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/occupancy` | Get occupancy report |
| GET | `/api/reports/revenue` | Get revenue report |
| GET | `/api/reports/stock-consumption` | Get stock consumption report |

---

## 🖼 Screenshots

### Dashboard
The admin dashboard provides a comprehensive overview of hotel operations with real-time metrics and visualizations.

### Reservations
Manage guest reservations with an intuitive interface for booking, check-in, and check-out processes.

### Rooms Management
View and manage room availability, status, and details across all hotel properties.

### Analytics & Reports
Comprehensive reporting with interactive charts and data visualization for informed decision-making.

---

## 🔧 Development

### Backend Development

```bash
cd app/backend

# Install dependencies
npm install

# Run in development mode (with auto-reload)
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

### Frontend Development

```bash
cd app/frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Style

- **Backend**: TypeScript with strict type checking
- **Frontend**: ESLint with React and TypeScript rules
- **Formatting**: Follow existing code style

---

## 🐳 Docker

### Backend Services

The backend is fully containerized with Docker Compose:

```bash
cd app/backend

# Start all services (PostgreSQL, Redis, API)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Services Included

- **PostgreSQL** - Database server
- **Redis** - Caching layer
- **Backend API** - Node.js application

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

---

## 📄 License

This project is licensed under the ISC License.

---

## 👥 Authors

- **Jewel Mahmud** - [GitHub](https://github.com/Jewelmahmud)

---

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by industry-standard hotel management systems
- Special thanks to all contributors

---

## 📞 Support

For support, email support@hotelmanagement.com or open an issue in the repository.

---

<div align="center">

**Made with ❤️ for the hospitality industry**

⭐ Star this repo if you find it helpful!

</div>




