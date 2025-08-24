import { create } from "zustand";

export interface NotificationState {
  id: string;
  message: string;
  type: "success" | "danger";
}

export interface NotificationsStore {
  notifications: NotificationState[];
  showOverlay: boolean;
  close: (id: string) => void;
  notify: (args: Omit<NotificationState, "id">) => void;
  error: (error: string) => void;
  success: (message: string) => void;
  setShowOverlay: (value: boolean) => void;
}

const DEFAULT_NOTIFICATION_DURATION = 3000;

export const useNotificationsStore = create<NotificationsStore>((set, get) => ({
  notifications: [],
  showOverlay: false,
  notify: (args) => {
    const { notifications, close } = get();
    const id = Math.random().toString();
    set({
      notifications: [
        ...notifications,
        {
          ...args,
          id,
        },
      ],
    });

    setTimeout(() => {
      close(id);
    }, DEFAULT_NOTIFICATION_DURATION);

    return id;
  },

  close: (id) => {
    const { notifications } = get();

    set({
      notifications: notifications.filter((n) => n.id !== id),
    });
  },

  error: (error: string) => {
    const { notify } = get();
    notify({
      message: error,
      type: "danger",
    });
  },
  success: (message: string) => {
    const { notify } = get();
    notify({
      message,
      type: "success",
    });
  },

  setShowOverlay: (value: boolean) => {
    set({ showOverlay: value });
  },
}));
