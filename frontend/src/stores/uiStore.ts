import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ToastProps } from '../components/ui/Toast';

interface UIStore {
  // Theme
  theme: 'light' | 'dark';
  
  // Layout
  sidebarOpen: boolean;
  sidebarWidth: number;
  
  // Modals
  activeModal: string | null;
  modalData: Record<string, any>;
  
  // Toasts
  toasts: ToastProps[];
  
  // Loading states
  globalLoading: boolean;
  loadingStates: Record<string, boolean>;
  
  // Actions
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSidebarWidth: (width: number) => void;
  openModal: (modalId: string, data?: any) => void;
  closeModal: () => void;
  addToast: (toast: Omit<ToastProps, 'id' | 'onClose'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
  setGlobalLoading: (loading: boolean) => void;
  setLoading: (key: string, loading: boolean) => void;
  clearLoading: (key: string) => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      // Initial state
      theme: 'light',
      sidebarOpen: false,
      sidebarWidth: 256,
      activeModal: null,
      modalData: {},
      toasts: [],
      globalLoading: false,
      loadingStates: {},

      // Theme actions
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'light' ? 'dark' : 'light' 
      })),

      // Sidebar actions
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      toggleSidebar: () => set((state) => ({ 
        sidebarOpen: !state.sidebarOpen 
      })),
      setSidebarWidth: (sidebarWidth) => set({ sidebarWidth }),

      // Modal actions
      openModal: (modalId, data = {}) => set({ 
        activeModal: modalId, 
        modalData: data 
      }),
      closeModal: () => set({ 
        activeModal: null, 
        modalData: {} 
      }),

      // Toast actions
      addToast: (toast) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newToast: ToastProps = {
          ...toast,
          id,
          onClose: (toastId) => get().removeToast(toastId),
        };
        
        set((state) => ({ 
          toasts: [...state.toasts, newToast] 
        }));
      },
      
      removeToast: (id) => set((state) => ({ 
        toasts: state.toasts.filter(toast => toast.id !== id) 
      })),
      
      clearToasts: () => set({ toasts: [] }),

      // Loading actions
      setGlobalLoading: (globalLoading) => set({ globalLoading }),
      
      setLoading: (key, loading) => set((state) => ({
        loadingStates: { ...state.loadingStates, [key]: loading }
      })),
      
      clearLoading: (key) => set((state) => {
        const { [key]: removed, ...rest } = state.loadingStates;
        return { loadingStates: rest };
      }),
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({
        theme: state.theme,
        sidebarWidth: state.sidebarWidth,
      }),
    }
  )
);