import { useState } from 'react';
import {
  Calculator,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Download,
  Search,
  Filter,
  Plus,
  FileText,
  CreditCard,
  Receipt,
  Calendar,
  Building2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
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

const Accounting = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('month');

  // Mock financial data
  const financialSummary = {
    totalRevenue: 1850000,
    totalExpenses: 1080000,
    netProfit: 770000,
    pendingPayments: 125000,
    accountsReceivable: 85000,
    accountsPayable: 45000,
  };

  // Monthly financial data
  const monthlyFinancialData = [
    { month: 'জানুয়ারি', revenue: 125000, expenses: 85000, profit: 40000 },
    { month: 'ফেব্রুয়ারি', revenue: 135000, expenses: 90000, profit: 45000 },
    { month: 'মার্চ', revenue: 145000, expenses: 92000, profit: 53000 },
    { month: 'এপ্রিল', revenue: 140000, expenses: 88000, profit: 52000 },
    { month: 'মে', revenue: 155000, expenses: 95000, profit: 60000 },
    { month: 'জুন', revenue: 160000, expenses: 98000, profit: 62000 },
  ];

  // Expense categories
  const expenseCategories = [
    { name: 'বেতন', amount: 450000, percentage: 42, color: '#5EBD94' },
    { name: 'ইউটিলিটি', amount: 180000, percentage: 17, color: '#134E31' },
    { name: 'রক্ষণাবেক্ষণ', amount: 150000, percentage: 14, color: '#8FB8A8' },
    { name: 'সরবরাহ', amount: 120000, percentage: 11, color: '#13452D' },
    { name: 'বিপণন', amount: 90000, percentage: 8, color: '#2196F3' },
    { name: 'অন্যান্য', amount: 90000, percentage: 8, color: '#FFC107' },
  ];

  // Transaction list
  const transactions = [
    {
      id: 1,
      date: '2024-12-01',
      description: 'রুম ভাড়া - রুম ১০১',
      type: 'income',
      category: 'রুম ভাড়া',
      amount: 3000,
      status: 'completed',
      invoice: 'INV-2024-001',
    },
    {
      id: 2,
      date: '2024-12-01',
      description: 'রেস্তোরাঁ বিক্রয়',
      type: 'income',
      category: 'রেস্তোরাঁ',
      amount: 8500,
      status: 'completed',
      invoice: 'INV-2024-002',
    },
    {
      id: 3,
      date: '2024-12-02',
      description: 'কর্মচারী বেতন',
      type: 'expense',
      category: 'বেতন',
      amount: 125000,
      status: 'completed',
      invoice: 'PAY-2024-001',
    },
    {
      id: 4,
      date: '2024-12-02',
      description: 'বিদ্যুৎ বিল',
      type: 'expense',
      category: 'ইউটিলিটি',
      amount: 15000,
      status: 'pending',
      invoice: 'BILL-2024-001',
    },
    {
      id: 5,
      date: '2024-12-03',
      description: 'স্পা সেবা',
      type: 'income',
      category: 'স্পা',
      amount: 5000,
      status: 'completed',
      invoice: 'INV-2024-003',
    },
    {
      id: 6,
      date: '2024-12-03',
      description: 'রক্ষণাবেক্ষণ খরচ',
      type: 'expense',
      category: 'রক্ষণাবেক্ষণ',
      amount: 12000,
      status: 'completed',
      invoice: 'MAINT-2024-001',
    },
    {
      id: 7,
      date: '2024-12-04',
      description: 'রুম ভাড়া - রুম ২০৫',
      type: 'income',
      category: 'রুম ভাড়া',
      amount: 4500,
      status: 'pending',
      invoice: 'INV-2024-004',
    },
    {
      id: 8,
      date: '2024-12-04',
      description: 'সরবরাহ ক্রয়',
      type: 'expense',
      category: 'সরবরাহ',
      amount: 8500,
      status: 'completed',
      invoice: 'SUP-2024-001',
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.invoice.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalIncome = filteredTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = filteredTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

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
              হিসাবরক্ষণ
            </h1>
            <p className="text-gray-500 text-lg">
              আয়, ব্যয় এবং আর্থিক লেনদেন পরিচালনা করুন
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
            নতুন লেনদেন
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
            রিপোর্ট ডাউনলোড
          </button>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">মোট আয়</div>
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(94, 189, 148, 0.1)'
              }}
            >
              <TrendingUp className="w-6 h-6" style={{ color: '#5EBD94' }} />
            </div>
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#5EBD94' }}>
            ৳{financialSummary.totalRevenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <ArrowUpRight className="w-4 h-4" style={{ color: '#5EBD94' }} />
            <span className="text-gray-500">গত মাসের তুলনায় +১২%</span>
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">মোট ব্যয়</div>
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(244, 67, 54, 0.1)'
              }}
            >
              <TrendingDown className="w-6 h-6" style={{ color: '#F44336' }} />
            </div>
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#F44336' }}>
            ৳{financialSummary.totalExpenses.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <ArrowDownRight className="w-4 h-4" style={{ color: '#F44336' }} />
            <span className="text-gray-500">গত মাসের তুলনায় +৮%</span>
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">নিট লাভ</div>
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(94, 189, 148, 0.1)'
              }}
            >
              <DollarSign className="w-6 h-6" style={{ color: '#5EBD94' }} />
            </div>
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#134E31' }}>
            ৳{financialSummary.netProfit.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4" style={{ color: '#5EBD94' }} />
            <span className="text-gray-500">লাভের হার: ৪১.৬%</span>
          </div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">অপেক্ষমান পেমেন্ট</div>
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(255, 193, 7, 0.1)'
              }}
            >
              <CreditCard className="w-6 h-6" style={{ color: '#FFC107' }} />
            </div>
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#FFC107' }}>
            ৳{financialSummary.pendingPayments.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">১২টি অপেক্ষমান লেনদেন</div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">প্রাপ্য</div>
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(94, 189, 148, 0.1)'
              }}
            >
              <ArrowUpRight className="w-6 h-6" style={{ color: '#5EBD94' }} />
            </div>
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#5EBD94' }}>
            ৳{financialSummary.accountsReceivable.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">প্রাপ্য অ্যাকাউন্ট</div>
        </div>

        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">দেয়</div>
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                borderRadius: '6px',
                backgroundColor: 'rgba(244, 67, 54, 0.1)'
              }}
            >
              <ArrowDownRight className="w-6 h-6" style={{ color: '#F44336' }} />
            </div>
          </div>
          <div className="text-3xl font-black mb-2" style={{ color: '#F44336' }}>
            ৳{financialSummary.accountsPayable.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">দেয় অ্যাকাউন্ট</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue vs Expenses Chart */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <h3 className="text-xl font-bold mb-6" style={{ color: '#134E31' }}>
            আয় বনাম ব্যয়
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyFinancialData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" style={{ fontSize: '12px', fill: '#134E31' }} />
              <YAxis style={{ fontSize: '12px', fill: '#134E31' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#5EBD94"
                strokeWidth={2}
                name="আয়"
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#F44336"
                strokeWidth={2}
                name="ব্যয়"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Expense Categories Chart */}
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <h3 className="text-xl font-bold mb-6" style={{ color: '#134E31' }}>
            ব্যয়ের বিভাগ
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseCategories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="amount"
              >
                {expenseCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px'
                }}
                formatter={(value: number) => `৳${value.toLocaleString()}`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 shadow-lg border border-gray-100 mb-6" style={{ borderRadius: '6px' }}>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#8FB8A8' }} />
              <input
                type="text"
                placeholder="বিবরণ বা ইনভয়েস নম্বর দিয়ে খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              />
            </div>
          </div>
          <div className="md:w-48">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব অবস্থা</option>
              <option value="completed">সম্পন্ন</option>
              <option value="pending">অপেক্ষমান</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white shadow-lg border border-gray-100 overflow-hidden" style={{ borderRadius: '6px' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  তারিখ
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  বিবরণ
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  বিভাগ
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  প্রকার
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  পরিমাণ
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  অবস্থা
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  কার্যক্রম
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="hover:bg-gray-50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" style={{ color: '#8FB8A8' }} />
                      <span className="text-sm font-medium" style={{ color: '#134E31' }}>
                        {transaction.date}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold" style={{ color: '#134E31' }}>
                        {transaction.description}
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        {transaction.invoice}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium" style={{ color: '#134E31' }}>
                      {transaction.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold"
                      style={{
                        borderRadius: '6px',
                        backgroundColor: transaction.type === 'income' 
                          ? 'rgba(94, 189, 148, 0.1)' 
                          : 'rgba(244, 67, 54, 0.1)',
                        color: transaction.type === 'income' ? '#5EBD94' : '#F44336'
                      }}
                    >
                      {transaction.type === 'income' ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3" />
                      )}
                      {transaction.type === 'income' ? 'আয়' : 'ব্যয়'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span
                      className="text-sm font-bold"
                      style={{ color: transaction.type === 'income' ? '#5EBD94' : '#F44336' }}
                    >
                      {transaction.type === 'income' ? '+' : '-'}৳{transaction.amount.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className="inline-flex items-center px-3 py-1.5 text-xs font-bold"
                      style={{
                        borderRadius: '6px',
                        backgroundColor: transaction.status === 'completed'
                          ? 'rgba(94, 189, 148, 0.1)'
                          : 'rgba(255, 193, 7, 0.1)',
                        color: transaction.status === 'completed' ? '#5EBD94' : '#FFC107'
                      }}
                    >
                      {transaction.status === 'completed' ? 'সম্পন্ন' : 'অপেক্ষমান'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        className="p-2 transition-all duration-200 hover:bg-gray-100"
                        style={{ borderRadius: '6px', color: '#5EBD94' }}
                        title="ইনভয়েস দেখুন"
                      >
                        <Receipt className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 transition-all duration-200 hover:bg-gray-100"
                        style={{ borderRadius: '6px', color: '#134E31' }}
                        title="ডাউনলোড"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4" style={{ backgroundColor: 'rgba(143, 184, 168, 0.1)', borderRadius: '6px' }}>
              <Search className="w-8 h-8" style={{ color: '#8FB8A8' }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
              কোন লেনদেন পাওয়া যায়নি
            </h3>
            <p className="text-gray-500 text-sm">
              অনুগ্রহ করে আপনার অনুসন্ধান বা ফিল্টার মানদণ্ড পরিবর্তন করুন
            </p>
          </div>
        )}
      </div>

      {/* Summary Footer */}
      {filteredTransactions.length > 0 && (
        <div className="mt-6 bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm font-semibold text-gray-500 mb-2">মোট আয়</div>
              <div className="text-2xl font-black" style={{ color: '#5EBD94' }}>
                ৳{totalIncome.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-500 mb-2">মোট ব্যয়</div>
              <div className="text-2xl font-black" style={{ color: '#F44336' }}>
                ৳{totalExpenses.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-500 mb-2">নিট</div>
              <div className="text-2xl font-black" style={{ color: '#134E31' }}>
                ৳{(totalIncome - totalExpenses).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accounting;

