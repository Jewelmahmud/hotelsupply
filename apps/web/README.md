# Hotel Management System - Frontend

## Overview
Frontend application for the Hotel Management System built with React, TypeScript, and Vite.

## Features
- Modern React with TypeScript
- React Router for navigation
- React Query for data fetching
- Responsive design
- Role-based UI access
- JWT authentication

## Prerequisites
- Node.js 20+
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (optional):
```env
VITE_API_URL=http://localhost:3000/api
```

3. Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3001`

## Build

```bash
npm run build
```

The build output will be in the `dist` directory.

## Project Structure

```
src/
  components/     # Reusable components
  contexts/       # React contexts (Auth)
  pages/          # Page components
  services/       # API service functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

ISC

