import { useQuery } from '@tanstack/react-query';
import api from '../services/authService';
import { 
  Plus, 
  Upload, 
  TrendingUp, 
  Building2, 
  Check, 
  Clock, 
  Pause, 
  Square,
  Calendar
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Dashboard = () => {
  const { data: hotels } = useQuery({
    queryKey: ['hotels'],
    queryFn: async () => {
      const response = await api.get('/hotels');
      return response.data;
    },
  });

  const { data: reservations } = useQuery({
    queryKey: ['reservations'],
    queryFn: async () => {
      const response = await api.get('/check-in-out/reservations');
      return response.data;
    },
  });

  const totalRooms = 120;
  const checkedOut = 45;
  const occupied = 65;
  const pending = 10;

  const upcomingCheckIns = [
    { guest: 'John Doe', time: '02:00 pm - 04:00 pm', type: 'Check-in' },
    { guest: 'Jane Smith', time: '03:00 pm - 05:00 pm', type: 'Check-in' },
  ];

  const recentReservations = [
    { id: 1, guest: 'John Doe', room: '101', date: 'Nov 26, 2024', status: 'confirmed', color: '#5EBD94' },
    { id: 2, guest: 'Jane Smith', room: '205', date: 'Nov 28, 2024', status: 'confirmed', color: '#5EBD94' },
    { id: 3, guest: 'Bob Johnson', room: '312', date: 'Nov 30, 2024', status: 'pending', color: '#8FB8A8' },
    { id: 4, guest: 'Alice Brown', room: '408', date: 'Dec 5, 2024', status: 'confirmed', color: '#5EBD94' },
    { id: 5, guest: 'Charlie Wilson', room: '502', date: 'Dec 6, 2024', status: 'confirmed', color: '#5EBD94' },
  ];

  const staffMembers = [
    { name: 'Alexandra Deff', task: 'Cleaning Room 101', status: 'Completed', statusColor: '#5EBD94' },
    { name: 'Edwin Adenike', task: 'Room Inspection', status: 'In Progress', statusColor: '#5EBD94' },
    { name: 'Isaac Oluwatemilorun', task: 'Inventory Check', status: 'Pending', statusColor: '#8FB8A8' },
    { name: 'David Oshodi', task: 'Guest Service', status: 'In Progress', statusColor: '#5EBD94' },
  ];

  const roomStatusData = {
    available: 50,
    occupied: 65,
    maintenance: 5,
  };


  const weeklyData = [
    { day: 'র', value: 45 },
    { day: 'সো', value: 65 },
    { day: 'ম', value: 74 },
    { day: 'বু', value: 68 },
    { day: 'বৃ', value: 72 },
    { day: 'শু', value: 55 },
    { day: 'শ', value: 48 },
  ];

  const roomStatusChartData = [
    { name: 'বুকড', value: roomStatusData.occupied, color: '#5EBD94' },
    { name: 'খালি', value: roomStatusData.available, color: '#8FB8A8' },
    { name: 'রক্ষণাবেক্ষণ', value: roomStatusData.maintenance, color: '#13452D' },
  ];

  return (
    <div className="p-8 max-w-[2200px] mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{
              background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              ড্যাশবোর্ড
            </h1>
            <p className="text-gray-500 text-lg">
              আপনার হোটেলের কার্যক্রম পরিচালনা করুন, বুকিং ট্র্যাক করুন এবং অতিথি সেবা অপ্টিমাইজ করুন।
            </p>
          </div>
        </div>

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
            রিজার্ভেশন যোগ করুন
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
            <Upload className="w-4 h-4" />
            ডেটা ইম্পোর্ট করুন
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div 
          className="p-6 transition-all duration-300 hover:-translate-y-2 overflow-hidden relative"
          style={{
            borderRadius: '6px', 
            backgroundColor: '#13452D',
            color: 'white',
            boxShadow: '0 20px 25px -5px rgba(19, 69, 45, 0.2)'
          }}
        >
          <div className="text-sm font-semibold mb-2 uppercase tracking-wide">মোট রুম</div>
          <div className="text-5xl font-black mb-2">{totalRooms}</div>
          <div className="text-xs font-bold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            ৫% গত মাস থেকে বৃদ্ধি
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">চেক আউট</div>
          <div className="text-5xl font-black mb-2" style={{ color: '#134E31' }}>{checkedOut}</div>
          <div className="text-xs font-bold flex items-center gap-1" style={{ color: '#5EBD94' }}>
            <TrendingUp className="w-3 h-3" />
            ৬% গত মাস থেকে বৃদ্ধি
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বুকড</div>
          <div className="text-5xl font-black mb-2" style={{ color: '#134E31' }}>{occupied}</div>
          <div className="text-xs font-bold flex items-center gap-1" style={{ color: '#5EBD94' }}>
            <TrendingUp className="w-3 h-3" />
            ২% গত মাস থেকে বৃদ্ধি
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বিচারাধীন রিজার্ভেশন</div>
          <div className="text-5xl font-black mb-2" style={{ color: '#134E31' }}>{pending}</div>
          <div className="text-xs font-medium text-gray-500">পর্যালোচনাধীন</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 shadow-lg border border-gray-100 col-span-1 lg:col-span-2" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>বুকিং বিশ্লেষণ</h3>
            <div className="flex gap-2">
              <button className="text-xs px-3 py-1 font-semibold" style={{ backgroundColor: '#13452D', color: 'white', borderRadius: '6px' }}>সপ্তাহ</button>
              <button className="text-xs px-3 py-1 text-gray-500 hover:bg-gray-50 font-semibold" style={{ borderRadius: '6px' }}>মাস</button>
            </div>
          </div>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis 
                  dataKey="day" 
                  tick={{ fill: '#134E31', fontSize: 12, fontWeight: 'bold' }}
                  axisLine={{ stroke: '#8FB8A8' }}
                />
                <YAxis 
                  tick={{ fill: '#134E31', fontSize: 12, fontWeight: 'bold' }}
                  axisLine={{ stroke: '#8FB8A8' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '2px solid #5EBD94',
                    borderRadius: '6px',
                    color: '#134E31',
                    fontWeight: 'bold'
                  }}
                  labelStyle={{ color: '#134E31', fontWeight: 'bold' }}
                />
                <Bar 
                  dataKey="value" 
                  fill="#5EBD94"
                  radius={[6, 6, 0, 0]}
                  style={{ cursor: 'pointer' }}
                >
                  {weeklyData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.value === 74 ? '#5EBD94' : '#5EBD94'}
                      style={{ 
                        filter: entry.value === 74 ? 'drop-shadow(0 10px 25px rgba(94, 189, 148, 0.3))' : 'none'
                      }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>আসন্ন চেক-ইন</h3>
            <span className="text-xs px-3 py-1 font-bold flex items-center gap-1" style={{ backgroundColor: '#13452D', color: 'white', borderRadius: '6px' }}>
              <Calendar className="w-3 h-3" />
              আজ {upcomingCheckIns.length}টি
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="p-4 border" style={{ borderRadius: '6px', 
              background: 'linear-gradient(to right, rgba(94, 189, 148, 0.1), rgba(94, 189, 148, 0.1))',
              borderColor: 'rgba(94, 189, 148, 0.2)'
            }}>
              <div className="font-bold mb-1 flex items-center gap-2" style={{ color: '#134E31' }}>
                <Check className="w-4 h-4" style={{ color: '#5EBD94' }} />
                চেক-ইন: {upcomingCheckIns[0].guest}
              </div>
              <div className="text-sm text-gray-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                সময়: {upcomingCheckIns[0].time}
              </div>
            </div>
            <button 
              className="w-full border-none px-4 py-3 font-bold text-sm cursor-pointer transition-all duration-300 hover:-translate-y-1"
              style={{
                borderRadius: '6px', 
                backgroundColor: '#13452D',
                color: 'white',
                boxShadow: '0 4px 15px rgba(19, 69, 45, 0.3)'
              }}
            >
              চেক-ইন শুরু করুন
            </button>
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>সাম্প্রতিক রিজার্ভেশন</h3>
            <button 
              className="text-sm px-3 py-1.5 font-bold transition-colors flex items-center gap-1"
              style={{
                borderRadius: '6px', 
                backgroundColor: '#13452D', 
                color: 'white' 
              }}
            >
              <Plus className="w-3 h-3" />
              নতুন
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {recentReservations.map((reservation) => (
              <div
                key={reservation.id}
                className="flex items-center gap-4 p-4 transition-all duration-200 hover:bg-gray-50 hover:shadow-md group cursor-pointer"
                style={{ borderRadius: '6px' }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: reservation.color
                  }}
                >
                  <Building2 className="w-6 h-6" style={{ color: '#134E31' }} />
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 group-hover:transition-colors" style={{ color: '#134E31' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#5EBD94'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#134E31'; }}
                  >
                    {reservation.guest} - Room {reservation.room}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    নির্ধারিত তারিখ: {reservation.date}
                  </div>
                </div>
                <div 
                  className="px-3 py-1 text-xs font-bold"
                style={{
                  borderRadius: '6px',
                  ...(reservation.status === 'confirmed'
                    ? { backgroundColor: 'rgba(94, 189, 148, 0.1)', color: '#5EBD94' }
                    : { backgroundColor: 'rgba(143, 184, 168, 0.1)', color: '#8FB8A8' })
                }}
                >
                  {reservation.status === 'confirmed' ? 'নিশ্চিত' : 'বিচারাধীন'}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>কর্মচারী কার্যক্রম</h3>
            <button 
              className="text-sm px-3 py-1.5 font-bold transition-colors flex items-center gap-1"
              style={{
                borderRadius: '6px', 
                backgroundColor: '#13452D', 
                color: 'white' 
              }}
            >
              <Plus className="w-3 h-3" />
              সদস্য যোগ করুন
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {staffMembers.map((member, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 transition-all duration-200 hover:bg-gray-50 hover:shadow-md group"
                style={{ borderRadius: '6px' }}
              >
                <div 
                  className="w-12 h-12 flex items-center justify-center text-base font-bold shadow-md group-hover:scale-110 transition-transform duration-200"
                  style={{
                    borderRadius: '6px', 
                    backgroundColor: '#13452D',
                    color: 'white'
                  }}
                >
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1" style={{ color: '#134E31' }}>{member.name}</div>
                  <div className="text-sm text-gray-500 mb-1.5">{member.task}</div>
                  <div className="text-xs font-bold px-2 py-1 inline-block" style={{ 
                    borderRadius: '6px',
                    backgroundColor: `${member.statusColor}20`,
                    color: member.statusColor 
                  }}>
                    {member.status === 'Completed' ? 'সম্পন্ন' : member.status === 'In Progress' ? 'চলমান' : 'বিচারাধীন'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>রুম অবস্থা সারসংক্ষেপ</h3>
          </div>
          <div className="flex flex-col items-center gap-6">
            <div style={{ width: '100%', height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={roomStatusChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {roomStatusChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '2px solid #5EBD94',
                      borderRadius: '6px',
                      color: '#134E31',
                      fontWeight: 'bold'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-3 w-full">
              <div className="flex items-center justify-between p-3" style={{ borderRadius: '6px', backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full shadow-md" style={{ backgroundColor: '#5EBD94' }}></span>
                  <span className="text-sm font-semibold" style={{ color: '#134E31' }}>বুকড</span>
                </div>
                <span className="text-sm font-bold" style={{ color: '#134E31' }}>{roomStatusData.occupied}</span>
              </div>
              <div className="flex items-center justify-between p-3" style={{ borderRadius: '6px', backgroundColor: 'rgba(143, 184, 168, 0.05)' }}>
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full shadow-md" style={{ backgroundColor: '#8FB8A8' }}></span>
                  <span className="text-sm font-semibold" style={{ color: '#134E31' }}>খালি</span>
                </div>
                <span className="text-sm font-bold" style={{ color: '#134E31' }}>{roomStatusData.available}</span>
              </div>
              <div className="flex items-center justify-between p-3" style={{ borderRadius: '6px', backgroundColor: 'rgba(19, 69, 45, 0.05)' }}>
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full shadow-md" style={{ backgroundColor: '#13452D' }}></span>
                  <span className="text-sm font-semibold" style={{ color: '#134E31' }}>রক্ষণাবেক্ষণ</span>
                </div>
                <span className="text-sm font-bold" style={{ color: '#134E31' }}>{roomStatusData.maintenance}</span>
              </div>
            </div>
          </div>
        </div>

        <div 
          className="relative text-white p-6 shadow-xl overflow-hidden"
          style={{
            borderRadius: '6px', background: 'linear-gradient(135deg, #134E31 0%, #13452D 100%)' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24 blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">সময় ট্র্যাকার</h3>
              <span className="text-xs px-3 py-1 bg-white/20 text-white font-bold" style={{ borderRadius: '6px' }}>সক্রিয়</span>
            </div>
            <div className="flex flex-col items-center gap-6">
              <div className="text-6xl font-black font-mono text-white drop-shadow-lg">01:24:08</div>
              <div className="flex gap-4">
                <button className="w-14 h-14 border-2 border-white/30 bg-white/20 text-white cursor-pointer flex items-center justify-center transition-all duration-300 hover:bg-white/30 hover:scale-110 hover:shadow-lg" style={{ borderRadius: '6px' }}>
                  <Pause className="w-6 h-6" />
                </button>
                <button className="w-14 h-14 rounded-full border-2 border-white/20 bg-white/10 text-white cursor-pointer flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:shadow-lg">
                  <Square className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
