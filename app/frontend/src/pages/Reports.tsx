import { useState } from 'react';
import {
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Building2,
  BarChart3,
  PieChart as PieChartIcon,
  Filter,
  FileText
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const Reports = () => {
  const [timePeriod, setTimePeriod] = useState('month');
  const [reportType, setReportType] = useState('revenue');

  // Revenue data by month
  const monthlyRevenueData = [
    { month: 'জানুয়ারি', revenue: 125000, expenses: 85000, profit: 40000 },
    { month: 'ফেব্রুয়ারি', revenue: 135000, expenses: 90000, profit: 45000 },
    { month: 'মার্চ', revenue: 145000, expenses: 92000, profit: 53000 },
    { month: 'এপ্রিল', revenue: 140000, expenses: 88000, profit: 52000 },
    { month: 'মে', revenue: 155000, expenses: 95000, profit: 60000 },
    { month: 'জুন', revenue: 160000, expenses: 98000, profit: 62000 },
    { month: 'জুলাই', revenue: 170000, expenses: 100000, profit: 70000 },
    { month: 'আগস্ট', revenue: 165000, expenses: 97000, profit: 68000 },
    { month: 'সেপ্টেম্বর', revenue: 150000, expenses: 93000, profit: 57000 },
    { month: 'অক্টোবর', revenue: 175000, expenses: 102000, profit: 73000 },
    { month: 'নভেম্বর', revenue: 180000, expenses: 105000, profit: 75000 },
    { month: 'ডিসেম্বর', revenue: 185000, expenses: 108000, profit: 77000 },
  ];

  // Occupancy data by month
  const monthlyOccupancyData = [
    { month: 'জানুয়ারি', occupancy: 65, bookings: 120 },
    { month: 'ফেব্রুয়ারি', occupancy: 68, bookings: 125 },
    { month: 'মার্চ', occupancy: 72, bookings: 135 },
    { month: 'এপ্রিল', occupancy: 70, bookings: 130 },
    { month: 'মে', occupancy: 75, bookings: 145 },
    { month: 'জুন', occupancy: 78, bookings: 150 },
    { month: 'জুলাই', occupancy: 82, bookings: 160 },
    { month: 'আগস্ট', occupancy: 80, bookings: 155 },
    { month: 'সেপ্টেম্বর', occupancy: 73, bookings: 140 },
    { month: 'অক্টোবর', occupancy: 85, bookings: 165 },
    { month: 'নভেম্বর', occupancy: 88, bookings: 170 },
    { month: 'ডিসেম্বর', occupancy: 90, bookings: 175 },
  ];

  // Revenue by department
  const departmentRevenueData = [
    { name: 'রুম ভাড়া', value: 1200000, color: '#5EBD94' },
    { name: 'রেস্তোরাঁ', value: 450000, color: '#134E31' },
    { name: 'স্পা', value: 180000, color: '#8FB8A8' },
    { name: 'অন্যান্য', value: 120000, color: '#13452D' },
  ];

  // Guest statistics
  const guestStatsData = [
    { category: 'নতুন অতিথি', count: 450, percentage: 65 },
    { category: 'ফিরে আসা অতিথি', count: 240, percentage: 35 },
  ];

  // Room type performance
  const roomTypeData = [
    { type: 'স্ট্যান্ডার্ড', bookings: 320, revenue: 480000, occupancy: 75 },
    { type: 'ডিলাক্স', bookings: 280, revenue: 560000, occupancy: 82 },
    { type: 'স্যুট', bookings: 150, revenue: 450000, occupancy: 88 },
    { type: 'পেন্টহাউস', bookings: 50, revenue: 400000, occupancy: 95 },
  ];

  // Weekly comparison
  const weeklyComparisonData = [
    { week: 'সপ্তাহ ১', current: 45000, previous: 42000 },
    { week: 'সপ্তাহ ২', current: 48000, previous: 45000 },
    { week: 'সপ্তাহ ৩', current: 52000, previous: 48000 },
    { week: 'সপ্তাহ ৪', current: 55000, previous: 50000 },
  ];

  const COLORS = ['#5EBD94', '#134E31', '#8FB8A8', '#13452D', '#2196F3', '#FFC107'];

  const totalRevenue = monthlyRevenueData.reduce((sum, item) => sum + item.revenue, 0);
  const totalExpenses = monthlyRevenueData.reduce((sum, item) => sum + item.expenses, 0);
  const totalProfit = totalRevenue - totalExpenses;
  const revenueGrowth = ((monthlyRevenueData[11].revenue - monthlyRevenueData[0].revenue) / monthlyRevenueData[0].revenue * 100).toFixed(1);
  const avgOccupancy = (monthlyOccupancyData.reduce((sum, item) => sum + item.occupancy, 0) / monthlyOccupancyData.length).toFixed(1);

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
              রিপোর্ট ও বিশ্লেষণ
            </h1>
            <p className="text-gray-500 text-lg">
              আপনার হোটেলের পারফরমেন্স বিশ্লেষণ করুন এবং রিপোর্ট তৈরি করুন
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
            <Download className="w-5 h-5" />
            রিপোর্ট ডাউনলোড করুন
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
            <FileText className="w-4 h-4" />
            কাস্টম রিপোর্ট
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">মোট আয়</div>
            <DollarSign className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#134E31' }}>
            ৳{(totalRevenue / 1000).toFixed(0)}K
          </div>
          <div className="flex items-center gap-1 text-xs font-bold" style={{ color: '#5EBD94' }}>
            <TrendingUp className="w-3 h-3" />
            {revenueGrowth}% বৃদ্ধি
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">মোট লাভ</div>
            <TrendingUp className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#134E31' }}>
            ৳{(totalProfit / 1000).toFixed(0)}K
          </div>
          <div className="text-xs font-medium text-gray-500">
            {((totalProfit / totalRevenue) * 100).toFixed(1)}% মার্জিন
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">গড় বুকিং</div>
            <Building2 className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#134E31' }}>
            {avgOccupancy}%
          </div>
          <div className="flex items-center gap-1 text-xs font-bold" style={{ color: '#5EBD94' }}>
            <TrendingUp className="w-3 h-3" />
            +৫% গত মাস থেকে
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">মোট অতিথি</div>
            <Users className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#134E31' }}>
            {guestStatsData.reduce((sum, item) => sum + item.count, 0)}
          </div>
          <div className="text-xs font-medium text-gray-500">
            এই মাস
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 shadow-lg border border-gray-100 mb-6" style={{ borderRadius: '6px' }}>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5" style={{ color: '#5EBD94' }} />
            <span className="text-sm font-semibold" style={{ color: '#134E31' }}>ফিল্টার:</span>
          </div>
          <div className="flex gap-3">
            <select
              value={timePeriod}
              onChange={(e) => setTimePeriod(e.target.value)}
              className="px-4 py-2 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="week">সপ্তাহ</option>
              <option value="month">মাস</option>
              <option value="quarter">ত্রৈমাসিক</option>
              <option value="year">বছর</option>
            </select>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-4 py-2 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="revenue">আয়</option>
              <option value="occupancy">বুকিং</option>
              <option value="guests">অতিথি</option>
              <option value="rooms">রুম</option>
            </select>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>মাসিক আয় বিশ্লেষণ</h3>
            <BarChart3 className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div style={{ height: '350px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '2px solid #5EBD94',
                    borderRadius: '6px',
                    color: '#134E31',
                    fontWeight: 'bold'
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#5EBD94" name="আয়" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expenses" fill="#8FB8A8" name="খরচ" radius={[6, 6, 0, 0]} />
                <Bar dataKey="profit" fill="#134E31" name="লাভ" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Occupancy Chart */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>মাসিক বুকিং হার</h3>
            <BarChart3 className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div style={{ height: '350px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyOccupancyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '2px solid #5EBD94',
                    borderRadius: '6px',
                    color: '#134E31',
                    fontWeight: 'bold'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="occupancy" 
                  stroke="#5EBD94" 
                  strokeWidth={3}
                  name="বুকিং (%)"
                  dot={{ fill: '#5EBD94', r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#134E31" 
                  strokeWidth={3}
                  name="বুকিং"
                  dot={{ fill: '#134E31', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Department */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>বিভাগ অনুযায়ী আয়</h3>
            <PieChartIcon className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div style={{ height: '350px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentRevenueData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentRevenueData.map((entry, index) => (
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
        </div>

        {/* Room Type Performance */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold" style={{ color: '#134E31' }}>রুম টাইপ পারফরমেন্স</h3>
            <Building2 className="w-5 h-5" style={{ color: '#5EBD94' }} />
          </div>
          <div style={{ height: '350px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roomTypeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  dataKey="type" 
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                />
                <YAxis 
                  yAxisId="left"
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '2px solid #5EBD94',
                    borderRadius: '6px',
                    color: '#134E31',
                    fontWeight: 'bold'
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="bookings" fill="#5EBD94" name="বুকিং" radius={[6, 6, 0, 0]} />
                <Bar yAxisId="right" dataKey="occupancy" fill="#134E31" name="বুকিং (%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Guest Statistics */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <h3 className="text-xl font-bold mb-6" style={{ color: '#134E31' }}>অতিথি পরিসংখ্যান</h3>
          <div style={{ height: '250px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={guestStatsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {guestStatsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
          <div className="mt-4 space-y-2">
            {guestStatsData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-2" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4" style={{ backgroundColor: COLORS[index % COLORS.length], borderRadius: '4px' }}></div>
                  <span className="text-sm font-semibold" style={{ color: '#134E31' }}>{item.category}</span>
                </div>
                <span className="text-sm font-bold" style={{ color: '#134E31' }}>{item.count} ({item.percentage}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Comparison */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <h3 className="text-xl font-bold mb-6" style={{ color: '#134E31' }}>সাপ্তাহিক তুলনা</h3>
          <div style={{ height: '250px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  dataKey="week" 
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                />
                <YAxis 
                  tick={{ fill: '#134E31', fontSize: 11, fontWeight: 'bold' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '2px solid #5EBD94',
                    borderRadius: '6px',
                    color: '#134E31',
                    fontWeight: 'bold'
                  }}
                />
                <Legend />
                <Bar dataKey="current" fill="#5EBD94" name="বর্তমান" radius={[6, 6, 0, 0]} />
                <Bar dataKey="previous" fill="#8FB8A8" name="পূর্ববর্তী" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
