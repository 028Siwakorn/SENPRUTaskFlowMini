import { create } from 'zustand';
import API from '../api/axios';

/**
 * Auth Store (Zustand)
 * 
 * เหตุผลที่เลือก Zustand:
 * - Lightweight (~1KB) เหมาะกับแอปขนาดเล็ก-กลาง
 * - ไม่ต้อง wrap Provider รอบ component tree
 * - API เรียบง่าย ลด boilerplate เทียบกับ Redux
 * - มี built-in devtools support
 * - รองรับ async actions โดยตรงไม่ต้องใช้ middleware เพิ่ม
 */
const useAuthStore = create((set) => ({
  // State
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,

  // Actions
  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await API.post('/auth/register', {
        name,
        email,
        password,
      });
      localStorage.setItem('token', data.token);
      set({
        user: { _id: data._id, name: data.name, email: data.email },
        token: data.token,
        isLoading: false,
        error: null,
      });
      return true;
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || 'เกิดข้อผิดพลาดในการสมัครสมาชิก',
      });
      return false;
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      set({
        user: { _id: data._id, name: data.name, email: data.email },
        token: data.token,
        isLoading: false,
        error: null,
      });
      return true;
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ',
      });
      return false;
    }
  },

  fetchMe: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    set({ isLoading: true });
    try {
      const { data } = await API.get('/auth/me');
      set({
        user: data,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      localStorage.removeItem('token');
      set({
        user: null,
        token: null,
        isLoading: false,
        error: null,
      });
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({
      user: null,
      token: null,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
