import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ActiveModal = 'quickAddTask' | 'inviteMember' | 'notifications' | null

interface UIState {
  sidebarOpen: boolean
  activeModal: ActiveModal
  notificationCount: number
  mobileNavOpen: boolean
}

interface UIActions {
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  openModal: (modal: NonNullable<ActiveModal>) => void
  closeModal: () => void
  setNotificationCount: (count: number) => void
  setMobileNavOpen: (open: boolean) => void
}

export const useUIStore = create<UIState & UIActions>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      activeModal: null,
      notificationCount: 0,
      mobileNavOpen: false,

      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      openModal: (activeModal) => set({ activeModal }),
      closeModal: () => set({ activeModal: null }),
      setNotificationCount: (notificationCount) => set({ notificationCount }),
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
    }),
    {
      name: 'ui-storage',
      partialize: (s) => ({ sidebarOpen: s.sidebarOpen }),
    },
  ),
)
