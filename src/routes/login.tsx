import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { login as loginAPI } from '@/services/auth.service'
import { Mail, Lock, Home, Eye, EyeOff } from 'lucide-react'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({ email: '', password: '' })

  // Trigger animation on mount
  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const showMessage = (text: string, type: 'success' | 'error') => {
    const messageEl = document.createElement('div')
    messageEl.textContent = text
    messageEl.style.cssText = `
      position: fixed;
      top: 24px;
      left: 50%;
      transform: translateX(-50%);
      padding: 12px 24px;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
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
      setTimeout(() => messageEl.remove(), 300)
    }, 2500)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    const newErrors = { email: '', password: '' }
    if (!formData.email) {
      newErrors.email = 'Vui lòng nhập email'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Email không hợp lệ'
    }
    if (!formData.password) {
      newErrors.password = 'Vui lòng nhập mật khẩu'
    }

    setErrors(newErrors)
    if (newErrors.email || newErrors.password) return

    try {
      setLoading(true)
      const response = await loginAPI(formData.email, formData.password)
      showMessage(response.message || 'Đăng nhập thành công!', 'success')
      setTimeout(() => navigate({ to: '/' }), 800)
    } catch (error: any) {
      showMessage(error.message || 'Sai email hoặc mật khẩu!', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -left-32 w-[450px] h-[450px] rounded-full bg-gradient-to-br from-blue-300/40 to-indigo-400/40 blur-3xl"
          style={{
            animation: 'float 20s ease-in-out infinite',
          }}
        />
        <div
          className="absolute top-1/2 -right-32 w-[380px] h-[380px] rounded-full bg-gradient-to-br from-violet-300/40 to-purple-400/40 blur-3xl"
          style={{
            animation: 'float 18s ease-in-out infinite 2s',
          }}
        />
        <div
          className="absolute -bottom-32 left-1/4 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-cyan-300/30 to-blue-400/30 blur-3xl"
          style={{
            animation: 'float 22s ease-in-out infinite 4s',
          }}
        />
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${3 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Main Card Container */}
      <div
        className="relative z-10 transition-all duration-700 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible
            ? 'translateY(0) scale(1)'
            : 'translateY(30px) scale(0.9)',
        }}
      >
        <div
          className="w-[440px] rounded-3xl p-12 relative"
          style={{
            backdropFilter: 'blur(20px)',
            background: 'rgba(255, 255, 255, 0.75)',
            border: '1px solid rgba(255,255,255,0.5)',
            boxShadow:
              '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255,255,255,0.1) inset',
          }}
        >
          {/* Logo & Branding */}
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 shadow-lg shadow-blue-500/30"
              style={{
                animation:
                  'bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.2s backwards',
              }}
            >
              <Home className="text-white" size={32} />
            </div>
            <h1
              className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2"
              style={{
                animation: 'fade-in 0.5s ease-out 0.3s backwards',
              }}
            >
              HomeHub Admin
            </h1>
            <p
              className="text-sm text-gray-500 font-medium"
              style={{
                animation: 'fade-in 0.5s ease-out 0.4s backwards',
              }}
            >
              Hệ thống quản lý chung cư thông minh
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            {/* Email Field */}
            <div
              style={{
                animation: 'slide-in-left 0.5s ease-out 0.5s backwards',
              }}
            >
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Email
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value })
                    setErrors({ ...errors, email: '' })
                  }}
                  placeholder="admin@homehub.vn"
                  disabled={loading}
                  className={`w-full h-12 pl-12 pr-4 rounded-xl border ${
                    errors.email ? 'border-red-400' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed`}
                  style={{ fontSize: '15px' }}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div
              style={{
                animation: 'slide-in-left 0.5s ease-out 0.6s backwards',
              }}
            >
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value })
                    setErrors({ ...errors, password: '' })
                  }}
                  placeholder="Nhập mật khẩu của bạn"
                  disabled={loading}
                  className={`w-full h-12 pl-12 pr-12 rounded-xl border ${
                    errors.password ? 'border-red-400' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 disabled:bg-gray-100 disabled:cursor-not-allowed`}
                  style={{ fontSize: '15px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 ml-1">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Forgot Password */}
            <div
              className="flex justify-end pt-2"
              style={{
                animation: 'fade-in 0.5s ease-out 0.7s backwards',
              }}
            >
              <button
                type="button"
                className="text-blue-600 hover:text-blue-700 text-sm font-semibold transition-all hover:underline"
              >
                Quên mật khẩu?
              </button>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full h-[52px] rounded-xl font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed hover:transform hover:-translate-y-0.5 active:translate-y-0"
              style={{
                background: loading
                  ? 'linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%)'
                  : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                fontSize: '16px',
                animation: 'slide-in-up 0.5s ease-out 0.8s backwards',
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                  <span className="animate-pulse">Đang xác thực</span>
                </span>
              ) : (
                'Đăng nhập'
              )}
            </button>

            {/* Footer */}
            <div
              className="text-center mt-8 pt-6 border-t border-gray-200"
              style={{
                animation: 'fade-in 0.5s ease-out 0.9s backwards',
              }}
            >
              <p className="text-xs text-gray-500">🔒 Kết nối bảo mật</p>
              <p className="text-xs text-gray-400 mt-2">
                © 2025 HomeHub. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-2xl animate-pulse" />
        <div
          className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-tl from-indigo-400/20 to-transparent rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: '1s' }}
        />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(5deg); }
          66% { transform: translate(-20px, 20px) rotate(-5deg); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }

        @keyframes bounce-in {
          0% { transform: scale(0) rotate(-180deg); opacity: 0; }
          50% { transform: scale(1.1) rotate(10deg); }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slide-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideDown {
          from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateX(-50%) translateY(0); opacity: 1; }
          to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
