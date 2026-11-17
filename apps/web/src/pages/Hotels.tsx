import { useState } from 'react';
import {
  Plus,
  Search,
  Building2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Edit,
  Trash2,
  Eye,
  Download,
  MapPin,
  Phone,
  Mail,
  Globe,
  Star,
  Users,
  Bed,
  Calendar,
  TrendingUp,
  DollarSign,
  Building
} from 'lucide-react';

const Hotels = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  // Company/Brand information
  const companyInfo = {
    name: 'গ্র্যান্ড হোটেলস গ্রুপ',
    code: 'GHG',
    totalBranches: 5,
    totalRooms: 610,
    totalRevenue: 610000,
  };

  // Mock data for hotel branches
  const mockBranches = [
    {
      id: 1,
      branchName: 'গ্র্যান্ড হোটেল ঢাকা',
      branchCode: 'GHG-DHA-001',
      location: 'ঢাকা, বাংলাদেশ',
      address: 'ধানমন্ডি, ঢাকা-১২০৫',
      phone: '+880 2 1234-5678',
      email: 'dhaka@grandhotels.com',
      website: 'www.grandhotels.com/dhaka',
      status: 'active',
      totalRooms: 120,
      availableRooms: 45,
      occupiedRooms: 65,
      maintenanceRooms: 10,
      rating: 4.5,
      totalGuests: 180,
      revenue: 125000,
      revenueChange: 12.5,
      checkIns: 25,
      checkOuts: 18,
      manager: 'আহমেদ হাসান',
      createdAt: '২০২০-০১-১৫',
      lastUpdated: '২০২৪-১১-৩০',
    },
    {
      id: 2,
      branchName: 'গ্র্যান্ড হোটেল চট্টগ্রাম',
      branchCode: 'GHG-CTG-002',
      location: 'চট্টগ্রাম, বাংলাদেশ',
      address: 'আগরতলা, চট্টগ্রাম-৪০০০',
      phone: '+880 31 2345-6789',
      email: 'chittagong@grandhotels.com',
      website: 'www.grandhotels.com/chittagong',
      status: 'active',
      totalRooms: 80,
      availableRooms: 30,
      occupiedRooms: 45,
      maintenanceRooms: 5,
      rating: 4.2,
      totalGuests: 120,
      revenue: 85000,
      revenueChange: 8.3,
      checkIns: 15,
      checkOuts: 12,
      manager: 'ফাতেমা খান',
      createdAt: '২০২১-০৩-২০',
      lastUpdated: '২০২৪-১১-২৯',
    },
    {
      id: 3,
      branchName: 'গ্র্যান্ড রিসোর্ট কক্সবাজার',
      branchCode: 'GHG-CXB-003',
      location: 'কক্সবাজার, বাংলাদেশ',
      address: 'সমুদ্র সৈকত, কক্সবাজার-৪৭০০',
      phone: '+880 34 3456-7890',
      email: 'coxsbazar@grandhotels.com',
      website: 'www.grandhotels.com/coxsbazar',
      status: 'active',
      totalRooms: 150,
      availableRooms: 60,
      occupiedRooms: 80,
      maintenanceRooms: 10,
      rating: 4.8,
      totalGuests: 240,
      revenue: 180000,
      revenueChange: 15.7,
      checkIns: 35,
      checkOuts: 28,
      manager: 'করিম উদ্দিন',
      createdAt: '২০১৯-০৬-১০',
      lastUpdated: '২০২৪-১১-৩০',
    },
    {
      id: 4,
      branchName: 'গ্র্যান্ড হোটেল সিলেট',
      branchCode: 'GHG-SYL-004',
      location: 'সিলেট, বাংলাদেশ',
      address: 'জকিগঞ্জ, সিলেট-৩১০০',
      phone: '+880 82 4567-8901',
      email: 'sylhet@grandhotels.com',
      website: 'www.grandhotels.com/sylhet',
      status: 'maintenance',
      totalRooms: 60,
      availableRooms: 0,
      occupiedRooms: 0,
      maintenanceRooms: 60,
      rating: 4.0,
      totalGuests: 0,
      revenue: 0,
      revenueChange: -5.2,
      checkIns: 0,
      checkOuts: 0,
      manager: 'রোকেয়া বেগম',
      createdAt: '২০২২-০৫-১২',
      lastUpdated: '২০২৪-১১-২৫',
    },
    {
      id: 5,
      branchName: 'গ্র্যান্ড হোটেল গুলশান',
      branchCode: 'GHG-DHA-005',
      location: 'ঢাকা, বাংলাদেশ',
      address: 'গুলশান, ঢাকা-১২১২',
      phone: '+880 2 5678-9012',
      email: 'gulshan@grandhotels.com',
      website: 'www.grandhotels.com/gulshan',
      status: 'active',
      totalRooms: 200,
      availableRooms: 75,
      occupiedRooms: 110,
      maintenanceRooms: 15,
      rating: 4.6,
      totalGuests: 300,
      revenue: 220000,
      revenueChange: 18.9,
      checkIns: 45,
      checkOuts: 38,
      manager: 'ইমরান আলী',
      createdAt: '২০১৮-০৯-০৫',
      lastUpdated: '২০২৪-১১-৩০',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94', icon: CheckCircle, label: 'সক্রিয়' };
      case 'inactive':
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: XCircle, label: 'নিষ্ক্রিয়' };
      case 'maintenance':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336', icon: AlertCircle, label: 'রক্ষণাবেক্ষণ' };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: AlertCircle, label: 'অজানা' };
    }
  };

  const filteredBranches = mockBranches.filter((branch) => {
    const matchesSearch =
      branch.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.branchCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.manager.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || branch.status === statusFilter;
    const matchesLocation = locationFilter === 'all' || branch.location === locationFilter;

    return matchesSearch && matchesStatus && matchesLocation;
  });

  const stats = {
    total: mockBranches.length,
    active: mockBranches.filter((b) => b.status === 'active').length,
    maintenance: mockBranches.filter((b) => b.status === 'maintenance').length,
    totalRooms: mockBranches.reduce((sum, b) => sum + b.totalRooms, 0),
    totalRevenue: mockBranches.reduce((sum, b) => sum + b.revenue, 0),
  };

  const locations = Array.from(new Set(mockBranches.map((b) => b.location)));

  return (
    <div className="p-8 max-w-[2200px] mx-auto">
      {/* Company Header */}
      <div className="bg-white p-6 shadow-lg border border-gray-100 mb-8" style={{ borderRadius: '6px' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 flex items-center justify-center shadow-md"
              style={{
                borderRadius: '6px',
                backgroundColor: '#13452D'
              }}
            >
              <Building className="w-8 h-8" style={{ color: 'white' }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1" style={{ color: '#134E31' }}>
                {companyInfo.name}
              </h2>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>কোম্পানি কোড: <span className="font-bold" style={{ color: '#134E31' }}>{companyInfo.code}</span></span>
                <span>•</span>
                <span>{companyInfo.totalBranches}টি শাখা</span>
                <span>•</span>
                <span>{companyInfo.totalRooms}টি রুম</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500 mb-1">মোট মাসিক আয়</div>
            <div className="text-3xl font-black" style={{ color: '#134E31' }}>
              ${(companyInfo.totalRevenue / 1000).toFixed(0)}K
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{
              background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              শাখা ব্যবস্থাপনা
            </h1>
            <p className="text-gray-500 text-lg">
              আপনার কোম্পানির সব হোটেল শাখা দেখুন, পরিচালনা করুন এবং পারফরমেন্স ট্র্যাক করুন
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            className="px-6 py-3 font-bold text-sm flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
            style={{
              borderRadius: '6px',
              backgroundColor: '#13452D',
              color: 'white',
              boxShadow: '0 10px 25px -5px rgba(19, 69, 45, 0.3)'
            }}
          >
            <Plus className="w-5 h-5" />
            নতুন শাখা যোগ করুন
          </button>
          <button
            className="bg-white border-2 px-6 py-3 font-bold text-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 flex items-center gap-2"
            style={{
              borderRadius: '6px',
              color: '#134E31',
              borderColor: 'rgba(94, 189, 148, 0.5)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#13452D';
              e.currentTarget.style.borderColor = '#13452D';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.borderColor = 'rgba(94, 189, 148, 0.5)';
              e.currentTarget.style.color = '#134E31';
            }}
          >
            <Download className="w-4 h-4" />
            এক্সপোর্ট
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট শাখা</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.total}</div>
          <div className="text-xs font-medium text-gray-500">শাখা</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">সক্রিয়</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#5EBD94' }}>{stats.active}</div>
          <div className="text-xs font-medium text-gray-500">চালু</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">রক্ষণাবেক্ষণ</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#F44336' }}>{stats.maintenance}</div>
          <div className="text-xs font-medium text-gray-500">মেরামত</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট রুম</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.totalRooms}</div>
          <div className="text-xs font-medium text-gray-500">রুম</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট আয়</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>${(stats.totalRevenue / 1000).toFixed(0)}K</div>
          <div className="text-xs font-medium text-gray-500">এই মাস</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 shadow-lg border border-gray-100 mb-6" style={{ borderRadius: '6px' }}>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#8FB8A8' }} />
              <input
                type="text"
                placeholder="শাখার নাম, কোড, অবস্থান বা ম্যানেজারের নাম দিয়ে খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="md:w-48">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব অবস্থা</option>
              <option value="active">সক্রিয়</option>
              <option value="inactive">নিষ্ক্রিয়</option>
              <option value="maintenance">রক্ষণাবেক্ষণ</option>
            </select>
          </div>

          {/* Location Filter */}
          <div className="md:w-48">
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব অবস্থান</option>
              {locations.map((location) => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Branches Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBranches.map((branch) => {
          const statusStyle = getStatusColor(branch.status);
          const StatusIcon = statusStyle.icon;

          return (
            <div
              key={branch.id}
              className="bg-white p-6 shadow-lg border-2 transition-all duration-200 hover:shadow-xl"
              style={{
                borderRadius: '6px',
                borderColor: statusStyle.bg
              }}
            >
              {/* Branch Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div
                    className="w-16 h-16 flex items-center justify-center shadow-md"
                    style={{
                      borderRadius: '6px',
                      backgroundColor: '#13452D'
                    }}
                  >
                    <Building2 className="w-8 h-8" style={{ color: 'white' }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>
                        {branch.branchName}
                      </h3>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(branch.rating) ? 'fill-yellow-400' : ''}`}
                            style={{ color: i < Math.floor(branch.rating) ? '#FFC107' : '#E0E0E0' }}
                          />
                        ))}
                        <span className="text-xs font-bold ml-1" style={{ color: '#134E31' }}>
                          {branch.rating}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs font-medium text-gray-500 mb-1">{branch.branchCode}</div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" style={{ color: '#5EBD94' }} />
                      {branch.location}
                    </div>
                  </div>
                </div>
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: statusStyle.bg,
                    color: statusStyle.text
                  }}
                >
                  <StatusIcon className="w-3 h-3" />
                  {statusStyle.label}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-3 mb-4 p-4" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  <span className="text-gray-700">{branch.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  <span className="text-gray-700 truncate">{branch.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  <span className="text-gray-700 truncate">{branch.website}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  <span className="text-gray-700">{branch.manager}</span>
                </div>
              </div>

              {/* Room Stats */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="text-center p-3" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
                  <div className="text-2xl font-black mb-1" style={{ color: '#134E31' }}>{branch.totalRooms}</div>
                  <div className="text-xs font-semibold text-gray-600">মোট রুম</div>
                </div>
                <div className="text-center p-3" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
                  <div className="text-2xl font-black mb-1" style={{ color: '#5EBD94' }}>{branch.availableRooms}</div>
                  <div className="text-xs font-semibold text-gray-600">খালি</div>
                </div>
                <div className="text-center p-3" style={{ backgroundColor: 'rgba(33, 150, 243, 0.05)', borderRadius: '6px' }}>
                  <div className="text-2xl font-black mb-1" style={{ color: '#2196F3' }}>{branch.occupiedRooms}</div>
                  <div className="text-xs font-semibold text-gray-600">বুকড</div>
                </div>
                <div className="text-center p-3" style={{ backgroundColor: 'rgba(244, 67, 54, 0.05)', borderRadius: '6px' }}>
                  <div className="text-2xl font-black mb-1" style={{ color: '#F44336' }}>{branch.maintenanceRooms}</div>
                  <div className="text-xs font-semibold text-gray-600">রক্ষণাবেক্ষণ</div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="p-3 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4" style={{ color: '#5EBD94' }} />
                    <span className="text-xs font-semibold text-gray-600">আয়</span>
                  </div>
                  <div className="text-lg font-black" style={{ color: '#134E31' }}>
                    ${(branch.revenue / 1000).toFixed(0)}K
                  </div>
                  <div className="flex items-center gap-1 text-xs" style={{ color: branch.revenueChange > 0 ? '#5EBD94' : '#F44336' }}>
                    <TrendingUp className={`w-3 h-3 ${branch.revenueChange < 0 ? 'rotate-180' : ''}`} />
                    {Math.abs(branch.revenueChange)}%
                  </div>
                </div>
                <div className="p-3 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <Bed className="w-4 h-4" style={{ color: '#5EBD94' }} />
                    <span className="text-xs font-semibold text-gray-600">চেক-ইন</span>
                  </div>
                  <div className="text-lg font-black" style={{ color: '#134E31' }}>{branch.checkIns}</div>
                  <div className="text-xs text-gray-500">আজ</div>
                </div>
                <div className="p-3 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4" style={{ color: '#5EBD94' }} />
                    <span className="text-xs font-semibold text-gray-600">চেক-আউট</span>
                  </div>
                  <div className="text-lg font-black" style={{ color: '#134E31' }}>{branch.checkOuts}</div>
                  <div className="text-xs text-gray-500">আজ</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  সর্বশেষ আপডেট: {branch.lastUpdated}
                </div>
                <div className="flex gap-1">
                  <button
                    className="p-2 transition-all duration-200 hover:bg-gray-100"
                    style={{ borderRadius: '6px', color: '#5EBD94' }}
                    title="বিস্তারিত"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 transition-all duration-200 hover:bg-gray-100"
                    style={{ borderRadius: '6px', color: '#134E31' }}
                    title="সম্পাদনা"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 transition-all duration-200 hover:bg-gray-100"
                    style={{ borderRadius: '6px', color: '#F44336' }}
                    title="মুছে ফেলুন"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredBranches.length === 0 && (
        <div className="bg-white p-12 shadow-lg border border-gray-100 text-center" style={{ borderRadius: '6px' }}>
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4" style={{ backgroundColor: 'rgba(143, 184, 168, 0.1)', borderRadius: '6px' }}>
            <Search className="w-8 h-8" style={{ color: '#8FB8A8' }} />
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
            কোন শাখা পাওয়া যায়নি
          </h3>
          <p className="text-gray-500 text-sm">
            অনুগ্রহ করে আপনার অনুসন্ধান বা ফিল্টার মানদণ্ড পরিবর্তন করুন
          </p>
        </div>
      )}
    </div>
  );
};

export default Hotels;
