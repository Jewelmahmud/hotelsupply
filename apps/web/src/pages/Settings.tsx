import { useState } from 'react';
import {
  Save,
  User,
  Building2,
  Bell,
  Shield,
  Globe,
  Mail,
  Phone,
  MapPin,
  Clock,
  CreditCard,
  Palette,
  Key,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);

  // Profile settings state
  const [profileData, setProfileData] = useState({
    name: user?.name || 'ব্যবহারকারী',
    email: user?.email || 'user@hotel.com',
    phone: '+880 1712-345678',
    address: 'ধানমন্ডি, ঢাকা',
    language: 'bangla',
    timezone: 'Asia/Dhaka',
  });

  // Hotel settings state
  const [hotelData, setHotelData] = useState({
    hotelName: 'গ্র্যান্ড হোটেলস গ্রুপ',
    address: 'ধানমন্ডি, ঢাকা-১২০৫',
    phone: '+880 2 1234-5678',
    email: 'info@grandhotels.com',
    website: 'www.grandhotels.com',
    currency: 'BDT',
    taxRate: 15,
    checkInTime: '14:00',
    checkOutTime: '12:00',
  });

  // Notification settings state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    reservationAlerts: true,
    paymentAlerts: true,
    maintenanceAlerts: true,
    lowStockAlerts: true,
  });

  // Security settings state
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
  });

  const tabs = [
    { id: 'profile', label: 'প্রোফাইল', icon: User },
    { id: 'hotel', label: 'হোটেল', icon: Building2 },
    { id: 'notifications', label: 'বিজ্ঞপ্তি', icon: Bell },
    { id: 'security', label: 'নিরাপত্তা', icon: Shield },
    { id: 'appearance', label: 'দেখার ধরন', icon: Palette },
  ];

  const handleSave = () => {
    // Handle save logic here
    console.log('Settings saved');
  };

  const handleInputChange = (section: string, field: string, value: any) => {
    if (section === 'profile') {
      setProfileData({ ...profileData, [field]: value });
    } else if (section === 'hotel') {
      setHotelData({ ...hotelData, [field]: value });
    } else if (section === 'notifications') {
      setNotifications({ ...notifications, [field]: value });
    } else if (section === 'security') {
      setSecurity({ ...security, [field]: value });
    }
  };

  return (
    <div className="p-8 max-w-[2200px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{
          background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          সেটিংস
        </h1>
        <p className="text-gray-500 text-lg">
          আপনার অ্যাকাউন্ট এবং হোটেল সেটিংস পরিচালনা করুন
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-white p-4 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
            <div className="space-y-1">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 text-left ${
                      activeTab === tab.id ? 'font-semibold shadow-md' : ''
                    }`}
                    style={activeTab === tab.id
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
                      if (activeTab !== tab.id) {
                        e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.1)';
                        e.currentTarget.style.color = '#5EBD94';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeTab !== tab.id) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#8FB8A8';
                      }
                    }}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="font-medium text-sm">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#134E31' }}>প্রোফাইল সেটিংস</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <User className="w-4 h-4 inline mr-2" />
                      নাম
                    </label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => handleInputChange('profile', 'name', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Mail className="w-4 h-4 inline mr-2" />
                      ইমেইল
                    </label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('profile', 'email', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Phone className="w-4 h-4 inline mr-2" />
                      ফোন
                    </label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => handleInputChange('profile', 'phone', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <MapPin className="w-4 h-4 inline mr-2" />
                      ঠিকানা
                    </label>
                    <input
                      type="text"
                      value={profileData.address}
                      onChange={(e) => handleInputChange('profile', 'address', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Globe className="w-4 h-4 inline mr-2" />
                      ভাষা
                    </label>
                    <select
                      value={profileData.language}
                      onChange={(e) => handleInputChange('profile', 'language', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    >
                      <option value="bangla">বাংলা</option>
                      <option value="english">English</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Clock className="w-4 h-4 inline mr-2" />
                      সময় অঞ্চল
                    </label>
                    <select
                      value={profileData.timezone}
                      onChange={(e) => handleInputChange('profile', 'timezone', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    >
                      <option value="Asia/Dhaka">Asia/Dhaka (BST)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Hotel Settings */}
          {activeTab === 'hotel' && (
            <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#134E31' }}>হোটেল সেটিংস</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Building2 className="w-4 h-4 inline mr-2" />
                      হোটেলের নাম
                    </label>
                    <input
                      type="text"
                      value={hotelData.hotelName}
                      onChange={(e) => handleInputChange('hotel', 'hotelName', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <MapPin className="w-4 h-4 inline mr-2" />
                      ঠিকানা
                    </label>
                    <input
                      type="text"
                      value={hotelData.address}
                      onChange={(e) => handleInputChange('hotel', 'address', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Phone className="w-4 h-4 inline mr-2" />
                      ফোন
                    </label>
                    <input
                      type="tel"
                      value={hotelData.phone}
                      onChange={(e) => handleInputChange('hotel', 'phone', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Mail className="w-4 h-4 inline mr-2" />
                      ইমেইল
                    </label>
                    <input
                      type="email"
                      value={hotelData.email}
                      onChange={(e) => handleInputChange('hotel', 'email', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Globe className="w-4 h-4 inline mr-2" />
                      ওয়েবসাইট
                    </label>
                    <input
                      type="url"
                      value={hotelData.website}
                      onChange={(e) => handleInputChange('hotel', 'website', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <CreditCard className="w-4 h-4 inline mr-2" />
                      মুদ্রা
                    </label>
                    <select
                      value={hotelData.currency}
                      onChange={(e) => handleInputChange('hotel', 'currency', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    >
                      <option value="BDT">BDT (৳)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      কর হার (%)
                    </label>
                    <input
                      type="number"
                      value={hotelData.taxRate}
                      onChange={(e) => handleInputChange('hotel', 'taxRate', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Clock className="w-4 h-4 inline mr-2" />
                      চেক-ইন সময়
                    </label>
                    <input
                      type="time"
                      value={hotelData.checkInTime}
                      onChange={(e) => handleInputChange('hotel', 'checkInTime', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                      <Clock className="w-4 h-4 inline mr-2" />
                      চেক-আউট সময়
                    </label>
                    <input
                      type="time"
                      value={hotelData.checkOutTime}
                      onChange={(e) => handleInputChange('hotel', 'checkOutTime', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#134E31' }}>বিজ্ঞপ্তি সেটিংস</h2>
              <div className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)' }}>
                    <div>
                      <div className="font-bold text-sm mb-1" style={{ color: '#134E31' }}>
                        {key === 'emailNotifications' && 'ইমেইল বিজ্ঞপ্তি'}
                        {key === 'smsNotifications' && 'এসএমএস বিজ্ঞপ্তি'}
                        {key === 'pushNotifications' && 'পুশ বিজ্ঞপ্তি'}
                        {key === 'reservationAlerts' && 'রিজার্ভেশন সতর্কতা'}
                        {key === 'paymentAlerts' && 'পেমেন্ট সতর্কতা'}
                        {key === 'maintenanceAlerts' && 'রক্ষণাবেক্ষণ সতর্কতা'}
                        {key === 'lowStockAlerts' && 'কম স্টক সতর্কতা'}
                      </div>
                      <div className="text-xs text-gray-500">
                        {key === 'emailNotifications' && 'ইমেইলের মাধ্যমে বিজ্ঞপ্তি পান'}
                        {key === 'smsNotifications' && 'এসএমএসের মাধ্যমে বিজ্ঞপ্তি পান'}
                        {key === 'pushNotifications' && 'ব্রাউজার পুশ বিজ্ঞপ্তি পান'}
                        {key === 'reservationAlerts' && 'নতুন রিজার্ভেশন সম্পর্কে জানুন'}
                        {key === 'paymentAlerts' && 'পেমেন্ট সম্পর্কে সতর্কতা পান'}
                        {key === 'maintenanceAlerts' && 'রক্ষণাবেক্ষণ কাজ সম্পর্কে জানুন'}
                        {key === 'lowStockAlerts' && 'কম স্টক সম্পর্কে সতর্কতা পান'}
                      </div>
                    </div>
                    <button
                      onClick={() => handleInputChange('notifications', key, !value)}
                      className={`w-14 h-7 flex items-center transition-all duration-200 ${
                        value ? 'justify-end' : 'justify-start'
                      }`}
                      style={{
                        borderRadius: '14px',
                        backgroundColor: value ? '#5EBD94' : '#E0E0E0',
                        padding: '2px'
                      }}
                    >
                      <div
                        className="w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-200"
                        style={{ transform: value ? 'translateX(0)' : 'translateX(-7px)' }}
                      >
                        {value ? (
                          <CheckCircle className="w-full h-full" style={{ color: '#5EBD94' }} />
                        ) : (
                          <XCircle className="w-full h-full" style={{ color: '#E0E0E0' }} />
                        )}
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#134E31' }}>নিরাপত্তা সেটিংস</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                    <Key className="w-4 h-4 inline mr-2" />
                    বর্তমান পাসওয়ার্ড
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="বর্তমান পাসওয়ার্ড লিখুন"
                      className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white pr-12"
                      style={{ borderRadius: '6px', color: '#134E31' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: '#8FB8A8' }}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                    <Key className="w-4 h-4 inline mr-2" />
                    নতুন পাসওয়ার্ড
                  </label>
                  <input
                    type="password"
                    placeholder="নতুন পাসওয়ার্ড লিখুন"
                    className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                    style={{ borderRadius: '6px', color: '#134E31' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                    <Key className="w-4 h-4 inline mr-2" />
                    পাসওয়ার্ড নিশ্চিত করুন
                  </label>
                  <input
                    type="password"
                    placeholder="পাসওয়ার্ড আবার লিখুন"
                    className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                    style={{ borderRadius: '6px', color: '#134E31' }}
                  />
                </div>
                <div className="flex items-center justify-between p-4 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)' }}>
                  <div>
                    <div className="font-bold text-sm mb-1" style={{ color: '#134E31' }}>দুই-ফ্যাক্টর প্রমাণীকরণ</div>
                    <div className="text-xs text-gray-500">আপনার অ্যাকাউন্টের নিরাপত্তা বাড়ান</div>
                  </div>
                  <button
                    onClick={() => handleInputChange('security', 'twoFactorAuth', !security.twoFactorAuth)}
                    className={`w-14 h-7 flex items-center transition-all duration-200 ${
                      security.twoFactorAuth ? 'justify-end' : 'justify-start'
                    }`}
                    style={{
                      borderRadius: '14px',
                      backgroundColor: security.twoFactorAuth ? '#5EBD94' : '#E0E0E0',
                      padding: '2px'
                    }}
                  >
                    <div
                      className="w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-200"
                      style={{ transform: security.twoFactorAuth ? 'translateX(0)' : 'translateX(-7px)' }}
                    >
                      {security.twoFactorAuth ? (
                        <CheckCircle className="w-full h-full" style={{ color: '#5EBD94' }} />
                      ) : (
                        <XCircle className="w-full h-full" style={{ color: '#E0E0E0' }} />
                      )}
                    </div>
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                    সেশন টাইমআউট (মিনিট)
                  </label>
                  <input
                    type="number"
                    value={security.sessionTimeout}
                    onChange={(e) => handleInputChange('security', 'sessionTimeout', parseInt(e.target.value))}
                    className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                    style={{ borderRadius: '6px', color: '#134E31' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                    পাসওয়ার্ড মেয়াদ (দিন)
                  </label>
                  <input
                    type="number"
                    value={security.passwordExpiry}
                    onChange={(e) => handleInputChange('security', 'passwordExpiry', parseInt(e.target.value))}
                    className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                    style={{ borderRadius: '6px', color: '#134E31' }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#134E31' }}>দেখার ধরন</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-4" style={{ color: '#134E31' }}>
                    থিম
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {['Light', 'Dark', 'Auto'].map((theme) => (
                      <button
                        key={theme}
                        className="p-4 border-2 transition-all duration-200 hover:shadow-md"
                        style={{
                          borderRadius: '6px',
                          borderColor: 'rgba(94, 189, 148, 0.5)',
                          backgroundColor: 'white'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = '#5EBD94';
                          e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(94, 189, 148, 0.5)';
                          e.currentTarget.style.backgroundColor = 'white';
                        }}
                      >
                        <div className="font-bold text-sm mb-2" style={{ color: '#134E31' }}>
                          {theme === 'Light' ? 'হালকা' : theme === 'Dark' ? 'গাঢ়' : 'স্বয়ংক্রিয়'}
                        </div>
                        <div className="text-xs text-gray-500">
                          {theme === 'Light' ? 'হালকা থিম ব্যবহার করুন' : theme === 'Dark' ? 'গাঢ় থিম ব্যবহার করুন' : 'সিস্টেম সেটিংস অনুসরণ করুন'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSave}
              className="px-6 py-3 font-bold text-sm flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
              style={{
                borderRadius: '6px',
                backgroundColor: '#13452D',
                color: 'white',
                boxShadow: '0 10px 25px -5px rgba(19, 69, 45, 0.3)'
              }}
            >
              <Save className="w-5 h-5" />
              পরিবর্তন সংরক্ষণ করুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

