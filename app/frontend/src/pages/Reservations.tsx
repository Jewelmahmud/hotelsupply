import { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import api from '../services/authService';
import {
  Plus,
  Search,
  Calendar,
  Building2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Edit,
  Trash2,
  Eye,
  Download,
  X,
  Bed,
  Users,
  Wifi,
  Tv,
  Car,
  Coffee,
  Wind,
  DoorOpen,
  ArrowRight,
  ArrowLeft,
  Filter
} from 'lucide-react';

const Reservations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [bookingStep, setBookingStep] = useState<'select-room' | 'booking-form'>('select-room');
  const [roomSearchTerm, setRoomSearchTerm] = useState('');
  const [roomTypeFilter, setRoomTypeFilter] = useState('all');

  // const { data: reservations, isLoading } = useQuery({
  //   queryKey: ['reservations'],
  //   queryFn: async () => {
  //     const response = await api.get('/check-in-out/reservations');
  //     return response.data;
  //   },
  // });

  // Mock data for available rooms
  const mockAvailableRooms = [
    {
      id: 2,
      roomNumber: '102',
      roomType: 'Standard Room',
      floor: 1,
      status: 'available',
      price: 150,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 6,
      roomNumber: '201',
      roomType: 'Standard Room',
      floor: 2,
      status: 'available',
      price: 150,
      maxGuests: 1,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 7,
      roomNumber: '301',
      roomType: 'Deluxe Room',
      floor: 3,
      status: 'available',
      price: 200,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 8,
      roomNumber: '302',
      roomType: 'Deluxe Suite',
      floor: 3,
      status: 'available',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      lastCleaned: '2024-11-28',
    },
    {
      id: 9,
      roomNumber: '401',
      roomType: 'Executive Suite',
      floor: 4,
      status: 'available',
      price: 450,
      maxGuests: 3,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 10,
      roomNumber: '501',
      roomType: 'Penthouse',
      floor: 5,
      status: 'available',
      price: 800,
      maxGuests: 4,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'Balcony', 'AC', 'Parking'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 11,
      roomNumber: '103',
      roomType: 'Standard Room',
      floor: 1,
      status: 'available',
      price: 150,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 12,
      roomNumber: '104',
      roomType: 'Standard Room',
      floor: 1,
      status: 'available',
      price: 150,
      maxGuests: 1,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 13,
      roomNumber: '202',
      roomType: 'Deluxe Room',
      floor: 2,
      status: 'available',
      price: 200,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 14,
      roomNumber: '203',
      roomType: 'Standard Room',
      floor: 2,
      status: 'available',
      price: 150,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-28',
    },
    {
      id: 15,
      roomNumber: '204',
      roomType: 'Deluxe Suite',
      floor: 2,
      status: 'available',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 16,
      roomNumber: '303',
      roomType: 'Deluxe Room',
      floor: 3,
      status: 'available',
      price: 200,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'AC'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 17,
      roomNumber: '304',
      roomType: 'Executive Suite',
      floor: 3,
      status: 'available',
      price: 450,
      maxGuests: 3,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 18,
      roomNumber: '305',
      roomType: 'Standard Room',
      floor: 3,
      status: 'available',
      price: 150,
      maxGuests: 1,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-28',
    },
    {
      id: 19,
      roomNumber: '402',
      roomType: 'Deluxe Suite',
      floor: 4,
      status: 'available',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 20,
      roomNumber: '403',
      roomType: 'Deluxe Room',
      floor: 4,
      status: 'available',
      price: 200,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'AC'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 21,
      roomNumber: '404',
      roomType: 'Executive Suite',
      floor: 4,
      status: 'available',
      price: 450,
      maxGuests: 3,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 22,
      roomNumber: '405',
      roomType: 'Standard Room',
      floor: 4,
      status: 'available',
      price: 150,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-28',
    },
    {
      id: 23,
      roomNumber: '502',
      roomType: 'Executive Suite',
      floor: 5,
      status: 'available',
      price: 450,
      maxGuests: 3,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 24,
      roomNumber: '503',
      roomType: 'Deluxe Suite',
      floor: 5,
      status: 'available',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 25,
      roomNumber: '504',
      roomType: 'Penthouse',
      floor: 5,
      status: 'available',
      price: 800,
      maxGuests: 4,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'Balcony', 'AC', 'Parking'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 26,
      roomNumber: '601',
      roomType: 'Executive Suite',
      floor: 6,
      status: 'available',
      price: 450,
      maxGuests: 3,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 27,
      roomNumber: '602',
      roomType: 'Deluxe Suite',
      floor: 6,
      status: 'available',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 28,
      roomNumber: '603',
      roomType: 'Deluxe Room',
      floor: 6,
      status: 'available',
      price: 200,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'AC'],
      lastCleaned: '2024-11-28',
    },
    {
      id: 29,
      roomNumber: '604',
      roomType: 'Standard Room',
      floor: 6,
      status: 'available',
      price: 150,
      maxGuests: 1,
      amenities: ['WiFi', 'TV', 'AC'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 30,
      roomNumber: '701',
      roomType: 'Penthouse',
      floor: 7,
      status: 'available',
      price: 800,
      maxGuests: 4,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'Balcony', 'AC', 'Parking'],
      lastCleaned: '2024-11-29',
    },
    {
      id: 31,
      roomNumber: '702',
      roomType: 'Executive Suite',
      floor: 7,
      status: 'available',
      price: 450,
      maxGuests: 3,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'AC', 'Balcony'],
      lastCleaned: '2024-11-30',
    },
    {
      id: 32,
      roomNumber: '703',
      roomType: 'Deluxe Suite',
      floor: 7,
      status: 'available',
      price: 300,
      maxGuests: 2,
      amenities: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      lastCleaned: '2024-11-28',
    },
  ];

  // Mock data for demonstration
  const mockReservations = [
    {
      id: 1,
      reservationNumber: 'RES-2024-001',
      guestName: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1 234-567-8900',
      roomNumber: '101',
      roomType: 'Deluxe Suite',
      checkIn: '2024-12-01',
      checkOut: '2024-12-05',
      nights: 4,
      guests: 2,
      status: 'confirmed',
      totalAmount: 1200,
      paidAmount: 600,
      paymentStatus: 'partial',
      createdAt: '2024-11-15',
    },
    {
      id: 2,
      reservationNumber: 'RES-2024-002',
      guestName: 'Jane Smith',
      email: 'jane.smith@email.com',
      phone: '+1 234-567-8901',
      roomNumber: '205',
      roomType: 'Standard Room',
      checkIn: '2024-12-03',
      checkOut: '2024-12-07',
      nights: 4,
      guests: 1,
      status: 'confirmed',
      totalAmount: 800,
      paidAmount: 800,
      paymentStatus: 'paid',
      createdAt: '2024-11-18',
    },
    {
      id: 3,
      reservationNumber: 'RES-2024-003',
      guestName: 'Bob Johnson',
      email: 'bob.johnson@email.com',
      phone: '+1 234-567-8902',
      roomNumber: '312',
      roomType: 'Executive Suite',
      checkIn: '2024-12-10',
      checkOut: '2024-12-15',
      nights: 5,
      guests: 3,
      status: 'pending',
      totalAmount: 2000,
      paidAmount: 0,
      paymentStatus: 'pending',
      createdAt: '2024-11-20',
    },
    {
      id: 4,
      reservationNumber: 'RES-2024-004',
      guestName: 'Alice Brown',
      email: 'alice.brown@email.com',
      phone: '+1 234-567-8903',
      roomNumber: '408',
      roomType: 'Deluxe Room',
      checkIn: '2024-12-05',
      checkOut: '2024-12-08',
      nights: 3,
      guests: 2,
      status: 'cancelled',
      totalAmount: 900,
      paidAmount: 0,
      paymentStatus: 'refunded',
      createdAt: '2024-11-22',
    },
    {
      id: 5,
      reservationNumber: 'RES-2024-005',
      guestName: 'Charlie Wilson',
      email: 'charlie.wilson@email.com',
      phone: '+1 234-567-8904',
      roomNumber: '502',
      roomType: 'Penthouse',
      checkIn: '2024-12-20',
      checkOut: '2024-12-25',
      nights: 5,
      guests: 4,
      status: 'confirmed',
      totalAmount: 3500,
      paidAmount: 3500,
      paymentStatus: 'paid',
      createdAt: '2024-11-25',
    },
    {
      id: 6,
      reservationNumber: 'RES-2024-006',
      guestName: 'Diana Prince',
      email: 'diana.prince@email.com',
      phone: '+1 234-567-8905',
      roomNumber: '201',
      roomType: 'Standard Room',
      checkIn: '2024-12-12',
      checkOut: '2024-12-14',
      nights: 2,
      guests: 1,
      status: 'confirmed',
      totalAmount: 400,
      paidAmount: 400,
      paymentStatus: 'paid',
      createdAt: '2024-11-28',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94', icon: CheckCircle };
      case 'pending':
        return { bg: 'rgba(255, 193, 7, 0.1)', text: '#FFC107', icon: AlertCircle };
      case 'cancelled':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336', icon: XCircle };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: AlertCircle };
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94' };
      case 'partial':
        return { bg: 'rgba(255, 193, 7, 0.1)', text: '#FFC107' };
      case 'pending':
        return { bg: 'rgba(255, 152, 0, 0.1)', text: '#FF9800' };
      case 'refunded':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336' };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8' };
    }
  };

  const filteredReservations = mockReservations.filter((reservation) => {
    const matchesSearch =
      reservation.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.reservationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.roomNumber.includes(searchTerm) ||
      reservation.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter;
    const matchesDate = dateFilter === 'all' || true; // Add date filtering logic if needed

    return matchesSearch && matchesStatus && matchesDate;
  });

  const stats = {
    total: mockReservations.length,
    confirmed: mockReservations.filter((r) => r.status === 'confirmed').length,
    pending: mockReservations.filter((r) => r.status === 'pending').length,
    cancelled: mockReservations.filter((r) => r.status === 'cancelled').length,
  };

  const filteredAvailableRooms = mockAvailableRooms.filter((room) => {
    const matchesSearch =
      room.roomNumber.includes(roomSearchTerm) ||
      room.roomType.toLowerCase().includes(roomSearchTerm.toLowerCase());
    const matchesType = roomTypeFilter === 'all' || room.roomType === roomTypeFilter;
    return matchesSearch && matchesType;
  });

  // Get unique room types for filter
  const roomTypes = ['all', ...Array.from(new Set(mockAvailableRooms.map(room => room.roomType)))];

  const handleOpenModal = () => {
    setShowRoomModal(true);
    setBookingStep('select-room');
    setSelectedRoom(null);
    setRoomSearchTerm('');
    setRoomTypeFilter('all');
  };

  const handleCloseModal = () => {
    setShowRoomModal(false);
    setSelectedRoom(null);
    setBookingStep('select-room');
    setRoomSearchTerm('');
  };

  const handleRoomSelect = (room: any) => {
    setSelectedRoom(room);
    setBookingStep('booking-form');
  };

  const handleBackToRooms = () => {
    setBookingStep('select-room');
    setSelectedRoom(null);
  };

  const [bookingForm, setBookingForm] = useState({
    guestName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    specialRequests: '',
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking submission
    console.log('Booking submitted:', { room: selectedRoom, ...bookingForm });
    alert('রিজার্ভেশন সফল হয়েছে!');
    handleCloseModal();
    // Reset form
    setBookingForm({
      guestName: '',
      email: '',
      phone: '',
      checkIn: '',
      checkOut: '',
      guests: 1,
      specialRequests: '',
    });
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
              রিজার্ভেশন
            </h1>
            <p className="text-gray-500 text-lg">
              অতিথি রিজার্ভেশন, চেক-ইন এবং চেক-আউট পরিচালনা করুন
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleOpenModal}
            className="px-6 py-3 font-bold text-sm flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
            style={{
              borderRadius: '6px',
              backgroundColor: '#13452D',
              color: 'white',
              boxShadow: '0 10px 25px -5px rgba(19, 69, 45, 0.3)'
            }}
          >
            <Plus className="w-5 h-5" />
            নতুন রিজার্ভেশন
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.total}</div>
          <div className="text-xs font-medium text-gray-500">রিজার্ভেশন</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">নিশ্চিত</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#5EBD94' }}>{stats.confirmed}</div>
          <div className="text-xs font-medium text-gray-500">সক্রিয়</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বিচারাধীন</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#FFC107' }}>{stats.pending}</div>
          <div className="text-xs font-medium text-gray-500">অপেক্ষমান</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বাতিল</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#F44336' }}>{stats.cancelled}</div>
          <div className="text-xs font-medium text-gray-500">বাতিলকৃত</div>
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
                placeholder="অতিথির নাম, রিজার্ভেশন নম্বর, রুম বা ইমেইল দিয়ে খুঁজুন..."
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
              <option value="confirmed">নিশ্চিত</option>
              <option value="pending">বিচারাধীন</option>
              <option value="cancelled">বাতিল</option>
            </select>
          </div>

          {/* Date Filter */}
          <div className="md:w-48">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব তারিখ</option>
              <option value="today">আজ</option>
              <option value="week">এই সপ্তাহ</option>
              <option value="month">এই মাস</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="bg-white shadow-lg border border-gray-100 overflow-hidden" style={{ borderRadius: '6px' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  রিজার্ভেশন
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  অতিথি
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  রুম
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  তারিখ
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  অবস্থা
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  পেমেন্ট
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  পরিমাণ
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  কার্যক্রম
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredReservations.map((reservation) => {
                const statusStyle = getStatusColor(reservation.status);
                const paymentStyle = getPaymentStatusColor(reservation.paymentStatus);
                const StatusIcon = statusStyle.icon;

                return (
                  <tr
                    key={reservation.id}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold" style={{ color: '#134E31' }}>
                          {reservation.reservationNumber}
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          {reservation.createdAt}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold" style={{ color: '#134E31' }}>
                          {reservation.guestName}
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          {reservation.email}
                        </span>
                        <span className="text-xs text-gray-500">
                          {reservation.phone}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4" style={{ color: '#5EBD94' }} />
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold" style={{ color: '#134E31' }}>
                            রুম {reservation.roomNumber}
                          </span>
                          <span className="text-xs text-gray-500">
                            {reservation.roomType}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3" style={{ color: '#5EBD94' }} />
                          <span className="text-sm font-medium" style={{ color: '#134E31' }}>
                            {reservation.checkIn}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3" style={{ color: '#8FB8A8' }} />
                          <span className="text-sm font-medium" style={{ color: '#134E31' }}>
                            {reservation.checkOut}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 mt-1">
                          {reservation.nights} nights • {reservation.guests} guest{reservation.guests > 1 ? 's' : ''}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold"
                        style={{
                          borderRadius: '6px',
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.text
                        }}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {reservation.status === 'confirmed' ? 'নিশ্চিত' : reservation.status === 'pending' ? 'বিচারাধীন' : 'বাতিল'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className="inline-flex items-center px-3 py-1.5 text-xs font-bold"
                        style={{
                          borderRadius: '6px',
                          backgroundColor: paymentStyle.bg,
                          color: paymentStyle.text
                        }}
                      >
                        {reservation.paymentStatus === 'paid' ? 'পেমেন্ট করা হয়েছে' : reservation.paymentStatus === 'partial' ? 'আংশিক' : reservation.paymentStatus === 'pending' ? 'বিচারাধীন' : 'ফেরত দেওয়া হয়েছে'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold" style={{ color: '#134E31' }}>
                          ${reservation.totalAmount.toLocaleString()}
                        </span>
                        {reservation.paidAmount < reservation.totalAmount && (
                          <span className="text-xs text-gray-500">
                            প্রদত্ত: ${reservation.paidAmount.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          className="p-2 transition-all duration-200 hover:bg-gray-100"
                          style={{ borderRadius: '6px', color: '#5EBD94' }}
                          title="বিস্তারিত দেখুন"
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
                          title="মুছুন"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredReservations.length === 0 && (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4" style={{ backgroundColor: 'rgba(143, 184, 168, 0.1)', borderRadius: '6px' }}>
              <Search className="w-8 h-8" style={{ color: '#8FB8A8' }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
              কোন রিজার্ভেশন পাওয়া যায়নি
            </h3>
            <p className="text-gray-500 text-sm">
              অনুগ্রহ করে আপনার অনুসন্ধান বা ফিল্টার মানদণ্ড পরিবর্তন করুন
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredReservations.length > 0 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            দেখানো হচ্ছে <span className="font-semibold" style={{ color: '#134E31' }}>1-{filteredReservations.length}</span> এর{' '}
            <span className="font-semibold" style={{ color: '#134E31' }}>{filteredReservations.length}</span> রিজার্ভেশন
          </div>
          <div className="flex gap-2">
            <button
              className="px-4 py-2 text-sm font-semibold border-2 transition-all duration-200"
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
              পূর্ববর্তী
            </button>
            <button
              className="px-4 py-2 text-sm font-semibold border-2 transition-all duration-200"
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
              পরবর্তী
            </button>
          </div>
        </div>
      )}

      {/* Room Selection Modal */}
      {showRoomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col" style={{ borderRadius: '6px' }}>
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-bold" style={{ color: '#134E31' }}>
                  {bookingStep === 'select-room' ? 'রুম নির্বাচন করুন' : 'রিজার্ভেশন সম্পন্ন করুন'}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {bookingStep === 'select-room' 
                    ? 'উপলব্ধ রুম থেকে একটি নির্বাচন করুন' 
                    : `${selectedRoom?.roomType} - রুম ${selectedRoom?.roomNumber}`}
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-100 transition-colors"
                style={{ borderRadius: '6px' }}
              >
                <X className="w-6 h-6" style={{ color: '#8FB8A8' }} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {bookingStep === 'select-room' ? (
                <>
                  {/* Room Search - Fixed */}
                  <div className="p-6 pb-4 border-b border-gray-200 flex-shrink-0">
                    <div className="flex gap-3">
                      <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#8FB8A8' }} />
                        <input
                          type="text"
                          placeholder="রুম নম্বর বা টাইপ দিয়ে খুঁজুন..."
                          value={roomSearchTerm}
                          onChange={(e) => setRoomSearchTerm(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                          style={{ borderRadius: '6px', color: '#134E31' }}
                        />
                      </div>
                      <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 z-10" style={{ color: '#8FB8A8' }} />
                        <select
                          value={roomTypeFilter}
                          onChange={(e) => setRoomTypeFilter(e.target.value)}
                          className="pl-12 pr-10 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white appearance-none cursor-pointer"
                          style={{ borderRadius: '6px', color: '#134E31', minWidth: '180px' }}
                        >
                          <option value="all">সব রুম টাইপ</option>
                          {roomTypes.filter(type => type !== 'all').map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                          <svg className="w-4 h-4" style={{ color: '#8FB8A8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Available Rooms Grid - Scrollable */}
                  <div className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredAvailableRooms.map((room) => (
                      <div
                        key={room.id}
                        onClick={() => handleRoomSelect(room)}
                        className="p-6 border-2 border-gray-200 cursor-pointer transition-all duration-200 hover:border-[#5EBD94] hover:shadow-lg"
                        style={{ borderRadius: '6px' }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = '#5EBD94';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = '#e5e7eb';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <DoorOpen className="w-5 h-5" style={{ color: '#5EBD94' }} />
                              <span className="text-xl font-bold" style={{ color: '#134E31' }}>
                                রুম {room.roomNumber}
                              </span>
                            </div>
                            <p className="text-sm font-semibold text-gray-600">{room.roomType}</p>
                            <p className="text-xs text-gray-500 mt-1">ফ্লোর {room.floor}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-black" style={{ color: '#134E31' }}>
                              ৳{room.price}
                            </div>
                            <div className="text-xs text-gray-500">/রাত</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mb-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" style={{ color: '#8FB8A8' }} />
                            <span style={{ color: '#134E31' }}>{room.maxGuests} অতিথি</span>
                          </div>
                          <div
                            className="px-2 py-1 text-xs font-bold"
                            style={{
                              borderRadius: '6px',
                              backgroundColor: 'rgba(94, 189, 148, 0.1)',
                              color: '#5EBD94'
                            }}
                          >
                            <CheckCircle className="w-3 h-3 inline mr-1" />
                            উপলব্ধ
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {room.amenities.slice(0, 4).map((amenity, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2 py-1 bg-gray-100 font-medium"
                              style={{ borderRadius: '4px', color: '#134E31' }}
                            >
                              {amenity}
                            </span>
                          ))}
                          {room.amenities.length > 4 && (
                            <span className="text-xs px-2 py-1 bg-gray-100 font-medium" style={{ borderRadius: '4px', color: '#134E31' }}>
                              +{room.amenities.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-end">
                          <ArrowRight className="w-5 h-5" style={{ color: '#5EBD94' }} />
                        </div>
                      </div>
                    ))}
                    </div>

                    {filteredAvailableRooms.length === 0 && (
                      <div className="text-center py-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 mb-4" style={{ backgroundColor: 'rgba(143, 184, 168, 0.1)', borderRadius: '6px' }}>
                          <Search className="w-8 h-8" style={{ color: '#8FB8A8' }} />
                        </div>
                        <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
                          কোন রুম পাওয়া যায়নি
                        </h3>
                        <p className="text-gray-500 text-sm">
                          অনুগ্রহ করে আপনার অনুসন্ধান মানদণ্ড পরিবর্তন করুন
                        </p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="max-w-2xl mx-auto">
                  <form onSubmit={handleBookingSubmit} className="space-y-6">
                    {/* Room Info Card */}
                    <div className="p-6 border-2 border-gray-200" style={{ borderRadius: '6px', backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold mb-1" style={{ color: '#134E31' }}>
                            {selectedRoom?.roomType}
                          </h3>
                          <p className="text-sm text-gray-600">রুম {selectedRoom?.roomNumber} • ফ্লোর {selectedRoom?.floor}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-black" style={{ color: '#134E31' }}>
                            ৳{selectedRoom?.price}
                          </div>
                          <div className="text-xs text-gray-500">/রাত</div>
                        </div>
                      </div>
                    </div>

                    {/* Guest Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold" style={{ color: '#134E31' }}>অতিথির তথ্য</h3>
                      
                      <div>
                        <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                          অতিথির নাম *
                        </label>
                        <input
                          type="text"
                          required
                          value={bookingForm.guestName}
                          onChange={(e) => setBookingForm({ ...bookingForm, guestName: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                          style={{ borderRadius: '6px', color: '#134E31' }}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                            ইমেইল *
                          </label>
                          <input
                            type="email"
                            required
                            value={bookingForm.email}
                            onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                            style={{ borderRadius: '6px', color: '#134E31' }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                            ফোন নম্বর *
                          </label>
                          <input
                            type="tel"
                            required
                            value={bookingForm.phone}
                            onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                            style={{ borderRadius: '6px', color: '#134E31' }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Booking Dates */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold" style={{ color: '#134E31' }}>রিজার্ভেশন তারিখ</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                            <Calendar className="w-4 h-4 inline mr-2" />
                            চেক-ইন *
                          </label>
                          <input
                            type="date"
                            required
                            value={bookingForm.checkIn}
                            onChange={(e) => setBookingForm({ ...bookingForm, checkIn: e.target.value })}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                            style={{ borderRadius: '6px', color: '#134E31' }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                            <Calendar className="w-4 h-4 inline mr-2" />
                            চেক-আউট *
                          </label>
                          <input
                            type="date"
                            required
                            value={bookingForm.checkOut}
                            onChange={(e) => setBookingForm({ ...bookingForm, checkOut: e.target.value })}
                            min={bookingForm.checkIn || new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                            style={{ borderRadius: '6px', color: '#134E31' }}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                          <Users className="w-4 h-4 inline mr-2" />
                          অতিথির সংখ্যা *
                        </label>
                        <input
                          type="number"
                          min="1"
                          max={selectedRoom?.maxGuests}
                          required
                          value={bookingForm.guests}
                          onChange={(e) => setBookingForm({ ...bookingForm, guests: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                          style={{ borderRadius: '6px', color: '#134E31' }}
                        />
                        <p className="text-xs text-gray-500 mt-1">সর্বোচ্চ {selectedRoom?.maxGuests} অতিথি</p>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                        বিশেষ অনুরোধ (ঐচ্ছিক)
                      </label>
                      <textarea
                        value={bookingForm.specialRequests}
                        onChange={(e) => setBookingForm({ ...bookingForm, specialRequests: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                        style={{ borderRadius: '6px', color: '#134E31' }}
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={handleBackToRooms}
                        className="px-6 py-3 font-bold text-sm flex items-center gap-2 transition-all duration-300"
                        style={{
                          borderRadius: '6px',
                          border: '2px solid rgba(94, 189, 148, 0.5)',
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
                        <ArrowLeft className="w-4 h-4" />
                        রুম নির্বাচন
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 font-bold text-sm flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
                        style={{
                          borderRadius: '6px',
                          backgroundColor: '#13452D',
                          color: 'white',
                          boxShadow: '0 10px 25px -5px rgba(19, 69, 45, 0.3)'
                        }}
                      >
                        রিজার্ভেশন সম্পন্ন করুন
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reservations;
