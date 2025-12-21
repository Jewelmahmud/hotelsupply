import { useState } from 'react';
import {
  Plus,
  Search,
  Package,
  AlertTriangle,
  Edit,
  Trash2,
  Eye,
  Download,
  TrendingDown,
  TrendingUp,
  CheckCircle,
  XCircle,
  ShoppingCart,
  Warehouse,
  Tag,
  DollarSign,
  BarChart3,
  AlertCircle
} from 'lucide-react';

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock data for inventory items
  const mockInventory = [
    {
      id: 1,
      itemCode: 'INV-001',
      name: 'টয়লেট পেপার',
      category: 'Room Supplies',
      currentStock: 45,
      minStock: 50,
      maxStock: 200,
      unit: 'রোল',
      unitPrice: 120,
      totalValue: 5400,
      supplier: 'সাপ্লাই কো',
      lastRestocked: '২০২৪-১১-২৫',
      location: 'স্টোর রুম ১',
      status: 'low',
    },
    {
      id: 2,
      itemCode: 'INV-002',
      name: 'শ্যাম্পু',
      category: 'Room Supplies',
      currentStock: 120,
      minStock: 50,
      maxStock: 300,
      unit: 'বোতল',
      unitPrice: 250,
      totalValue: 30000,
      supplier: 'বিউটি সাপ্লাই',
      lastRestocked: '২০২৪-১১-২৮',
      location: 'স্টোর রুম ১',
      status: 'adequate',
    },
    {
      id: 3,
      itemCode: 'INV-003',
      name: 'তুলা',
      category: 'Housekeeping',
      currentStock: 35,
      minStock: 40,
      maxStock: 150,
      unit: 'প্যাক',
      unitPrice: 180,
      totalValue: 6300,
      supplier: 'ক্লিনিং সাপ্লাই',
      lastRestocked: '২০২৪-১১-২০',
      location: 'স্টোর রুম ২',
      status: 'low',
    },
    {
      id: 4,
      itemCode: 'INV-004',
      name: 'চাল',
      category: 'Kitchen',
      currentStock: 200,
      minStock: 100,
      maxStock: 500,
      unit: 'কেজি',
      unitPrice: 80,
      totalValue: 16000,
      supplier: 'ফুড সাপ্লাই',
      lastRestocked: '২০২৪-১১-৩০',
      location: 'কিচেন স্টোর',
      status: 'adequate',
    },
    {
      id: 5,
      itemCode: 'INV-005',
      name: 'ডিটারজেন্ট',
      category: 'Housekeeping',
      currentStock: 85,
      minStock: 50,
      maxStock: 200,
      unit: 'লিটার',
      unitPrice: 350,
      totalValue: 29750,
      supplier: 'ক্লিনিং সাপ্লাই',
      lastRestocked: '২০২৪-১১-২৭',
      location: 'স্টোর রুম ২',
      status: 'adequate',
    },
    {
      id: 6,
      itemCode: 'INV-006',
      name: 'তেল',
      category: 'Kitchen',
      currentStock: 90,
      minStock: 80,
      maxStock: 250,
      unit: 'লিটার',
      unitPrice: 180,
      totalValue: 16200,
      supplier: 'ফুড সাপ্লাই',
      lastRestocked: '২০২৪-১১-২৯',
      location: 'কিচেন স্টোর',
      status: 'adequate',
    },
    {
      id: 7,
      itemCode: 'INV-007',
      name: 'টাওয়েল',
      category: 'Room Supplies',
      currentStock: 25,
      minStock: 30,
      maxStock: 100,
      unit: 'পিস',
      unitPrice: 450,
      totalValue: 11250,
      supplier: 'টেক্সটাইল সাপ্লাই',
      lastRestocked: '২০২৪-১১-১৫',
      location: 'স্টোর রুম ১',
      status: 'low',
    },
    {
      id: 8,
      itemCode: 'INV-008',
      name: 'কফি',
      category: 'Kitchen',
      currentStock: 150,
      minStock: 50,
      maxStock: 300,
      unit: 'কেজি',
      unitPrice: 1200,
      totalValue: 180000,
      supplier: 'ফুড সাপ্লাই',
      lastRestocked: '২০২৪-১১-৩০',
      location: 'কিচেন স্টোর',
      status: 'adequate',
    },
    {
      id: 9,
      itemCode: 'INV-009',
      name: 'সাবান',
      category: 'Room Supplies',
      currentStock: 180,
      minStock: 50,
      maxStock: 250,
      unit: 'পিস',
      unitPrice: 85,
      totalValue: 15300,
      supplier: 'বিউটি সাপ্লাই',
      lastRestocked: '২০২৪-১১-২৮',
      location: 'স্টোর রুম ১',
      status: 'adequate',
    },
    {
      id: 10,
      itemCode: 'INV-010',
      name: 'ফ্লোর ক্লিনার',
      category: 'Housekeeping',
      currentStock: 15,
      minStock: 20,
      maxStock: 100,
      unit: 'লিটার',
      unitPrice: 280,
      totalValue: 4200,
      supplier: 'ক্লিনিং সাপ্লাই',
      lastRestocked: '২০২৪-১১-১০',
      location: 'স্টোর রুম ২',
      status: 'low',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low':
        return { bg: 'rgba(244, 67, 54, 0.1)', text: '#F44336', icon: AlertTriangle, label: 'কম স্টক' };
      case 'adequate':
        return { bg: 'rgba(94, 189, 148, 0.1)', text: '#5EBD94', icon: CheckCircle, label: 'পর্যাপ্ত' };
      case 'overstock':
        return { bg: 'rgba(255, 193, 7, 0.1)', text: '#FFC107', icon: AlertCircle, label: 'অতিরিক্ত' };
      default:
        return { bg: 'rgba(143, 184, 168, 0.1)', text: '#8FB8A8', icon: AlertCircle, label: 'অজানা' };
    }
  };

  const getCategoryLabel = (category: string) => {
    const labels: { [key: string]: string } = {
      'Room Supplies': 'রুম সরঞ্জাম',
      'Housekeeping': 'হাউজকিপিং',
      'Kitchen': 'রান্নাঘর',
      'Maintenance': 'রক্ষণাবেক্ষণ',
      'Office': 'অফিস',
    };
    return labels[category] || category;
  };

  const filteredInventory = mockInventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const stats = {
    totalItems: mockInventory.length,
    lowStock: mockInventory.filter((i) => i.status === 'low').length,
    totalValue: mockInventory.reduce((sum, i) => sum + i.totalValue, 0),
    categories: Array.from(new Set(mockInventory.map((i) => i.category))).length,
    avgStock: Math.round(mockInventory.reduce((sum, i) => sum + i.currentStock, 0) / mockInventory.length),
  };

  const categories = Array.from(new Set(mockInventory.map((i) => i.category)));

  // Calculate stock percentage
  const getStockPercentage = (item: typeof mockInventory[0]) => {
    return Math.round((item.currentStock / item.maxStock) * 100);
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
              ইনভেন্টরি ব্যবস্থাপনা
            </h1>
            <p className="text-gray-500 text-lg">
              সব ইনভেন্টরি আইটেম দেখুন, স্টক ট্র্যাক করুন এবং সরবরাহকারীদের পরিচালনা করুন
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
            নতুন আইটেম যোগ করুন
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
            <ShoppingCart className="w-4 h-4" />
            ক্রয় আদেশ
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
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট আইটেম</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.totalItems}</div>
          <div className="text-xs font-medium text-gray-500">আইটেম</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">কম স্টক</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#F44336' }}>{stats.lowStock}</div>
          <div className="text-xs font-medium text-gray-500">সতর্কতা</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">মোট মূল্য</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>৳{(stats.totalValue / 1000).toFixed(0)}K</div>
          <div className="text-xs font-medium text-gray-500">মূল্য</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">বিভাগ</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.categories}</div>
          <div className="text-xs font-medium text-gray-500">বিভাগ</div>
        </div>
        <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">গড় স্টক</div>
          <div className="text-4xl font-black mb-2" style={{ color: '#134E31' }}>{stats.avgStock}</div>
          <div className="text-xs font-medium text-gray-500">ইউনিট</div>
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
                placeholder="আইটেমের নাম, কোড, সরবরাহকারী বা অবস্থান দিয়ে খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="md:w-48">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
              style={{ borderRadius: '6px', color: '#134E31' }}
            >
              <option value="all">সব বিভাগ</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{getCategoryLabel(cat)}</option>
              ))}
            </select>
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
              <option value="low">কম স্টক</option>
              <option value="adequate">পর্যাপ্ত</option>
              <option value="overstock">অতিরিক্ত</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white shadow-lg border border-gray-100 overflow-hidden" style={{ borderRadius: '6px' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  আইটেম
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  বিভাগ
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  স্টক
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  ইউনিট মূল্য
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  মোট মূল্য
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style={{ color: '#134E31' }}>
                  সরবরাহকারী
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
              {filteredInventory.map((item) => {
                const statusStyle = getStatusColor(item.status);
                const StatusIcon = statusStyle.icon;
                const stockPercentage = getStockPercentage(item);

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold" style={{ color: '#134E31' }}>
                          {item.name}
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          {item.itemCode}
                        </span>
                        <span className="text-xs text-gray-500">
                          {item.location}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4" style={{ color: '#5EBD94' }} />
                        <span className="text-sm font-semibold" style={{ color: '#134E31' }}>
                          {getCategoryLabel(item.category)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-gray-200" style={{ height: '8px', borderRadius: '6px', maxWidth: '120px' }}>
                            <div
                              style={{
                                height: '100%',
                                width: `${stockPercentage}%`,
                                backgroundColor: statusStyle.text,
                                borderRadius: '6px',
                                transition: 'width 0.3s'
                              }}
                            ></div>
                          </div>
                          <span className="text-sm font-bold" style={{ color: '#134E31', minWidth: '60px' }}>
                            {item.currentStock} / {item.maxStock}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          সর্বনিম্ন: {item.minStock} {item.unit}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold" style={{ color: '#134E31' }}>
                        ৳{item.unitPrice.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        / {item.unit}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold" style={{ color: '#134E31' }}>
                        ৳{item.totalValue.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold" style={{ color: '#134E31' }}>
                        {item.supplier}
                      </div>
                      <div className="text-xs text-gray-500">
                        শেষ সরবরাহ: {item.lastRestocked}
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
                        {statusStyle.label}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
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
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredInventory.length === 0 && (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4" style={{ backgroundColor: 'rgba(143, 184, 168, 0.1)', borderRadius: '6px' }}>
              <Search className="w-8 h-8" style={{ color: '#8FB8A8' }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
              কোন আইটেম পাওয়া যায়নি
            </h3>
            <p className="text-gray-500 text-sm">
              অনুগ্রহ করে আপনার অনুসন্ধান বা ফিল্টার মানদণ্ড পরিবর্তন করুন
            </p>
          </div>
        )}
      </div>

      {/* Low Stock Alert */}
      {stats.lowStock > 0 && (
        <div className="mt-6 bg-white p-6 shadow-lg border-2 border-red-200" style={{ borderRadius: '6px', backgroundColor: 'rgba(244, 67, 54, 0.05)' }}>
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6" style={{ color: '#F44336' }} />
            <h3 className="text-lg font-bold" style={{ color: '#F44336' }}>
              কম স্টক সতর্কতা
            </h3>
          </div>
          <p className="text-sm text-gray-700 mb-4">
            {stats.lowStock}টি আইটেমের স্টক কম স্তরে রয়েছে। অনুগ্রহ করে দ্রুত পুনরায় সরবরাহ করুন।
          </p>
          <button
            className="px-4 py-2 font-bold text-sm transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
            style={{
              borderRadius: '6px',
              backgroundColor: '#F44336',
              color: 'white',
              boxShadow: '0 4px 15px rgba(244, 67, 54, 0.3)'
            }}
          >
            <ShoppingCart className="w-4 h-4" />
            এখনই ক্রয় করুন
          </button>
        </div>
      )}
    </div>
  );
};

export default Inventory;
