import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'


import { useState } from 'react'
import {
  Search,
  Plus,
  Filter,
  Download,
  Upload,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Home,
  Users,
  DollarSign,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  Building,
  Bed,
  Bath,
  Maximize,
  Calendar,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/(admin)/apartments/')({
  component: ApartmentsPage,
})

// Mock data
const mockApartments = [
  {
    id: 'A-101',
    unitNumber: 'A-101',
    building: 'Tòa A',
    floor: 1,
    area: 72.5,
    bedrooms: 2,
    bathrooms: 2,
    status: 'OCCUPIED',
    resident: {
      name: 'Nguyễn Văn An',
      phone: '0901234567',
      email: 'nguyenvanan@email.com',
      moveInDate: '2024-01-15',
    },
    monthlyFee: 5500000,
    lastPayment: '2024-12-28',
    paymentStatus: 'PAID',
    contractEndDate: '2025-12-31',
    notes: 'Đã thanh toán đủ',
  },
  {
    id: 'A-102',
    unitNumber: 'A-102',
    building: 'Tòa A',
    floor: 1,
    area: 68.3,
    bedrooms: 2,
    bathrooms: 1,
    status: 'EMPTY',
    resident: null,
    monthlyFee: 5200000,
    lastPayment: null,
    paymentStatus: 'N/A',
    contractEndDate: null,
    notes: 'Sẵn sàng cho thuê',
  },
  {
    id: 'B-1203',
    unitNumber: 'B-1203',
    building: 'Tòa B',
    floor: 12,
    area: 85.7,
    bedrooms: 3,
    bathrooms: 2,
    status: 'MAINTENANCE',
    resident: null,
    monthlyFee: 6800000,
    lastPayment: null,
    paymentStatus: 'N/A',
    contractEndDate: null,
    notes: 'Đang sửa chữa hệ thống điện',
  },
  {
    id: 'A-305',
    unitNumber: 'A-305',
    building: 'Tòa A',
    floor: 3,
    area: 72.5,
    bedrooms: 2,
    bathrooms: 2,
    status: 'OCCUPIED',
    resident: {
      name: 'Trần Thị Bình',
      phone: '0912345678',
      email: 'tranthibinh@email.com',
      moveInDate: '2023-06-20',
    },
    monthlyFee: 5500000,
    lastPayment: '2024-12-15',
    paymentStatus: 'OVERDUE',
    contractEndDate: '2025-06-30',
    notes: 'Nợ phí tháng 12',
  },
  {
    id: 'B-0801',
    unitNumber: 'B-0801',
    building: 'Tòa B',
    floor: 8,
    area: 95.2,
    bedrooms: 3,
    bathrooms: 2,
    status: 'OCCUPIED',
    resident: {
      name: 'Lê Minh Cường',
      phone: '0923456789',
      email: 'leminhcuong@email.com',
      moveInDate: '2022-03-10',
    },
    monthlyFee: 7200000,
    lastPayment: '2024-12-30',
    paymentStatus: 'PAID',
    contractEndDate: '2025-03-10',
    notes: 'Cư dân VIP',
  },
]

const statusConfig = {
  OCCUPIED: {
    label: 'Đang ở',
    color:
      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    icon: CheckCircle,
  },
  EMPTY: {
    label: 'Trống',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
    icon: Home,
  },
  MAINTENANCE: {
    label: 'Bảo trì',
    color:
      'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    icon: AlertCircle,
  },
  RESERVED: {
    label: 'Đã đặt',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    icon: Clock,
  },
}

const paymentStatusConfig = {
  PAID: {
    label: 'Đã thanh toán',
    color:
      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  },
  OVERDUE: {
    label: 'Quá hạn',
    color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  },
  'N/A': {
    label: 'N/A',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  },
}

function ApartmentsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL')
  const [selectedBuilding, setSelectedBuilding] = useState<string>('ALL')
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')

  const filteredApartments = mockApartments.filter((apt) => {
    const matchesSearch =
      apt.unitNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.resident?.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      selectedStatus === 'ALL' || apt.status === selectedStatus
    const matchesBuilding =
      selectedBuilding === 'ALL' || apt.building === selectedBuilding
    return matchesSearch && matchesStatus && matchesBuilding
  })

  const stats = {
    total: mockApartments.length,
    occupied: mockApartments.filter((a) => a.status === 'OCCUPIED').length,
    empty: mockApartments.filter((a) => a.status === 'EMPTY').length,
    maintenance: mockApartments.filter((a) => a.status === 'MAINTENANCE')
      .length,
    overdue: mockApartments.filter((a) => a.paymentStatus === 'OVERDUE').length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Quản Lý Căn Hộ
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Quản lý thông tin và trạng thái các căn hộ trong chung cư
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
            <Upload size={18} />
            Import
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
            <Download size={18} />
            Export
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 flex items-center gap-2">
            <Plus size={18} />
            Thêm Căn Hộ
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Tổng Căn Hộ
            </span>
            <Building className="text-blue-600 dark:text-blue-400" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.total}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Đang Ở
            </span>
            <CheckCircle
              className="text-green-600 dark:text-green-400"
              size={20}
            />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.occupied}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Trống
            </span>
            <Home className="text-gray-600 dark:text-gray-400" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.empty}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Bảo Trì
            </span>
            <AlertCircle
              className="text-orange-600 dark:text-orange-400"
              size={20}
            />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.maintenance}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Nợ Phí
            </span>
            <XCircle className="text-red-600 dark:text-red-400" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.overdue}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã căn hộ, cư dân..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedBuilding}
              onChange={(e) => setSelectedBuilding(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="ALL">Tất cả tòa</option>
              <option value="Tòa A">Tòa A</option>
              <option value="Tòa B">Tòa B</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="ALL">Tất cả trạng thái</option>
              <option value="OCCUPIED">Đang ở</option>
              <option value="EMPTY">Trống</option>
              <option value="MAINTENANCE">Bảo trì</option>
            </select>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center gap-2"
            >
              <Filter size={18} />
              Lọc
            </button>
          </div>
        </div>
      </div>

      {/* Apartments Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Căn Hộ
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Thông Tin
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Cư Dân
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Phí Quản Lý
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Trạng Thái
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Thao Tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredApartments.map((apartment) => {
                const StatusIcon = statusConfig[apartment.status].icon
                return (
                  <tr
                    key={apartment.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
                          {apartment.unitNumber.split('-')[1]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {apartment.unitNumber}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {apartment.building} - Tầng {apartment.floor}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Maximize size={14} />
                          <span>{apartment.area}m²</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bed size={14} />
                          <span>{apartment.bedrooms} PN</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bath size={14} />
                          <span>{apartment.bathrooms} WC</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {apartment.resident ? (
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {apartment.resident.name}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {apartment.resident.phone}
                          </p>
                        </div>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500 italic">
                          Không có cư dân
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {apartment.monthlyFee.toLocaleString('vi-VN')}₫
                        </p>
                        <span
                          className={cn(
                            'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1',
                            paymentStatusConfig[apartment.paymentStatus].color,
                          )}
                        >
                          {paymentStatusConfig[apartment.paymentStatus].label}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold',
                          statusConfig[apartment.status].color,
                        )}
                      >
                        <StatusIcon size={14} />
                        {statusConfig[apartment.status].label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Button View Detail - THÊM Link */}
                        <Link
                          to="/apartments/$id"
                          params={{ id: apartment.id }}
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        >
                          <Eye size={18} />
                        </Link>

                        {/* Button Edit - THÊM Link */}
                        <Link
                          to="/apartments/$id/edit"
                          params={{ id: apartment.id }}
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                        >
                          <Edit size={18} />
                        </Link>

                        {/* Button Delete - GIỮ NGUYÊN button */}
                        {/* <button
                          onClick={() => {
                            if (
                              confirm(`Xóa căn hộ ${apartment.unitNumber}?`)
                            ) {
                              console.log('Delete:', apartment.id)
                            }
                          }}
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button> */}
                        <Button
                          onClick={() => {
                            if (
                              confirm(`Xóa căn hộ ${apartment.unitNumber}?`)
                            ) {
                              console.log('Delete:', apartment.id)
                            }
                          } }>
                          <Trash2 size={18} />
                        </Button>                     
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Hiển thị {filteredApartments.length} trên {mockApartments.length} căn
          hộ
        </p>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50">
            Trước
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg">
            1
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            2
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            Sau
          </button>
        </div>
      </div>
    </div>
  )
}
