import { useState } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  AlertCircle,
  Building, 
  Building2,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  DollarSign,
  FileText,
  Home,
  Settings,
  Users,
  Wrench,
  Zap,
  
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  icon: React.ComponentType<{ size?: number; className?: string }>
  label: string
  href?: string
  expandable?: boolean
  badge?: number
  submenu?: Array<{ label: string; href?: string }>
}

const navigationItems: Array<NavItem> = [
  {
    icon: Home,
    label: 'Tổng Quan',
    href: '/',
  },
  {
    icon: Building2,
    label: 'Quản Lý Căn Hộ',
    expandable: true,
    submenu: [
      { label: 'Danh Sách Căn Hộ', href: '/apartments' },
      { label: 'Loại Căn Hộ', href: '/unit-types' },
      { label: 'Trạng Thái Căn Hộ', href: '/unit-status' },
      { label: 'Bảo Trì Căn Hộ', href: '/unit-maintenance' },
    ],
  },
  {
    icon: Users,
    label: 'Quản Lý Cư Dân',
    expandable: true,
    submenu: [
      { label: 'Danh Sách Cư Dân', href: '/residents' },
      { label: 'Hợp Đồng Thuê', href: '/contracts' },
      { label: 'Thành Viên Gia Đình', href: '/family-members' },
      { label: 'Yêu Cầu Cư Dân', href: '/resident-requests' },
    ],
  },
  {
    icon: DollarSign,
    label: 'Quản Lý Tài Chính',
    expandable: true,
    submenu: [
      { label: 'Hóa Đơn & Thanh Toán', href: '/billing' },
      { label: 'Thu Tiền Dịch Vụ', href: '/service-fees' },
      { label: 'Chi Phí Vận Hành', href: '/operating-costs' },
      { label: 'Báo Cáo Tài Chính', href: '/financial-reports' },
    ],
  },
  {
    icon: ClipboardList,
    label: 'Đơn Hàng & Mua Sắm',
    expandable: true,
    badge: 3,
    submenu: [
      { label: 'Yêu Cầu Mua Hàng', href: '/purchase-requests' },
      { label: 'Đơn Hàng', href: '/purchase-orders' },
      { label: 'Kho & Tồn Kho', href: '/inventory' },
      { label: 'Nhà Cung Cấp', href: '/suppliers' },
    ],
  },
  {
    icon: Wrench,
    label: 'Bảo Trì & Sửa Chữa',
    expandable: true,
    submenu: [
      { label: 'Danh Sách Công Việc', href: '/maintenance-tasks' },
      { label: 'Nhân Viên Bảo Trì', href: '/maintenance-staff' },
      { label: 'Thiết Bị', href: '/equipment' },
      { label: 'Lịch Sử Bảo Trì', href: '/maintenance-history' },
    ],
  },
  {
    icon: FileText,
    label: 'Báo Cáo & Phân Tích',
    expandable: true,
    submenu: [
      { label: 'Báo Cáo Hàng Tháng', href: '/monthly-reports' },
      { label: 'Báo Cáo Thu Chi', href: '/revenue-expense-report' },
      { label: 'Báo Cáo Cư Dân', href: '/resident-report' },
      { label: 'Phân Tích Dữ Liệu', href: '/analytics' },
    ],
  },
  {
    icon: AlertCircle,
    label: 'Khiếu Nại & Sự Cố',
    expandable: true,
    badge: 5,
    submenu: [
      { label: 'Danh Sách Khiếu Nại', href: '/complaints' },
      { label: 'Sự Cố', href: '/incidents' },
      { label: 'Thông Báo', href: '/announcements' },
    ],
  },
  {
    icon: CheckCircle,
    label: 'Phê Duyệt',
    expandable: true,
    badge: 8,
    submenu: [
      { label: 'Phê Duyệt Thanh Toán', href: '/approve-payments' },
      { label: 'Phê Duyệt Đơn Hàng', href: '/approve-orders' },
      { label: 'Phê Duyệt Khiếu Nại', href: '/approve-complaints' },
    ],
  },
  {
    icon: Users,
    label: 'Quản Lý Nhân Sự',
    href: '/staff-management',
    expandable: true,
    submenu: [
      { label: 'Nhân Viên', href: '/staff' },
      { label: 'Vai Trò & Quyền Hạn', href: '/roles' },
      { label: 'Lịch Làm Việc', href: '/schedules' },
    ],
  },
  {
    icon: Settings,
    label: 'Cấu Hình Hệ Thống',
    expandable: true,
    submenu: [
      { label: 'Thông Tin Tòa Nhà', href: '/building-info' },
      { label: 'Cài Đặt Chung', href: '/general-settings' },
      { label: 'Quản Lý Người Dùng', href: '/user-management' },
      { label: 'Nhật Ký Hoạt Động', href: '/activity-logs' },
    ],
  },
  {
    icon: Building,
    label: 'Loại Căn Hộ',
    href: '/typeapartment',
  },
]

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [expandedItems, setExpandedItems] = useState<Array<string>>([])
  const navigate = useNavigate()
  const location = useLocation()

  const handleToggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    )
  }

  const handleNavigation = (href?: string) => {
    if (href) {
      navigate({ to: href })
    }
  }

  const isActive = (href?: string) => {
    if (!href) return false
    return (
      location.pathname === href || location.pathname.startsWith(href + '/')
    )
  }

  return (
    <>
      {/* Sidebar */}
      <aside
        className={cn(
          'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 flex flex-col relative',
          sidebarOpen ? 'w-64' : 'w-20',
        )}
        style={{
          boxShadow: '4px 0 24px -2px rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 via-transparent to-indigo-50/30 dark:from-blue-900/10 dark:via-transparent dark:to-indigo-900/10 pointer-events-none" />

        {/* Property Selector */}
        {sidebarOpen && (
          <div className="relative p-4 border-b border-gray-200/50 dark:border-gray-700/50">
            <div className="group flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl hover:shadow-md hover:scale-[1.02] cursor-pointer transition-all duration-200">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all">
                <Building2 size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  HomeHub Tower
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  48 căn hộ
                </p>
              </div>
              <ChevronDown
                size={16}
                className="text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
              />
            </div>
          </div>
        )}

        {/* Quick Actions (Collapsed Sidebar) */}
        {!sidebarOpen && (
          <div className="relative p-3 border-b border-gray-200/50 dark:border-gray-700/50 flex justify-center">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30">
              <Building2 size={20} className="text-white" />
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="relative flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
          {navigationItems.map((item, index) => {
            const Icon = item.icon
            const isExpanded = expandedItems.includes(item.label)

            return (
              <div
                key={item.label}
                style={{
                  animation: `slide-in-left 0.3s ease-out ${index * 0.05}s backwards`,
                }}
              >
                <button
                  onClick={() => {
                    if (item.expandable) {
                      handleToggleExpand(item.label)
                    } else if (item.href) {
                      handleNavigation(item.href)
                    }
                  }}
                  className={cn(
                    'group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative overflow-hidden',
                    isActive(item.href)
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:shadow-md',
                    !sidebarOpen && 'justify-center px-2',
                  )}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  {/* Active indicator */}
                  {isActive(item.href) && sidebarOpen && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
                  )}

                  {/* Icon */}
                  <div
                    className={cn(
                      'flex items-center justify-center transition-all',
                      isActive(item.href) && 'scale-110',
                    )}
                  >
                    <Icon
                      size={20}
                      className={cn(
                        'transition-colors',
                        isActive(item.href)
                          ? 'text-white'
                          : 'text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400',
                      )}
                    />
                  </div>

                  {/* Label & Badge */}
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>

                      {/* Badge */}
                      {item.badge && (
                        <span
                          className={cn(
                            'px-2 py-0.5 text-xs font-bold rounded-full',
                            isActive(item.href)
                              ? 'bg-white/20 text-white'
                              : 'bg-red-500 text-white',
                          )}
                        >
                          {item.badge}
                        </span>
                      )}

                      {/* Expand Icon */}
                      {item.expandable && (
                        <div
                          className={cn(
                            'transition-transform duration-200',
                            isExpanded && 'rotate-180',
                          )}
                        >
                          <ChevronDown
                            size={16}
                            className={cn(
                              isActive(item.href)
                                ? 'text-white'
                                : 'text-gray-500 dark:text-gray-400',
                            )}
                          />
                        </div>
                      )}
                    </>
                  )}
                </button>

                {/* Submenu */}
                {sidebarOpen && item.submenu && isExpanded && (
                  <div
                    className="ml-3 pl-4 border-l-2 border-gray-200 dark:border-gray-700 space-y-1 mt-1"
                    style={{
                      animation: 'fade-in-down 0.2s ease-out',
                    }}
                  >
                    {item.submenu.map((subitem) => (
                      <button
                        key={subitem.label}
                        onClick={() => handleNavigation(subitem.href)}
                        className={cn(
                          'group w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200',
                          isActive(subitem.href)
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-semibold'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200',
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={cn(
                              'w-1.5 h-1.5 rounded-full transition-all',
                              isActive(subitem.href)
                                ? 'bg-blue-600 dark:bg-blue-400'
                                : 'bg-gray-400 dark:bg-gray-600 group-hover:bg-blue-600 dark:group-hover:bg-blue-400',
                            )}
                          />
                          {subitem.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Footer - Quick Access */}
        {sidebarOpen && (
          <div className="relative p-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="text-amber-600 dark:text-amber-400" size={16} />
                <span className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                  Truy cập nhanh
                </span>
              </div>
              <p className="text-xs text-amber-700 dark:text-amber-300">
                Nhấn{' '}
                <kbd className="px-1.5 py-0.5 bg-white dark:bg-gray-800 rounded border text-[10px]">
                  Ctrl+K
                </kbd>{' '}
                để tìm kiếm
              </p>
            </div>
          </div>
        )}

        {/* Toggle Button (Inside Sidebar) */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 z-10 p-1.5 rounded-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-lg"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? (
            <ChevronLeft
              size={16}
              className="text-gray-600 dark:text-gray-400"
            />
          ) : (
            <ChevronRight
              size={16}
              className="text-gray-600 dark:text-gray-400"
            />
          )}
        </button>
      </aside>

      <style>{`
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Custom Scrollbar */
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 3px;
        }

        .dark .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #4b5563;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }

        .dark .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
      `}</style>
    </>
  )
}
