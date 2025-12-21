import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Building2, Rocket } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, refreshAuth } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'লগইন ব্যর্থ হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  const handleDevLogin = () => {
    const mockUser = {
      id: 'dev-user-1',
      email: 'dev@hotel.com',
      name: 'Development User',
      role: 'admin',
    };
    const mockToken = 'dev-token-' + Date.now();
    
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(mockUser));
    refreshAuth();
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)' }}>
      <div className="bg-white p-10 shadow-2xl w-full max-w-md border border-gray-100" style={{ borderRadius: '4px' }}>
        <div className="text-center mb-8">
          <div 
            className="inline-flex items-center justify-center w-20 h-20 mb-4"
            style={{ borderRadius: '6px', backgroundColor: '#13452D', boxShadow: '0 10px 25px rgba(19, 69, 45, 0.3)' }}
          >
            <Building2 className="w-10 h-10" style={{ color: 'white' }} />
          </div>
          <h1 className="text-3xl font-black mb-2" style={{ 
            background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            হোটেল ব্যবস্থাপনা সিস্টেম
          </h1>
          <p className="text-gray-500 font-medium">আপনার অ্যাকাউন্টে সাইন ইন করুন</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-600 px-4 py-3 text-sm font-semibold text-center" style={{ borderRadius: '4px' }}>
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-bold" style={{ color: '#134E31' }}>
              ইমেইল
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="আপনার ইমেইল লিখুন"
              className="w-full px-4 py-3.5 border-2 border-gray-200 text-base font-medium transition-all duration-200 focus:outline-none focus:ring-4 bg-gray-50 focus:bg-white"
              style={{ 
                borderRadius: '6px',
                '--tw-ring-color': 'rgba(94, 189, 148, 0.1)'
              } as React.CSSProperties}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#5EBD94';
                e.currentTarget.style.boxShadow = '0 0 0 4px rgba(94, 189, 148, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#e5e7eb';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-bold" style={{ color: '#134E31' }}>
              পাসওয়ার্ড
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="আপনার পাসওয়ার্ড লিখুন"
              className="w-full px-4 py-3.5 border-2 border-gray-200 text-base font-medium transition-all duration-200 focus:outline-none focus:ring-4 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px' }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#5EBD94';
                e.currentTarget.style.boxShadow = '0 0 0 4px rgba(94, 189, 148, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#e5e7eb';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-4 text-base font-black cursor-pointer transition-all duration-300 hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            style={{ 
              borderRadius: '6px',
              backgroundColor: '#13452D',
              color: 'white',
              boxShadow: '0 10px 25px rgba(19, 69, 45, 0.3)'
            }}
          >
            {loading ? 'সাইন ইন করা হচ্ছে...' : 'সাইন ইন'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={handleDevLogin}
            className="w-full px-4 py-3 bg-transparent border-2 text-sm font-bold cursor-pointer transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            style={{ 
              borderRadius: '6px',
              borderColor: '#8FB8A8',
              color: '#8FB8A8'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#13452D';
              e.currentTarget.style.borderColor = '#13452D';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = '#8FB8A8';
              e.currentTarget.style.color = '#8FB8A8';
            }}
          >
            <Rocket className="w-4 h-4" />
            ড্যাশবোর্ডে যান (ডেভ মোড)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
