import { useEffect, useRef } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Calendar, 
  Building2, 
  Sparkles, 
  Users, 
  Package, 
  TrendingUp,
  Settings,
  HelpCircle,
  LogOut,
  Search,
  Mail,
  Bell,
  DoorOpen,
  Calculator
} from 'lucide-react';

const Layout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const navigation = [
    { path: '/admin/dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { path: '/admin/reservations', label: 'রিজার্ভেশন', icon: Calendar },
    { path: '/admin/rooms', label: 'রুম', icon: DoorOpen },
    { path: '/admin/hotels', label: 'হোটেল', icon: Building2 },
    { path: '/admin/housekeeping', label: 'হাউজকিপিং', icon: Sparkles },
    { path: '/admin/employees', label: 'টিম', icon: Users },
    { path: '/admin/inventory', label: 'ইনভেন্টরি', icon: Package },
    { path: '/admin/accounting', label: 'হিসাবরক্ষণ', icon: Calculator },
    { path: '/admin/reports', label: 'বিশ্লেষণ', icon: TrendingUp },
  ];

  const generalNav = [
    { path: '/admin/settings', label: 'সেটিংস', icon: Settings },
    { path: '/admin/help', label: 'সাহায্য', icon: HelpCircle },
  ];

  // Keyboard shortcut handler for Ctrl+F / Cmd+F
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Check for Ctrl+F (Windows/Linux) or Cmd+F (Mac)
      if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
        event.preventDefault(); // Prevent browser's default search
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <aside className="w-72 bg-white/80 backdrop-blur-sm flex flex-col fixed h-screen overflow-y-auto border-r border-gray-200/50 shadow-lg z-[100]">
        <div className="p-6 border-b border-gray-200/50" style={{ background: 'linear-gradient(to right, rgba(94, 189, 148, 0.05), rgba(94, 189, 148, 0.05))' }}>
          <div className="flex items-center gap-3 group">
            <div 
              className="w-10 h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              style={{
                borderRadius: '6px', 
                backgroundColor: '#13452D',
                boxShadow: '0 4px 15px rgba(19, 69, 45, 0.3)'
              }}
            >
              <Building2 className="w-6 h-6" style={{ color: 'white' }} />
            </div>
            <div>
              <span className="text-2xl font-bold" style={{
                background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                HMS
              </span>
              <p className="text-xs font-medium" style={{ color: '#8FB8A8' }}>হোটেল ব্যবস্থাপনা</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-6 overflow-y-auto px-3">
          <div className="mb-8">
            <div className="text-[10px] font-bold uppercase tracking-widest px-4 mb-4" style={{ color: '#8FB8A8' }}>
              মেনু
            </div>
            <div className="space-y-1">
              {navigation.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex items-center gap-3 px-4 py-3 transition-all duration-200 w-full text-left relative ${
                      location.pathname === item.path
                        ? 'font-semibold shadow-md'
                        : 'hover:bg-opacity-10'
                    }`}
                    style={location.pathname === item.path
                      ? { 
                          backgroundColor: '#13452D',
                          color: 'white',
                          boxShadow: '0 4px 15px rgba(19, 69, 45, 0.2)',
                          borderRadius: '6px'
                        }
                      : { 
                          color: '#8FB8A8',
                          borderRadius: '6px'
                        }
                    }
                    onMouseEnter={(e) => {
                      if (location.pathname !== item.path) {
                        e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.1)';
                        e.currentTarget.style.color = '#5EBD94';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (location.pathname !== item.path) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#8FB8A8';
                      }
                    }}
                  >
                    <IconComponent 
                      className={`w-5 h-5 transition-transform duration-200 ${
                        location.pathname === item.path ? 'scale-110' : 'group-hover:scale-110'
                      }`}
                      style={{ 
                        color: location.pathname === item.path ? 'white' : 'inherit'
                      }}
                    />
                    <span className="font-medium text-sm">{item.label}</span>
                    {location.pathname === item.path && (
                      <div className="absolute right-2 w-1.5 h-1.5 animate-pulse" style={{ backgroundColor: '#134E31', borderRadius: '50%' }}></div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mb-8">
            <div className="text-[10px] font-bold uppercase tracking-widest px-4 mb-4" style={{ color: '#8FB8A8' }}>
              সাধারণ
            </div>
            <div className="space-y-1">
              {generalNav.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex items-center gap-3 px-4 py-3 transition-all duration-200 w-full text-left ${
                      location.pathname === item.path
                        ? 'font-semibold shadow-md'
                        : ''
                    }`}
                    style={location.pathname === item.path
                      ? { 
                          backgroundColor: '#13452D',
                          color: 'white',
                          boxShadow: '0 4px 15px rgba(19, 69, 45, 0.2)',
                          borderRadius: '6px'
                        }
                      : { 
                          color: '#8FB8A8',
                          borderRadius: '6px'
                        }
                    }
                    onMouseEnter={(e) => {
                      if (location.pathname !== item.path) {
                        e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.1)';
                        e.currentTarget.style.color = '#5EBD94';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (location.pathname !== item.path) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#8FB8A8';
                      }
                    }}
                  >
                    <IconComponent 
                      className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
                      style={{ 
                        color: location.pathname === item.path ? 'white' : 'inherit'
                      }}
                    />
                    <span className="font-medium text-sm">{item.label}</span>
                  </Link>
                );
              })}
              <button
                onClick={logout}
                className="group flex items-center gap-3 px-4 py-3 transition-all duration-200 w-full text-left text-red-500 hover:bg-red-50 hover:text-red-600"
                style={{ borderRadius: '6px' }}
              >
                <LogOut className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                <span className="font-medium text-sm">লগআউট</span>
              </button>
            </div>
          </div>
        </nav>
      </aside>

      <div className="flex-1 ml-72 flex flex-col min-h-screen">
        <header className="bg-white/80 backdrop-blur-md px-8 py-4 border-b border-gray-200/50 flex justify-between items-center sticky top-0 z-50 shadow-sm">
          <div className="flex-1 max-w-lg">
            <div 
              className="flex items-center bg-gray-50/80 px-4 py-2.5 gap-3 border border-gray-200/50 transition-all duration-200 focus-within:bg-white focus-within:shadow-sm"
              style={{ borderRadius: '6px' }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#5EBD94';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(94, 189, 148, 0.1)';
              }}
            >
              <Search className="w-5 h-5" style={{ color: '#8FB8A8' }} />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="টাস্ক, অতিথি, রুম খুঁজুন..."
                className="flex-1 border-none bg-transparent outline-none text-sm font-medium"
                style={{ color: '#134E31' }}
              />
              <span className="text-[10px] bg-white px-2 py-1 border border-gray-200/50 font-mono font-semibold" style={{ color: '#8FB8A8', borderRadius: '4px' }}>
                ⌘F
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              className="relative w-11 h-11 bg-gray-50 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md group"
              style={{ borderRadius: '6px' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f9fafb';
              }}
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" style={{ color: '#8FB8A8' }} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500" style={{ borderRadius: '50%' }}></span>
            </button>
            <button 
              className="relative w-11 h-11 bg-gray-50 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md group"
              style={{ borderRadius: '6px' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f9fafb';
              }}
            >
              <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" style={{ color: '#8FB8A8' }} />
              <span className="absolute top-2 right-2 w-2 h-2 animate-pulse" style={{ backgroundColor: '#5EBD94', borderRadius: '50%' }}></span>
            </button>
            <div className="flex items-center gap-3 px-3 py-2 cursor-pointer transition-all duration-200 hover:bg-gray-50 group" style={{ borderRadius: '6px' }}>
              <div 
                className="w-11 h-11 flex items-center justify-center font-bold text-sm shadow-md group-hover:scale-110 transition-transform duration-200"
                style={{ 
                  borderRadius: '6px',
                  backgroundColor: '#13452D',
                  color: 'white',
                  boxShadow: '0 4px 15px rgba(19, 69, 45, 0.3)'
                }}
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex flex-col">
                <div className="text-sm font-bold leading-tight" style={{ color: '#134E31' }}>
                  {user?.name || 'ব্যবহারকারী'}
                </div>
                <div className="text-xs leading-tight" style={{ color: '#8FB8A8' }}>
                  {user?.email || 'user@hotel.com'}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
