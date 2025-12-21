import { useState } from 'react';
import {
  Plus,
  Search,
  XCircle,
  AlertCircle,
  Edit,
  Trash2,
  Eye,
  Download,
  Phone,
  Mail,
  Briefcase,
  Building2,
  Clock,
  Award,
  UserCheck,
  UserX,
  Star
} from 'lucide-react';

const Employees = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');

  // Mock data for employees
  const mockEmployees = [
    {
      id: 1,
      employeeId: 'EMP-001',
      name: 'আহমেদ হাসান',
      email: 'ahmed.hasan@hotel.com',
      phone: '+880 1712-345678',
      address: 'ধানমন্ডি, ঢাকা',
      department: 'Front Desk',
      role: 'Manager',
      status: 'active',
      joinDate: '২০২০-০১-১৫',
      salary: 50000,
      branch: 'গ্র্যান্ড হোটেল ঢাকা',
      shift: 'Day',
      performance: 4.5,
      tasksCompleted: 45,
      attendance: 95,
    },
    {
      id: 2,
      employeeId: 'EMP-002',
      name: 'ফাতেমা খান',
      email: 'fatema.khan@hotel.com',
      phone: '+880 1712-345679',
      address: 'আগরতলা, চট্টগ্রাম',
      department: 'Housekeeping',
      role: 'Supervisor',
      status: 'active',
      joinDate: '২০২১-০৩-২০',
      salary: 35000,
      branch: 'গ্র্যান্ড হোটেল চট্টগ্রাম',
      shift: 'Day',
      performance: 4.2,
      tasksCompleted: 38,
      attendance: 92,
    },
    {
      id: 3,
      employeeId: 'EMP-003',
      name: 'করিম উদ্দিন',
      email: 'karim.uddin@hotel.com',
      phone: '+880 1712-345680',
      address: 'সমুদ্র সৈকত, কক্সবাজার',
      department: 'Maintenance',
      role: 'Technician',
      status: 'active',
      joinDate: '২০১৯-০৬-১০',
      salary: 28000,
      branch: 'গ্র্যান্ড রিসোর্ট কক্সবাজার',
      shift: 'Night',
      performance: 4.8,
      tasksCompleted: 52,
      attendance: 98,
    },
    {
      id: 4,
      employeeId: 'EMP-004',
      name: 'রোকেয়া বেগম',
      email: 'rokeya.begum@hotel.com',
      phone: '+880 1712-345681',
      address: 'জকিগঞ্জ, সিলেট',
      department: 'Kitchen',
      role: 'Chef',
      status: 'active',
      joinDate: '২০২২-০৫-১২',
      salary: 40000,
      branch: 'গ্র্যান্ড হোটেল সিলেট',
      shift: 'Day',
      performance: 4.6,
      tasksCompleted: 42,
      attendance: 94,
    },
    {
      id: 5,
      employeeId: 'EMP-005',
      name: 'ইমরান আলী',
      email: 'imran.ali@hotel.com',
      phone: '+880 1712-345682',
      address: 'গুলশান, ঢাকা',
      department: 'Security',
      role: 'Security Officer',
      status: 'active',
      joinDate: '২০১৮-০৯-০৫',
      salary: 25000,
      branch: 'গ্র্যান্ড হোটেল গুলশান',
      shift: 'Night',
      performance: 4.3,
      tasksCompleted: 35,
      attendance: 90,
    },
    {
      id: 6,
      employeeId: 'EMP-006',
      name: 'সালমা খাতুন',
      email: 'salma.khatun@hotel.com',
      phone: '+880 1712-345683',
      address: 'ধানমন্ডি, ঢাকা',
      department: 'Front Desk',
      role: 'Receptionist',
      status: 'active',
      joinDate: '২০২৩-০২-১০',
      salary: 22000,
      branch: 'গ্র্যান্ড হোটেল ঢাকা',
      shift: 'Day',
      performance: 4.0,
      tasksCompleted: 28,
      attendance: 88,
    },
    {
      id: 7,
      employeeId: 'EMP-007',
      name: 'রাশেদ আহমেদ',
      email: 'rashed.ahmed@hotel.com',
      phone: '+880 1712-345684',
      address: 'গুলশান, ঢাকা',
      department: 'Housekeeping',
      role: 'Housekeeper',
      status: 'on-leave',
      joinDate: '২০২১-১১-১৫',
      salary: 20000,
      branch: 'গ্র্যান্ড হোটেল গুলশান',
      shift: 'Day',
      performance: 3.8,
      tasksCompleted: 25,
      attendance: 85,
    },
    {
      id: 8,
      employeeId: 'EMP-008',
      name: 'নাজমা আক্তার',
      email: 'nazma.akter@hotel.com',
      phone: '+880 1712-345685',
      address: 'আগরতলা, চট্টগ্রাম',
      department: 'Kitchen',
      role: 'Assistant Chef',
      status: 'active',
      joinDate: '২০২২-০৮-২০',
      salary: 18000,
      branch: 'গ্র্যান্ড হোটেল চট্টগ্রাম',
      shift: 'Day',
      performance: 4.1,
      tasksCompleted: 30,
      attendance: 91,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94', icon: UserCheck, label: 'সক্রিয়' };
      case 'inactive':
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: UserX, label: 'নিষ্ক্রিয়' };
      case 'on-leave':
        return { bg: 'rgba(255, 193, 7, 0.1)', text: '#FFC107', icon: AlertCircle, label: 'ছুটিতে' };
      case 'suspended':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336', icon: XCircle, label: 'স্থগিত' };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: AlertCircle, label: 'অজানা' };
    }
  };

  const getDepartmentLabel = (dept: string) => {
    const labels: { [key: string]: string } = {
      'Front Desk': 'ফ্রন্ট ডেস্ক',
      'Housekeeping': 'হাউজকিপিং',
      'Maintenance': 'রক্ষণাবেক্ষণ',
      'Kitchen': 'রান্নাঘর',
      'Security': 'নিরাপত্তা',
      'Management': 'ব্যবস্থাপনা',
    };
    return labels[dept] || dept;
  };

  const getRoleLabel = (role: string) => {
    const labels: { [key: string]: string } = {
      'Manager': 'ম্যানেজার',
      'Supervisor': 'সুপারভাইজার',
      'Technician': 'টেকনিশিয়ান',
      'Chef': 'শেফ',
      'Security Officer': 'নিরাপত্তা কর্মকর্তা',
      'Receptionist': 'রিসেপশনিস্ট',
      'Housekeeper': 'হাউজকিপার',
      'Assistant Chef': 'সহকারী শেফ',
    };
    return labels[role] || role;
  };

  const filteredEmployees = mockEmployees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || employee.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || employee.department === departmentFilter;
    const matchesRole = roleFilter === 'all' || employee.role === roleFilter;

    return matchesSearch && matchesStatus && matchesDepartment && matchesRole;
  });

  const stats = {
    total: mockEmployees.length,
    active: mockEmployees.filter((e) => e.status === 'active').length,
    onLeave: mockEmployees.filter((e) => e.status === 'on-leave').length,
    departments: Array.from(new Set(mockEmployees.map((e) => e.department))).length,
    avgPerformance: (mockEmployees.reduce((sum, e) => sum + e.performance, 0) / mockEmployees.length).toFixed(1),
  };

  const departments = Array.from(new Set(mockEmployees.map((e) => e.department)));
  const roles = Array.from(new Set(mockEmployees.map((e) => e.role)));

  return (
    <div className="p-8 max-w-[2200px] mx-auto">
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
              কর্মচারী ব্যবস্থাপনা
            </h1>
            <p className="text-gray-500 text-lg">
              সব কর্মচারী দেখুন, পরিচালনা করুন এবং পারফরমেন্স ট্র্যাক করুন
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
            নতুন কর্মচারী যোগ করুন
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
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.total}</div>
          <div className="text-xs font-medium text-gray-500">কর্মচারী</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">সক্রিয়</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#5EBD94' }}>{stats.active}</div>
          <div className="text-xs font-medium text-gray-500">কাজ করছে</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">ছুটিতে</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#FFC107' }}>{stats.onLeave}</div>
          <div className="text-xs font-medium text-gray-500">অনুপস্থিত</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বিভাগ</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.departments}</div>
          <div className="text-xs font-medium text-gray-500">বিভাগ</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">গড় পারফরমেন্স</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.avgPerformance}</div>
          <div className="text-xs font-medium text-gray-500">রেটিং</div>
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
                placeholder="নাম, আইডি, ইমেইল, বিভাগ বা পদবী দিয়ে খুঁজুন..."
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
              <option value="on-leave">ছুটিতে</option>
              <option value="suspended">স্থগিত</option>
            </select>
          </div>

          {/* Department Filter */}
          <div className="md:w-48">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব বিভাগ</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{getDepartmentLabel(dept)}</option>
              ))}
            </select>
          </div>

          {/* Role Filter */}
          <div className="md:w-48">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব পদবী</option>
              {roles.map((role) => (
                <option key={role} value={role}>{getRoleLabel(role)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredEmployees.map((employee) => {
          const statusStyle = getStatusColor(employee.status);
          const StatusIcon = statusStyle.icon;

          return (
            <div
              key={employee.id}
              className="bg-white p-6 shadow-lg border-2 transition-all duration-200 hover:shadow-xl"
              style={{
                borderRadius: '6px',
                borderColor: statusStyle.bg
              }}
            >
              {/* Employee Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 flex-1">
                  <div
                    className="w-14 h-14 flex items-center justify-center text-lg font-bold shadow-md"
                    style={{
                      borderRadius: '6px',
                      backgroundColor: '#13452D',
                      color: 'white'
                    }}
                  >
                    {employee.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1" style={{ color: '#134E31' }}>
                      {employee.name}
                    </h3>
                    <div className="text-xs font-medium text-gray-500 mb-1">{employee.employeeId}</div>
                    <div className="text-xs font-semibold" style={{ color: '#5EBD94' }}>
                      {getRoleLabel(employee.role)}
                    </div>
                  </div>
                </div>
                <div
                  className="flex items-center gap-1 px-2 py-1 text-xs font-bold"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: statusStyle.bg,
                    color: statusStyle.text
                  }}
                >
                  <StatusIcon className="w-3 h-3" />
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4 p-3" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  <span className="text-gray-700 text-xs truncate">{employee.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  <span className="text-gray-700 text-xs">{employee.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  <span className="text-gray-700 text-xs truncate">{employee.branch}</span>
                </div>
              </div>

              {/* Employee Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Briefcase className="w-4 h-4" style={{ color: '#8FB8A8' }} />
                    বিভাগ:
                  </span>
                  <span className="font-bold" style={{ color: '#134E31' }}>
                    {getDepartmentLabel(employee.department)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Clock className="w-4 h-4" style={{ color: '#8FB8A8' }} />
                    শিফট:
                  </span>
                  <span className="font-bold" style={{ color: '#134E31' }}>
                    {employee.shift === 'Day' ? 'দিন' : 'রাত'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Award className="w-4 h-4" style={{ color: '#8FB8A8' }} />
                    পারফরমেন্স:
                  </span>
                  <span className="font-bold flex items-center gap-1" style={{ color: '#134E31' }}>
                    {employee.performance}
                    <Star className="w-3 h-3 fill-yellow-400" style={{ color: '#FFC107' }} />
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">বেতন:</span>
                  <span className="font-bold" style={{ color: '#134E31' }}>
                    ৳{employee.salary.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="p-2 text-center" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
                  <div className="text-lg font-black" style={{ color: '#134E31' }}>{employee.tasksCompleted}</div>
                  <div className="text-xs font-semibold text-gray-600">টাস্ক</div>
                </div>
                <div className="p-2 text-center" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
                  <div className="text-lg font-black" style={{ color: '#134E31' }}>{employee.attendance}%</div>
                  <div className="text-xs font-semibold text-gray-600">উপস্থিতি</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  যোগদান: {employee.joinDate}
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

      {filteredEmployees.length === 0 && (
        <div className="bg-white p-12 shadow-lg border border-gray-100 text-center" style={{ borderRadius: '6px' }}>
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4" style={{ backgroundColor: 'rgba(143, 184, 168, 0.1)', borderRadius: '6px' }}>
            <Search className="w-8 h-8" style={{ color: '#8FB8A8' }} />
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
            কোন কর্মচারী পাওয়া যায়নি
          </h3>
          <p className="text-gray-500 text-sm">
            অনুগ্রহ করে আপনার অনুসন্ধান বা ফিল্টার মানদণ্ড পরিবর্তন করুন
          </p>
        </div>
      )}
    </div>
  );
};

export default Employees;
