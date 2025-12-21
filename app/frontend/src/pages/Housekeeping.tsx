import { useState } from 'react';
import {
  Plus,
  Search,
  Building2,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Calendar,
  Edit,
  Trash2,
  Eye,
  Download,
  Filter,
  Sparkles,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

const Housekeeping = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roomFilter, setRoomFilter] = useState('all');

  // Mock data for housekeeping tasks
  const mockRooms = [
    {
      id: 1,
      roomNumber: '101',
      roomType: 'Deluxe Suite',
      status: 'dirty',
      assignedTo: 'Alexandra Deff',
      priority: 'high',
      lastCleaned: '2024-11-28',
      nextCleaning: '2024-12-01',
      notes: 'Guest checked out, needs deep cleaning',
      amenities: ['TV', 'Mini Bar', 'Balcony'],
    },
    {
      id: 2,
      roomNumber: '102',
      roomType: 'Standard Room',
      status: 'clean',
      assignedTo: 'Edwin Adenike',
      priority: 'normal',
      lastCleaned: '2024-11-30',
      nextCleaning: '2024-12-02',
      notes: 'Ready for check-in',
      amenities: ['TV', 'WiFi'],
    },
    {
      id: 3,
      roomNumber: '205',
      roomType: 'Executive Suite',
      status: 'inspection',
      assignedTo: 'Isaac Oluwatemilorun',
      priority: 'high',
      lastCleaned: '2024-11-29',
      nextCleaning: '2024-12-01',
      notes: 'Pending final inspection',
      amenities: ['TV', 'Mini Bar', 'Jacuzzi'],
    },
    {
      id: 4,
      roomNumber: '312',
      roomType: 'Standard Room',
      status: 'occupied',
      assignedTo: 'David Oshodi',
      priority: 'normal',
      lastCleaned: '2024-11-30',
      nextCleaning: '2024-12-01',
      notes: 'Daily service required',
      amenities: ['TV', 'WiFi'],
    },
    {
      id: 5,
      roomNumber: '408',
      roomType: 'Deluxe Room',
      status: 'maintenance',
      assignedTo: null,
      priority: 'high',
      lastCleaned: '2024-11-25',
      nextCleaning: '2024-12-05',
      notes: 'AC repair in progress',
      amenities: ['TV', 'Mini Bar'],
    },
    {
      id: 6,
      roomNumber: '502',
      roomType: 'Penthouse',
      status: 'clean',
      assignedTo: 'Alexandra Deff',
      priority: 'high',
      lastCleaned: '2024-11-30',
      nextCleaning: '2024-12-02',
      notes: 'VIP room - ready',
      amenities: ['TV', 'Mini Bar', 'Jacuzzi', 'Balcony'],
    },
  ];

  const staffMembers = [
    { id: 1, name: 'Alexandra Deff', role: 'Supervisor', tasks: 8, status: 'active' },
    { id: 2, name: 'Edwin Adenike', role: 'Housekeeper', tasks: 12, status: 'active' },
    { id: 3, name: 'Isaac Oluwatemilorun', role: 'Housekeeper', tasks: 10, status: 'active' },
    { id: 4, name: 'David Oshodi', role: 'Inspector', tasks: 5, status: 'active' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'clean':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94', icon: CheckCircle, label: 'পরিষ্কার' };
      case 'dirty':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336', icon: XCircle, label: 'অপরিষ্কার' };
      case 'inspection':
        return { bg: 'rgba(255, 193, 7, 0.1)', text: '#FFC107', icon: AlertTriangle, label: 'পরিদর্শন' };
      case 'occupied':
        return { bg: 'rgba(33, 150, 243, 0.1)', text: '#2196F3', icon: Building2, label: 'বুকড' };
      case 'maintenance':
        return { bg: 'rgba(156, 39, 176, 0.1)', text: '#9C27B0', icon: AlertTriangle, label: 'রক্ষণাবেক্ষণ' };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: Clock, label: 'অজানা' };
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336' };
      case 'normal':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94' };
      case 'low':
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8' };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8' };
    }
  };

  const filteredRooms = mockRooms.filter((room) => {
    const matchesSearch =
      room.roomNumber.includes(searchTerm) ||
      room.roomType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (room.assignedTo && room.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || room.status === statusFilter;
    const matchesRoom = roomFilter === 'all' || true;

    return matchesSearch && matchesStatus && matchesRoom;
  });

  const stats = {
    total: mockRooms.length,
    clean: mockRooms.filter((r) => r.status === 'clean').length,
    dirty: mockRooms.filter((r) => r.status === 'dirty').length,
    inspection: mockRooms.filter((r) => r.status === 'inspection').length,
    occupied: mockRooms.filter((r) => r.status === 'occupied').length,
    maintenance: mockRooms.filter((r) => r.status === 'maintenance').length,
  };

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
              হাউজকিপিং
            </h1>
            <p className="text-gray-500 text-lg">
              রুম পরিষ্কার, পরিদর্শন এবং রক্ষণাবেক্ষণ কার্যক্রম পরিচালনা করুন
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
            নতুন টাস্ক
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
            <RefreshCw className="w-4 h-4" />
            রিফ্রেশ
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.total}</div>
          <div className="text-xs font-medium text-gray-500">রুম</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">পরিষ্কার</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#5EBD94' }}>{stats.clean}</div>
          <div className="text-xs font-medium text-gray-500">প্রস্তুত</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">অপরিষ্কার</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#F44336' }}>{stats.dirty}</div>
          <div className="text-xs font-medium text-gray-500">পরিষ্কার প্রয়োজন</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">পরিদর্শন</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#FFC107' }}>{stats.inspection}</div>
          <div className="text-xs font-medium text-gray-500">পর্যালোচনাধীন</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বুকড</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#2196F3' }}>{stats.occupied}</div>
          <div className="text-xs font-medium text-gray-500">ব্যবহৃত</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">রক্ষণাবেক্ষণ</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#9C27B0' }}>{stats.maintenance}</div>
          <div className="text-xs font-medium text-gray-500">মেরামত</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Filters */}
        <div className="lg:col-span-3 bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#8FB8A8' }} />
                <input
                  type="text"
                  placeholder="রুম নম্বর, টাইপ বা কর্মচারীর নাম দিয়ে খুঁজুন..."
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
                <option value="clean">পরিষ্কার</option>
                <option value="dirty">অপরিষ্কার</option>
                <option value="inspection">পরিদর্শন</option>
                <option value="occupied">বুকড</option>
                <option value="maintenance">রক্ষণাবেক্ষণ</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="md:w-48">
              <select
                value={roomFilter}
                onChange={(e) => setRoomFilter(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              >
                <option value="all">সব অগ্রাধিকার</option>
                <option value="high">উচ্চ</option>
                <option value="normal">সাধারণ</option>
                <option value="low">নিম্ন</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rooms List */}
        <div className="lg:col-span-2 bg-white shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>রুম তালিকা</h3>
              <span className="text-xs px-3 py-1 font-bold" style={{ backgroundColor: 'rgba(94, 189, 148, 0.1)', color: '#5EBD94', borderRadius: '6px' }}>
                {filteredRooms.length} রুম
              </span>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRooms.map((room) => {
                const statusStyle = getStatusColor(room.status);
                const priorityStyle = getPriorityColor(room.priority);
                const StatusIcon = statusStyle.icon;

                return (
                  <div
                    key={room.id}
                    className="p-4 border-2 transition-all duration-200 hover:shadow-md cursor-pointer"
                    style={{
                      borderRadius: '6px',
                      borderColor: statusStyle.bg,
                      backgroundColor: statusStyle.bg
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 flex items-center justify-center shadow-md"
                          style={{
                            borderRadius: '6px',
                            backgroundColor: '#13452D'
                          }}
                        >
                          <Building2 className="w-6 h-6" style={{ color: 'white' }} />
                        </div>
                        <div>
                          <div className="font-bold text-lg" style={{ color: '#134E31' }}>
                            রুম {room.roomNumber}
                          </div>
                          <div className="text-xs text-gray-500">{room.roomType}</div>
                        </div>
                      </div>
                      <div
                        className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold"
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

                    <div className="space-y-2 mb-3">
                      {room.assignedTo && (
                        <div className="flex items-center gap-2 text-sm">
                          <User className="w-4 h-4" style={{ color: '#5EBD94' }} />
                          <span style={{ color: '#134E31' }}>{room.assignedTo}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4" style={{ color: '#8FB8A8' }} />
                        <span className="text-gray-600">শেষ পরিষ্কার: {room.lastCleaned}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4" style={{ color: '#8FB8A8' }} />
                        <span className="text-gray-600">পরবর্তী: {room.nextCleaning}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="px-2.5 py-1 text-xs font-bold"
                        style={{
                          borderRadius: '6px',
                          backgroundColor: priorityStyle.bg,
                          color: priorityStyle.text
                        }}
                      >
                        {room.priority === 'high' ? 'উচ্চ' : room.priority === 'normal' ? 'সাধারণ' : 'নিম্ন'} অগ্রাধিকার
                      </div>
                      <div className="flex gap-1">
                        <button
                          className="p-1.5 transition-all duration-200 hover:bg-gray-100"
                          style={{ borderRadius: '6px', color: '#5EBD94' }}
                          title="সম্পাদনা"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1.5 transition-all duration-200 hover:bg-gray-100"
                          style={{ borderRadius: '6px', color: '#134E31' }}
                          title="বিস্তারিত"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {room.notes && (
                      <div className="pt-3 border-t border-gray-200">
                        <p className="text-xs text-gray-600">{room.notes}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {filteredRooms.length === 0 && (
              <div className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4" style={{ backgroundColor: 'rgba(143, 184, 168, 0.1)', borderRadius: '6px' }}>
                  <Search className="w-8 h-8" style={{ color: '#8FB8A8' }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
                  কোন রুম পাওয়া যায়নি
                </h3>
                <p className="text-gray-500 text-sm">
                  অনুগ্রহ করে আপনার অনুসন্ধান বা ফিল্টার মানদণ্ড পরিবর্তন করুন
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Staff & Quick Actions */}
        <div className="space-y-6">
          {/* Staff Members */}
          <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>কর্মচারী</h3>
              <button
                className="text-sm px-3 py-1.5 font-bold transition-colors flex items-center gap-1"
                style={{
                  borderRadius: '6px',
                  backgroundColor: '#13452D',
                  color: 'white'
                }}
              >
                <Plus className="w-3 h-3" />
                যোগ করুন
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {staffMembers.map((staff) => (
                <div
                  key={staff.id}
                  className="flex items-center gap-4 p-4 transition-all duration-200 hover:bg-gray-50 hover:shadow-md"
                  style={{ borderRadius: '6px' }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center text-base font-bold shadow-md"
                    style={{
                      borderRadius: '6px',
                      backgroundColor: '#13452D',
                      color: 'white'
                    }}
                  >
                    {staff.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold mb-1" style={{ color: '#134E31' }}>{staff.name}</div>
                    <div className="text-sm text-gray-500 mb-1.5">{staff.role}</div>
                    <div className="text-xs font-bold px-2 py-1 inline-block" style={{
                      borderRadius: '6px',
                      backgroundColor: 'rgba(94, 189, 148, 0.1)',
                      color: '#5EBD94'
                    }}>
                      {staff.tasks} টাস্ক
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
            <h3 className="text-xl font-bold mb-6" style={{ color: '#134E31' }}>দ্রুত কার্যক্রম</h3>
            <div className="flex flex-col gap-3">
              <button
                className="w-full px-4 py-3 font-bold text-sm transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2"
                style={{
                  borderRadius: '6px',
                  backgroundColor: '#13452D',
                  color: 'white',
                  boxShadow: '0 4px 15px rgba(19, 69, 45, 0.3)'
                }}
              >
                <Sparkles className="w-4 h-4" />
                সব রুম পরিষ্কার করুন
              </button>
              <button
                className="w-full px-4 py-3 font-bold text-sm transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2 border-2"
                style={{
                  borderRadius: '6px',
                  borderColor: 'rgba(94, 189, 148, 0.5)',
                  color: '#134E31'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#13452D';
                  e.currentTarget.style.borderColor = '#13452D';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(94, 189, 148, 0.5)';
                  e.currentTarget.style.color = '#134E31';
                }}
              >
                <CheckCircle className="w-4 h-4" />
                পরিদর্শন সম্পন্ন করুন
              </button>
              <button
                className="w-full px-4 py-3 font-bold text-sm transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2 border-2"
                style={{
                  borderRadius: '6px',
                  borderColor: 'rgba(94, 189, 148, 0.5)',
                  color: '#134E31'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#13452D';
                  e.currentTarget.style.borderColor = '#13452D';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(94, 189, 148, 0.5)';
                  e.currentTarget.style.color = '#134E31';
                }}
              >
                <Calendar className="w-4 h-4" />
                পরিষ্কারের সময়সূচী
              </button>
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
            <h3 className="text-xl font-bold mb-6" style={{ color: '#134E31' }}>আজকের সময়সূচী</h3>
            <div className="flex flex-col gap-3">
              <div className="p-4 border" style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(94, 189, 148, 0.05)',
                borderColor: 'rgba(94, 189, 148, 0.2)'
              }}>
                <div className="font-bold mb-1 flex items-center gap-2" style={{ color: '#134E31' }}>
                  <Clock className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  ০৯:০০ - ১০:০০
                </div>
                <div className="text-sm text-gray-600">রুম ১০১-১০৫ পরিষ্কার</div>
                <div className="text-xs text-gray-500 mt-1">Alexandra Deff</div>
              </div>
              <div className="p-4 border" style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(94, 189, 148, 0.05)',
                borderColor: 'rgba(94, 189, 148, 0.2)'
              }}>
                <div className="font-bold mb-1 flex items-center gap-2" style={{ color: '#134E31' }}>
                  <Clock className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  ১০:৩০ - ১১:৩০
                </div>
                <div className="text-sm text-gray-600">রুম ২০৫-২১০ পরিদর্শন</div>
                <div className="text-xs text-gray-500 mt-1">David Oshodi</div>
              </div>
              <div className="p-4 border" style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(94, 189, 148, 0.05)',
                borderColor: 'rgba(94, 189, 148, 0.2)'
              }}>
                <div className="font-bold mb-1 flex items-center gap-2" style={{ color: '#134E31' }}>
                  <Clock className="w-4 h-4" style={{ color: '#5EBD94' }} />
                  ১৪:০০ - ১৫:০০
                </div>
                <div className="text-sm text-gray-600">রুম ৩১২-৩১৮ পরিষ্কার</div>
                <div className="text-xs text-gray-500 mt-1">Edwin Adenike</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Housekeeping;
