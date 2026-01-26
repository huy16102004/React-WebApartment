import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import Sidebar from '@/components/dashboard/Sidebar'
import {
  Users,
  Package,
  Home,
  ClipboardList,
  TrendingUp,
  AlertCircle,
  DollarSign,
  TrendingDown,
  CheckCircle,
  Clock,
  Activity,
  Calendar,
} from 'lucide-react'

export const Route = createFileRoute('/(admin)/')({
  component: Dashboard,
})

function Dashboard() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  const stats = [
    {
      title: 'Tổng Cư Dân',
      value: '1,128',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      textColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Sản Phẩm',
      value: '93',
      change: '+8.2%',
      trend: 'up',
      icon: Package,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Căn Hộ',
      value: '48',
      change: '-2.1%',
      trend: 'down',
      icon: Home,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      textColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Yêu Cầu Mới',
      value: '28',
      change: '+15.3%',
      trend: 'up',
      icon: ClipboardList,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      textColor: 'text-orange-600 dark:text-orange-400',
    },
  ]

  const financialStats = [
    {
      title: 'Doanh Thu Tháng',
      value: '125.4M',
      unit: '₫',
      icon: DollarSign,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
    },
    {
      title: 'Chi Phí Vận Hành',
      value: '45.2M',
      unit: '₫',
      icon: TrendingDown,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
    },
    {
      title: 'Tỷ Lệ Trả Phí',
      value: '94.5',
      unit: '%',
      icon: CheckCircle,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      title: 'Khiếu Nại Chưa Xử Lý',
      value: '5',
      unit: '',
      icon: AlertCircle,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    },
  ]

  const recentActivities = [
    {
      id: 1,
      title: 'Thanh toán hóa đơn A102',
      time: '10 phút trước',
      type: 'payment',
      color: 'bg-blue-500',
    },
    {
      id: 2,
      title: 'Tạo yêu cầu mua hàng mới',
      time: '35 phút trước',
      type: 'request',
      color: 'bg-green-500',
    },
    {
      id: 3,
      title: 'Cập nhật thông tin cư dân',
      time: '2 giờ trước',
      type: 'update',
      color: 'bg-yellow-500',
    },
    {
      id: 4,
      title: 'Hoàn thành bảo trì thang máy',
      time: '3 giờ trước',
      type: 'maintenance',
      color: 'bg-purple-500',
    },
  ]

  const quickStats = [
    {
      label: 'Căn hộ trống',
      value: '8/48',
      color: 'text-gray-900 dark:text-white',
    },
    {
      label: 'Nợ phí dịch vụ',
      value: '12 hộ',
      color: 'text-red-600 dark:text-red-400',
    },
    {
      label: 'Bảo trì sắp đến hạn',
      value: '3 hạng mục',
      color: 'text-orange-600 dark:text-orange-400',
    },
    {
      label: 'Đơn khiếu nại',
      value: '2 chưa xử lý',
      color: 'text-amber-600 dark:text-amber-400',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 flex flex-col">
      {/* Header */}
      <DashboardHeader />

      {/* Layout Wrapper */}
      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="max-w-7xl mx-auto">
              {/* Page Title */}
              <div
                className="mb-8"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
                  transition: 'all 0.6s ease-out',
                }}
              >
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
                  Tổng Quan
                </h1>
                <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <Calendar size={16} />
                  <span>
                    Hôm nay,{' '}
                    {new Date().toLocaleDateString('vi-VN', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </p>
              </div>

              {/* Main Statistics Cards */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s ease-out 0.1s',
                }}
              >
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={index}
                      className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                      {/* Background Gradient */}
                      <div
                        className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`}
                      />

                      <div className="relative">
                        <div className="flex items-start justify-between mb-4">
                          <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                            <Icon className={`${stat.textColor}`} size={24} />
                          </div>
                          <div
                            className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                              stat.trend === 'up'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                                : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                            }`}
                          >
                            {stat.trend === 'up' ? (
                              <TrendingUp size={12} />
                            ) : (
                              <TrendingDown size={12} />
                            )}
                            {stat.change}
                          </div>
                        </div>
                        <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
                          {stat.title}
                        </h3>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Financial Stats */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s ease-out 0.2s',
                }}
              >
                {financialStats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-lg border border-gray-100 dark:border-gray-700 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
                          <Icon className={stat.color} size={20} />
                        </div>
                      </div>
                      <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
                        {stat.title}
                      </h3>
                      <p
                        className={`text-2xl font-bold ${stat.color} flex items-baseline gap-1`}
                      >
                        {stat.unit && (
                          <span className="text-lg">{stat.unit}</span>
                        )}
                        {stat.value}
                      </p>
                    </div>
                  )
                })}
              </div>

              {/* Details Section */}
              <div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s ease-out 0.3s',
                }}
              >
                {/* Recent Activities */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity
                        className="text-blue-600 dark:text-blue-400"
                        size={20}
                      />
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Hoạt Động Gần Đây
                      </h2>
                    </div>
                    <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
                      Xem tất cả
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div
                          key={activity.id}
                          className="flex items-start gap-4 pb-4 last:pb-0 border-b border-gray-100 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 -mx-4 px-4 py-3 rounded-lg transition-colors cursor-pointer"
                          style={{
                            animation: `fade-in-up 0.4s ease-out ${index * 0.1}s backwards`,
                          }}
                        >
                          <div
                            className={`w-2 h-2 rounded-full ${activity.color} mt-2 flex-shrink-0`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 dark:text-white mb-1">
                              {activity.title}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                              <Clock size={12} />
                              {activity.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2">
                    <TrendingUp
                      className="text-emerald-600 dark:text-emerald-400"
                      size={20}
                    />
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Thống Kê Nhanh
                    </h2>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {quickStats.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center pb-4 last:pb-0 border-b border-gray-100 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 -mx-4 px-4 py-3 rounded-lg transition-colors"
                          style={{
                            animation: `fade-in-up 0.4s ease-out ${index * 0.1}s backwards`,
                          }}
                        >
                          <span className="text-gray-600 dark:text-gray-400 font-medium">
                            {item.label}
                          </span>
                          <span className={`font-bold text-lg ${item.color}`}>
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
