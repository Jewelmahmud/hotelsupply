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
  Bed,
  Users,
  Wifi,
  Tv,
  Car,
  Coffee,
  Wind,
  DoorOpen,
  Calendar
} from 'lucide-react';

const Rooms = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Mock data for rooms
  const mockRooms = [
    {
      id: 1,
      roomNumber: '101',
      roomType: 'Deluxe Suite',
      floor: 1,
      status: 'occupied',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      currentGuest: 'John Doe',
      checkIn: '2024-11-28',
      checkOut: '2024-12-05',
      lastCleaned: '2024-11-28',
      maintenance: false,
    },
    {
      id: 2,
      roomNumber: '102',
      roomType: 'Standard Room',
      floor: 1,
      status: 'available',
      price: 150,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'AC'],
      currentGuest: null,
      checkIn: null,
      checkOut: null,
      lastCleaned: '2024-11-30',
      maintenance: false,
    },
    {
      id: 3,
      roomNumber: '205',
      roomType: 'Executive Suite',
      floor: 2,
      status: 'reserved',
      price: 450,
      maxGuests: 3,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony'],
      currentGuest: null,
      checkIn: '2024-12-03',
      checkOut: '2024-12-07',
      lastCleaned: '2024-11-29',
      maintenance: false,
    },
    {
      id: 4,
      roomNumber: '312',
      roomType: 'Standard Room',
      floor: 3,
      status: 'occupied',
      price: 150,
      maxGuests: 1,
      amenities: ['WiFi', 'TV', 'AC'],
      currentGuest: 'Jane Smith',
      checkIn: '2024-11-30',
      checkOut: '2024-12-07',
      lastCleaned: '2024-11-30',
      maintenance: false,
    },
    {
      id: 5,
      roomNumber: '408',
      roomType: 'Deluxe Room',
      floor: 4,
      status: 'maintenance',
      price: 200,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'AC'],
      currentGuest: null,
      checkIn: null,
      checkOut: null,
      lastCleaned: '2024-11-25',
      maintenance: true,
    },
    {
      id: 6,
      roomNumber: '502',
      roomType: 'Penthouse',
      floor: 5,
      status: 'available',
      price: 800,
      maxGuests: 4,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony', 'Parking'],
      currentGuest: null,
      checkIn: null,
      checkOut: null,
      lastCleaned: '2024-11-30',
      maintenance: false,
    },
    {
      id: 7,
      roomNumber: '201',
      roomType: 'Standard Room',
      floor: 2,
      status: 'available',
      price: 150,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'AC'],
      currentGuest: null,
      checkIn: null,
      checkOut: null,
      lastCleaned: '2024-11-30',
      maintenance: false,
    },
    {
      id: 8,
      roomNumber: '303',
      roomType: 'Deluxe Suite',
      floor: 3,
      status: 'reserved',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      currentGuest: null,
      checkIn: '2024-12-05',
      checkOut: '2024-12-08',
      lastCleaned: '2024-11-29',
      maintenance: false,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94', icon: CheckCircle, label: 'খালি' };
      case 'occupied':
        return { bg: 'rgba(33, 150, 243, 0.1)', text: '#2196F3', icon: Users, label: 'বুকড' };
      case 'reserved':
        return { bg: 'rgba(255, 193, 7, 0.1)', text: '#FFC107', icon: Calendar, label: 'রিজার্ভ' };
      case 'maintenance':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336', icon: AlertCircle, label: 'রক্ষণাবেক্ষণ' };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: AlertCircle, label: 'অজানা' };
    }
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return Wifi;
      case 'tv':
        return Tv;
      case 'parking':
        return Car;
      case 'mini bar':
        return Coffee;
      case 'ac':
        return Wind;
      default:
        return Bed;
    }
  };

  const filteredRooms = mockRooms.filter((room) => {
    const matchesSearch =
      room.roomNumber.includes(searchTerm) ||
      room.roomType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (room.currentGuest && room.currentGuest.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || room.status === statusFilter;
    const matchesType = typeFilter === 'all' || room.roomType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    total: mockRooms.length,
    available: mockRooms.filter((r) => r.status === 'available').length,
    occupied: mockRooms.filter((r) => r.status === 'occupied').length,
    reserved: mockRooms.filter((r) => r.status === 'reserved').length,
    maintenance: mockRooms.filter((r) => r.status === 'maintenance').length,
  };

  const roomTypes = Array.from(new Set(mockRooms.map((r) => r.roomType)));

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
              রুম ব্যবস্থাপনা
            </h1>
            <p className="text-gray-500 text-lg">
              হোটেলের সব রুম দেখুন, পরিচালনা করুন এবং রুমের অবস্থা ট্র্যাক করুন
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
            নতুন রুম যোগ করুন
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
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.total}</div>
          <div className="text-xs font-medium text-gray-500">রুম</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">খালি</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#5EBD94' }}>{stats.available}</div>
          <div className="text-xs font-medium text-gray-500">প্রস্তুত</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বুকড</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#2196F3' }}>{stats.occupied}</div>
          <div className="text-xs font-medium text-gray-500">ব্যবহৃত</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">রিজার্ভ</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#FFC107' }}>{stats.reserved}</div>
          <div className="text-xs font-medium text-gray-500">বুক করা</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">রক্ষণাবেক্ষণ</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#F44336' }}>{stats.maintenance}</div>
          <div className="text-xs font-medium text-gray-500">মেরামত</div>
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
                placeholder="রুম নম্বর, টাইপ বা অতিথির নাম দিয়ে খুঁজুন..."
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
              <option value="available">খালি</option>
              <option value="occupied">বুকড</option>
              <option value="reserved">রিজার্ভ</option>
              <option value="maintenance">রক্ষণাবেক্ষণ</option>
            </select>
          </div>

          {/* Type Filter */}
          <div className="md:w-48">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব টাইপ</option>
              {roomTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRooms.map((room) => {
          const statusStyle = getStatusColor(room.status);
          const StatusIcon = statusStyle.icon;

          return (
            <div
              key={room.id}
              className="bg-white p-6 shadow-lg border-2 transition-all duration-200 hover:shadow-xl cursor-pointer"
              style={{
                borderRadius: '6px',
                borderColor: statusStyle.bg
              }}
            >
              {/* Room Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 flex items-center justify-center shadow-md"
                    style={{
                      borderRadius: '6px',
                      backgroundColor: '#13452D'
                    }}
                  >
                    <DoorOpen className="w-7 h-7" style={{ color: 'white' }} />
                  </div>
                  <div>
                    <div className="font-bold text-xl" style={{ color: '#134E31' }}>
                      রুম {room.roomNumber}
                    </div>
                    <div className="text-xs text-gray-500">{room.roomType}</div>
                    <div className="text-xs text-gray-500">তলা {room.floor}</div>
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

              {/* Room Details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">দাম:</span>
                  <span className="text-sm font-bold" style={{ color: '#134E31' }}>
                    ${room.price}/রাত
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">সর্বোচ্চ অতিথি:</span>
                  <span className="text-sm font-bold flex items-center gap-1" style={{ color: '#134E31' }}>
                    <Users className="w-4 h-4" />
                    {room.maxGuests}
                  </span>
                </div>
                {room.currentGuest && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">বর্তমান অতিথি:</span>
                    <span className="text-sm font-bold" style={{ color: '#134E31' }}>
                      {room.currentGuest}
                    </span>
                  </div>
                )}
                {room.checkIn && room.checkOut && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">তারিখ:</span>
                    <span className="text-xs font-medium text-gray-500">
                      {room.checkIn} - {room.checkOut}
                    </span>
                  </div>
                )}
              </div>

              {/* Amenities */}
              <div className="mb-4">
                <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">সুবিধা</div>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((amenity, index) => {
                    const AmenityIcon = getAmenityIcon(amenity);
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-1 px-2 py-1 text-xs font-medium"
                        style={{
                          borderRadius: '6px',
                          backgroundColor: 'rgba(94, 189, 148, 0.1)',
                          color: '#5EBD94'
                        }}
                      >
                        <AmenityIcon className="w-3 h-3" />
                        {amenity}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  শেষ পরিষ্কার: {room.lastCleaned}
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

      {filteredRooms.length === 0 && (
        <div className="bg-white p-12 shadow-lg border border-gray-100 text-center" style={{ borderRadius: '6px' }}>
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
  );
};

export default Rooms;

