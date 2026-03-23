import { create } from 'zustand';
import toast from 'react-hot-toast';
import API from '../api/axios';

/**
 * Task Store (Zustand)
 * 
 * จัดการ state ของรายการงานทั้งหมด
 * - tasks: รายการงานของผู้ใช้
 * - currentTask: งานที่กำลังดูรายละเอียด
 * - isLoading / error: สถานะ loading และ error
 * - CRUD actions ทั้งหมด
 */
const useTaskStore = create((set, get) => ({
  // State
  tasks: [],
  currentTask: null,
  isLoading: false,
  error: null,

  // Actions
  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await API.get('/tasks');
      set({ tasks: data, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || 'ไม่สามารถดึงข้อมูลงานได้',
      });
    }
  },

  fetchTaskById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await API.get(`/tasks/${id}`);
      set({ currentTask: data, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || 'ไม่สามารถดึงข้อมูลงานได้',
      });
    }
  },

  createTask: async (taskData) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await API.post('/tasks', taskData);
      set((state) => ({
        tasks: [data, ...state.tasks],
        isLoading: false,
      }));
      toast.success('สร้างงานสำเร็จแล้ว!');
      return true;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'ไม่สามารถสร้างงานได้';
      set({ isLoading: false, error: errorMsg });
      toast.error(errorMsg);
      return false;
    }
  },

  updateTask: async (id, taskData) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await API.put(`/tasks/${id}`, taskData);
      set((state) => ({
        tasks: state.tasks.map((t) => (t._id === id ? data : t)),
        currentTask: state.currentTask?._id === id ? data : state.currentTask,
        isLoading: false,
      }));
      toast.success('อัปเดตงานสำเร็จแล้ว!');
      return true;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'ไม่สามารถอัปเดตงานได้';
      set({ isLoading: false, error: errorMsg });
      toast.error(errorMsg);
      return false;
    }
  },

  deleteTask: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await API.delete(`/tasks/${id}`);
      set((state) => ({
        tasks: state.tasks.filter((t) => t._id !== id),
        currentTask: state.currentTask?._id === id ? null : state.currentTask,
        isLoading: false,
      }));
      toast.success('ลบงานเรียบร้อยแล้ว!');
      return true;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'ไม่สามารถลบงานได้';
      set({ isLoading: false, error: errorMsg });
      toast.error(errorMsg);
      return false;
    }
  },

  setCurrentTask: (task) => set({ currentTask: task }),

  clearError: () => set({ error: null }),

  clearCurrentTask: () => set({ currentTask: null }),
}));

export default useTaskStore;
