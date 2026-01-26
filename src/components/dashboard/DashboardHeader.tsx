import {
  Globe,
  Bell,
  Moon,
  Sun,
  LogOut,
  ChevronDown,
  User,
  Settings,
  HelpCircle,
} from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'

export default function DashboardHeader() {
  const navigate = useNavigate()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [notifications] = useState([
    {
      id: 1,
      title: 'Thanh toán mới',
      message: 'Căn hộ A101 đã thanh toán phí quản lý',
      time: '5 phút trước',
      unread: true,
    },
    {
      id: 2,
      title: 'Yêu cầu sửa chữa',
      message: 'Căn hộ B205 yêu cầu sửa điều hòa',
      time: '1 giờ trước',
      unread: true,
    },
    {
      id: 3,
      title: 'Thông báo hệ thống',
      message: 'Bảo trì hệ thống vào 2:00 AM',
      time: '3 giờ trước',
      unread: false,
    },
  ])

  const notifRef = useRef(null)
  const userMenuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    if (isDarkMode) {
      document.documentElement.classList.remove('dark')
    } else {
      document.documentElement.classList.add('dark')
    }
  }

  const handleLogout = () => {
    // Clear token
    localStorage.removeItem('token')

    // Show logout message
    const messageEl = document.createElement('div')
    messageEl.textContent = 'Đã đăng xuất thành công!'
    messageEl.style.cssText = `
      position: fixed;
      top: 24px;
      left: 50%;
      transform: translateX(-50%);
      padding: 12px 24px;
      background: #10b981;
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 9999;
      font-size: 14px;
      font-weight: 500;
      animation: slideDown 0.3s ease-out;
    `
    document.body.appendChild(messageEl)

    setTimeout(() => {
      messageEl.style.animation = 'slideUp 0.3s ease-out'
      setTimeout(() => {
        messageEl.remove()
        // Navigate to login
        navigate({ to: '/login' })
      }, 300)
    }, 1000)
  }

  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm z-50">
      <div className="h-full px-6 flex items-center justify-between max-w-[1920px] mx-auto">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-3 group cursor-pointer"
            style={{
              animation: 'slide-in-left 0.5s ease-out',
            }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300 group-hover:scale-105">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                HomeHub
              </h1>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium tracking-wide">
                QUẢN LÝ CHUNG CƯ
              </p>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div
          className="flex items-center gap-2"
          style={{
            animation: 'slide-in-right 0.5s ease-out',
          }}
        >
          {/* Language Selector */}
          <button
            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 relative group"
            title="Ngôn ngữ"
          >
            <Globe
              size={20}
              className="transition-transform group-hover:scale-110"
            />
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Ngôn ngữ
            </span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 relative group"
              title="Thông báo"
            >
              <Bell
                size={20}
                className="transition-transform group-hover:scale-110"
              />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-lg animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown Menu */}
            {showNotifications && (
              <div
                className="absolute right-0 top-14 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                style={{
                  animation: 'dropdown-in 0.2s ease-out',
                }}
              >
                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    Thông báo
                  </h3>
                  {unreadCount > 0 && (
                    <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full font-medium">
                      {unreadCount} mới
                    </span>
                  )}
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-b border-gray-100 dark:border-gray-700/50 last:border-0 ${
                        notif.unread ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {notif.unread && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                            {notif.title}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                            {notif.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            {notif.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 text-center">
                  <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
                    Xem tất cả
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="w-px h-6 bg-gray-300 dark:bg-gray-700 mx-1"></div>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 group"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all group-hover:scale-105">
                AD
              </div>
              <div className="hidden sm:flex flex-col items-start">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Admin
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Quản trị viên
                </p>
              </div>
              <ChevronDown
                size={16}
                className={`text-gray-500 dark:text-gray-400 transition-transform ${
                  showUserMenu ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div
                className="absolute right-0 top-14 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                style={{
                  animation: 'dropdown-in 0.2s ease-out',
                }}
              >
                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Admin
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    admin@homehub.vn
                  </p>
                </div>
                <div className="py-2">
                  <button className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left">
                    <User
                      size={18}
                      className="text-gray-600 dark:text-gray-400"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Hồ sơ của tôi
                    </span>
                  </button>
                  <button className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left">
                    <Settings
                      size={18}
                      className="text-gray-600 dark:text-gray-400"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Cài đặt
                    </span>
                  </button>
                  <button className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left">
                    <HelpCircle
                      size={18}
                      className="text-gray-600 dark:text-gray-400"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Trợ giúp
                    </span>
                  </button>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-left group"
                  >
                    <LogOut
                      size={18}
                      className="text-gray-600 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-red-600 dark:group-hover:text-red-400 font-medium transition-colors">
                      Đăng xuất
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 relative group"
            title={isDarkMode ? 'Chế độ sáng' : 'Chế độ tối'}
          >
            <div className="relative w-5 h-5">
              <Sun
                size={20}
                className={`absolute inset-0 transition-all duration-300 ${
                  isDarkMode
                    ? 'opacity-0 rotate-90 scale-0'
                    : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <Moon
                size={20}
                className={`absolute inset-0 transition-all duration-300 ${
                  isDarkMode
                    ? 'opacity-100 rotate-0 scale-100'
                    : 'opacity-0 -rotate-90 scale-0'
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes dropdown-in {
          from { 
            opacity: 0; 
            transform: translateY(-10px) scale(0.95);
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </header>
  )
}
