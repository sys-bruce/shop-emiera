import { create } from "zustand";

export type ToastType = "success" | "error" | "info" | "warning";

export interface Toast {
    id: string;
    message: string;
    type: ToastType;
    duration?: number;
}

interface UIStore {
    // Cart Sidebar
    isCartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;

    // Mobile Menu
    isMobileMenuOpen: boolean;
    openMobileMenu: () => void;
    closeMobileMenu: () => void;
    toggleMobileMenu: () => void;

    // Search Modal
    isSearchOpen: boolean;
    openSearch: () => void;
    closeSearch: () => void;
    toggleSearch: () => void;

    // Loading States
    isLoading: boolean;
    setLoading: (loading: boolean) => void;

    // Toast Notifications
    toasts: Toast[];
    addToast: (toast: Omit<Toast, "id">) => void;
    removeToast: (id: string) => void;
    clearToasts: () => void;

    // Modals
    activeModal: string | null;
    openModal: (modalId: string) => void;
    closeModal: () => void;

    // Scroll Position
    scrollPosition: number;
    setScrollPosition: (position: number) => void;

    // Window Size
    windowWidth: number;
    windowHeight: number;
    setWindowSize: (width: number, height: number) => void;

    // Announcement Bar
    isAnnouncementBarVisible: boolean;
    hideAnnouncementBar: () => void;
    showAnnouncementBar: () => void;
}

export const useUIStore = create<UIStore>((set, get) => ({
    // Cart Sidebar
    isCartOpen: false,
    openCart: () => set({ isCartOpen: true }),
    closeCart: () => set({ isCartOpen: false }),
    toggleCart: () => set({ isCartOpen: !get().isCartOpen }),

    // Mobile Menu
    isMobileMenuOpen: false,
    openMobileMenu: () => set({ isMobileMenuOpen: true }),
    closeMobileMenu: () => set({ isMobileMenuOpen: false }),
    toggleMobileMenu: () => set({ isMobileMenuOpen: !get().isMobileMenuOpen }),

    // Search Modal
    isSearchOpen: false,
    openSearch: () => set({ isSearchOpen: true }),
    closeSearch: () => set({ isSearchOpen: false }),
    toggleSearch: () => set({ isSearchOpen: !get().isSearchOpen }),

    // Loading States
    isLoading: false,
    setLoading: (loading) => set({ isLoading: loading }),

    // Toast Notifications
    toasts: [],
    addToast: (toast) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const newToast = { ...toast, id, duration: toast.duration || 3000 };

        set({ toasts: [...get().toasts, newToast] });

        // Auto-remove toast after duration
        setTimeout(() => {
            get().removeToast(id);
        }, newToast.duration);
    },
    removeToast: (id) => {
        set({ toasts: get().toasts.filter((toast) => toast.id !== id) });
    },
    clearToasts: () => set({ toasts: [] }),

    // Modals
    activeModal: null,
    openModal: (modalId) => set({ activeModal: modalId }),
    closeModal: () => set({ activeModal: null }),

    // Scroll Position
    scrollPosition: 0,
    setScrollPosition: (position) => set({ scrollPosition: position }),

    // Window Size
    windowWidth: typeof window !== "undefined" ? window.innerWidth : 0,
    windowHeight: typeof window !== "undefined" ? window.innerHeight : 0,
    setWindowSize: (width, height) => set({ windowWidth: width, windowHeight: height }),

    // Announcement Bar
    isAnnouncementBarVisible: true,
    hideAnnouncementBar: () => {
        set({ isAnnouncementBarVisible: false });
        localStorage.setItem("announcementBarClosed", "true");
    },
    showAnnouncementBar: () => {
        set({ isAnnouncementBarVisible: true });
        localStorage.removeItem("announcementBarClosed");
    },
}));

// Helper function to show toast from anywhere
export const showToast = (
    message: string,
    type: ToastType = "info",
    duration?: number
) => {
    useUIStore.getState().addToast({ message, type, duration });
};

// Helper function to show success toast
export const showSuccessToast = (message: string, duration?: number) => {
    showToast(message, "success", duration);
};

// Helper function to show error toast
export const showErrorToast = (message: string, duration?: number) => {
    showToast(message, "error", duration);
};

// Helper function to show info toast
export const showInfoToast = (message: string, duration?: number) => {
    showToast(message, "info", duration);
};

// Helper function to show warning toast
export const showWarningToast = (message: string, duration?: number) => {
    showToast(message, "warning", duration);
};
// Add to src/stores/uiStore.ts
import toast from "react-hot-toast";

// Helper functions for toast notifications using react-hot-toast
export const showSuccessToast = (message: string) => {
    toast.success(message);
};

export const showErrorToast = (message: string) => {
    toast.error(message);
};

export const showInfoToast = (message: string) => {
    toast(message);
};

export const showLoadingToast = (message: string) => {
    return toast.loading(message);
};

export const dismissToast = (toastId: string) => {
    toast.dismiss(toastId);
};