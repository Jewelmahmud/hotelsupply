import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Hotels from './pages/Hotels';
import Reservations from './pages/Reservations';
import Rooms from './pages/Rooms';
import Inventory from './pages/Inventory';
import Housekeeping from './pages/Housekeeping';
import Employees from './pages/Employees';
import Reports from './pages/Reports';
import Accounting from './pages/Accounting';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Layout from './components/Layout';

// Page title mapping
const pageTitles: Record<string, string> = {
  '/': 'গ্র্যান্ড হোটেলস - আপনার স্বাগতম',
  '/login': 'লগইন - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/dashboard': 'ড্যাশবোর্ড - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/hotels': 'হোটেল - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/reservations': 'রিজার্ভেশন - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/rooms': 'রুম - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/housekeeping': 'হাউজকিপিং - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/employees': 'টিম - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/inventory': 'ইনভেন্টরি - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/accounting': 'হিসাবরক্ষণ - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/reports': 'বিশ্লেষণ - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/settings': 'সেটিংস - হোটেল ব্যবস্থাপনা সিস্টেম',
  '/admin/help': 'সাহায্য - হোটেল ব্যবস্থাপনা সিস্টেম',
};

// Component to handle page title updates
function PageTitleHandler() {
  const location = useLocation();

  useEffect(() => {
    const title = pageTitles[location.pathname] || 'হোটেল ব্যবস্থাপনা সিস্টেম';
    document.title = title;
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <PageTitleHandler />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        {/* Redirect old routes to new admin routes */}
        <Route path="/dashboard" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/reservations" element={<Navigate to="/admin/reservations" replace />} />
        <Route path="/rooms" element={<Navigate to="/admin/rooms" replace />} />
        <Route path="/hotels" element={<Navigate to="/admin/hotels" replace />} />
        <Route path="/housekeeping" element={<Navigate to="/admin/housekeeping" replace />} />
        <Route path="/employees" element={<Navigate to="/admin/employees" replace />} />
        <Route path="/inventory" element={<Navigate to="/admin/inventory" replace />} />
        <Route path="/reports" element={<Navigate to="/admin/reports" replace />} />
        <Route path="/settings" element={<Navigate to="/admin/settings" replace />} />
        <Route path="/help" element={<Navigate to="/admin/help" replace />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="hotels" element={<Hotels />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="housekeeping" element={<Housekeeping />} />
          <Route path="employees" element={<Employees />} />
          <Route path="accounting" element={<Accounting />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="help" element={<Help />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;

