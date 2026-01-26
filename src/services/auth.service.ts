/**
 * API Service cho Authentication (Đăng nhập)
 *
 * Hướng dẫn cơ bản:
 * 1. Định nghĩa types/interfaces cho request và response
 * 2. Tạo hàm fetch dữ liệu từ API
 * 3. Xử lý lỗi và response
 * 4. Lưu token vào localStorage
 */

import axios, { AxiosError } from 'axios'

// ============================================
// 1. ĐỊNH NGHĨA TYPES (Kiểu dữ liệu)
// ============================================

/**
 * Interface cho request đăng nhập
 * - email: địa chỉ email của admin
 * - password: mật khẩu
 */
interface LoginRequest {
  email: string
  password: string
}

/**
 * Interface cho response từ server sau khi đăng nhập
 * - success: trạng thái thành công
 * - message: thông báo từ server
 * - data: dữ liệu trả về (nếu có)
 *   - token: JWT token để xác thực các request tiếp theo
 *   - user: thông tin người dùng
 */
interface LoginResponse {
  success: boolean
  message: string
  data?: {
    token: string
    user: {
      id: string
      email: string
      name: string
      role: string
    }
  }
}

/**
 * Interface cho lỗi từ API
 */
interface ErrorResponse {
  success: false
  message: string
  errors?: Record<string, string[]>
}

// ============================================
// 2. CẤU HÌNH API BASE URL
// ============================================

/**
 * Base URL của backend API
 * Đổi địa chỉ này theo backend của bạn
 *
 * Ví dụ:
 * - Local: http://localhost:5000/api
 * - Production: https://api.yourdomain.com/api
 */
// Vite: dùng import.meta.env (process.env không tồn tại trên client)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Tạo axios instance với cấu hình mặc định
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Interceptor để tự động thêm token vào header của mỗi request
 * Cách hoạt động:
 * 1. Lấy token từ localStorage
 * 2. Thêm vào header Authorization với format "Bearer {token}"
 * 3. Gửi request với header đã cập nhật
 */
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ============================================
// 3. HÀM ĐĂNG NHẬP
// ============================================

/**
 * Hàm đăng nhập
 *
 * @param email - Email của admin
 * @param password - Mật khẩu
 * @returns Promise<LoginResponse> - Dữ liệu trả về từ server
 *
 * Cách sử dụng:
 * ```
 * try {
 *   const response = await authService.login('admin@example.com', 'password123')
 *   console.log(response.data.token) // Lấy token
 *   localStorage.setItem('token', response.data.token) // Lưu token
 * } catch (error) {
 *   console.error(error.message) // Xử lý lỗi
 * }
 * ```
 */
export const login = async (
  email: string,
  password: string,
): Promise<LoginResponse> => {
  try {
    const response = await apiClient.post<LoginResponse>('/auth/login', {
      email,
      password,
    })

    // Kiểm tra xem response có thành công không
    if (response.data.success && response.data.data?.token) {
      // Lưu token vào localStorage
      localStorage.setItem('token', response.data.data.token)

      // Lưu thông tin user (tùy chọn)
      if (response.data.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.data.user))
      }
    }

    return response.data
  } catch (error) {
    // Xử lý lỗi
    const axiosError = error as AxiosError<ErrorResponse>
    const errorMessage =
      axiosError.response?.data?.message ||
      'Đăng nhập thất bại. Vui lòng thử lại.'

    throw new Error(errorMessage)
  }
}

// ============================================
// 4. HÀM ĐĂNG XUẤT
// ============================================

/**
 * Hàm đăng xuất
 * Xóa token và thông tin user khỏi localStorage
 */
export const logout = (): void => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

// ============================================
// 5. HÀM KIỂM TRA ĐĂNG NHẬP
// ============================================

/**
 * Kiểm tra xem user đã đăng nhập chưa
 * @returns boolean - true nếu đã đăng nhập, false nếu chưa
 */
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('token')
}

/**
 * Lấy token từ localStorage
 * @returns string | null - Token nếu có, null nếu không
 */
export const getToken = (): string | null => {
  return localStorage.getItem('token')
}

/**
 * Lấy thông tin user từ localStorage
 * @returns object | null - Thông tin user nếu có, null nếu không
 */
export const getUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

// ============================================
// 6. HÀM LẤY THÔNG TIN HỒ SƠ (OPTIONAL)
// ============================================

/**
 * Lấy thông tin hồ sơ của user hiện tại
 * Yêu cầu: User đã đăng nhập (có token)
 */
export const getProfile = async () => {
  try {
    const response = await apiClient.get('/auth/profile')
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>
    throw new Error(
      axiosError.response?.data?.message || 'Lỗi lấy thông tin hồ sơ',
    )
  }
}

export default {
  login,
  logout,
  isAuthenticated,
  getToken,
  getUser,
  getProfile,
}
