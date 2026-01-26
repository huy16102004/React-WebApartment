import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  Edit,
  Trash2,
  Home,
  Building,
  Maximize,
  Bed,
  Bath,
  DollarSign,
  Calendar,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
  Sidebar,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/(admin)/apartments/$id/')({
  component: ApartmentDetailPage,
})

// Mock data (tạm thời, sẽ fetch từ API sau)
const mockApartment = {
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
  createdAt: '2023-01-10',
  updatedAt: '2024-12-28',
}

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
}

function ApartmentDetailPage() {
  const { id } = Route.useParams()

  // TODO: Fetch từ API sau
  const apartment = mockApartment
  const StatusIcon = statusConfig[apartment.status].icon

  return (
    <div className="space-y-6">
      {/* Header với Back Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/apartments"
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Căn Hộ {apartment.unitNumber}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {apartment.building} - Tầng {apartment.floor}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/apartments/${id}/edit`}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Edit size={18} />
            Chỉnh Sửa
          </Link>
          <button className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2">
            <Trash2 size={18} />
            Xóa
          </button>
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold',
            statusConfig[apartment.status].color,
          )}
        >
          <StatusIcon size={16} />
          {statusConfig[apartment.status].label}
        </span>
        {apartment.paymentStatus === 'OVERDUE' && (
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
            <AlertCircle size={16} />
            Nợ phí
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Thông tin căn hộ */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Building size={20} className="text-blue-600" />
              Thông Tin Căn Hộ
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Maximize
                    size={20}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Diện tích
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {apartment.area}m²
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Bed
                    size={20}
                    className="text-green-600 dark:text-green-400"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Phòng ngủ
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {apartment.bedrooms} phòng
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Bath
                    size={20}
                    className="text-purple-600 dark:text-purple-400"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Phòng tắm
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {apartment.bathrooms} phòng
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                  <MapPin
                    size={20}
                    className="text-orange-600 dark:text-orange-400"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Vị trí
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Tầng {apartment.floor}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Thông tin cư dân */}
          {apartment.resident ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <User size={20} className="text-blue-600" />
                Thông Tin Cư Dân
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User size={18} className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Họ tên
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {apartment.resident.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Số điện thoại
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {apartment.resident.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Email
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {apartment.resident.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Ngày chuyển đến
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {new Date(
                        apartment.resident.moveInDate,
                      ).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="text-center py-8">
                <Home size={48} className="mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600 dark:text-gray-400">
                  Căn hộ chưa có cư dân
                </p>
              </div>
            </div>
          )}

          {/* Ghi chú */}
          {apartment.notes && (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText size={20} className="text-blue-600" />
                Ghi Chú
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {apartment.notes}
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Phí quản lý */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={20} />
              <span className="text-sm font-medium">Phí Quản Lý</span>
            </div>
            <p className="text-3xl font-bold mb-4">
              {apartment.monthlyFee.toLocaleString('vi-VN')}₫
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-100">Thanh toán gần nhất:</span>
                <span className="font-medium">
                  {apartment.lastPayment
                    ? new Date(apartment.lastPayment).toLocaleDateString(
                        'vi-VN',
                      )
                    : 'Chưa có'}
                </span>
              </div>
              {apartment.contractEndDate && (
                <div className="flex justify-between">
                  <span className="text-blue-100">Hợp đồng đến:</span>
                  <span className="font-medium">
                    {new Date(apartment.contractEndDate).toLocaleDateString(
                      'vi-VN',
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock size={20} className="text-blue-600" />
              Lịch Sử
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Cập nhật
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {new Date(apartment.updatedAt).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Tạo căn hộ
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {new Date(apartment.createdAt).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
