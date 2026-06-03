/**
 * Reactive global store for Miss Chef Admin.
 * Simple reactive state management using Vue 3 reactivity.
 */
import { reactive, computed } from "vue";

const state = reactive({
  /* ── Theme ── */
  theme: localStorage.getItem("mc-theme") || "light",

  /* ── Language ── */
  language: localStorage.getItem("mc-lang") || "en",

  /* ── Auth / Current User ── */
  currentUser: {
    id: 1,
    name: "Admin User",
    email: "admin@misschef.com",
    avatar: null,
    role: "admin", // admin | manager | staff | viewer
  },

  /* ── Roles & Permissions ── */
  roles: {
    admin: {
      label: "Administrator",
      permissions: [
        "users.read",
        "users.write",
        "users.delete",
        "categories.read",
        "categories.write",
        "categories.delete",
        "subcategories.read",
        "subcategories.write",
        "subcategories.delete",
        "zones.read",
        "zones.write",
        "zones.delete",
        "chiefs.read",
        "chiefs.write",
        "chiefs.delete",
        "reports.read",
        "reports.export",
        "settings.read",
        "settings.write",
        "analytics.read",
        "notifications.read",
        "notifications.write",
      ],
    },
    manager: {
      label: "Manager",
      permissions: [
        "users.read",
        "users.write",
        "categories.read",
        "categories.write",
        "subcategories.read",
        "subcategories.write",
        "zones.read",
        "zones.write",
        "chiefs.read",
        "chiefs.write",
        "reports.read",
        "reports.export",
        "settings.read",
        "analytics.read",
        "notifications.read",
      ],
    },
    staff: {
      label: "Staff",
      permissions: [
        "users.read",
        "categories.read",
        "subcategories.read",
        "zones.read",
        "chiefs.read",
        "reports.read",
        "notifications.read",
      ],
    },
    viewer: {
      label: "Viewer",
      permissions: [
        "categories.read",
        "subcategories.read",
        "zones.read",
        "notifications.read",
      ],
    },
  },

  /* ── Notifications ── */
  notifications: [
    {
      id: 1,
      title: "New Chief Registration",
      message: "Julia Childs has applied for chef verification.",
      time: "2 hours ago",
      read: false,
      type: "info",
      icon: "bi bi-person-plus-fill",
    },
    {
      id: 2,
      title: "Zone Updated",
      message: 'Availability zone "Nasr City" boundaries were modified.',
      time: "5 hours ago",
      read: false,
      type: "warning",
      icon: "bi bi-map-fill",
    },
    {
      id: 3,
      title: "Category Added",
      message: '"Desserts" category was successfully created.',
      time: "Yesterday",
      read: true,
      type: "success",
      icon: "bi bi-tags-fill",
    },
    {
      id: 4,
      title: "System Update",
      message: "Platform upgraded to v1.2.0 with performance improvements.",
      time: "2 days ago",
      read: true,
      type: "info",
      icon: "bi bi-gear-fill",
    },
    {
      id: 5,
      title: "Chief Approved",
      message: "Gordon Ramsay has been approved and activated.",
      time: "3 days ago",
      read: true,
      type: "success",
      icon: "bi bi-check-circle-fill",
    },
  ],

  /* ── Toast Queue ── */
  toasts: [],
  toastId: 0,

  /* ── Global Search ── */
  globalSearchOpen: false,
  globalSearchQuery: "",
});

/* ── Computed ── */
const unreadCount = computed(
  () => state.notifications.filter((n) => !n.read).length
);

const hasPermission = (permission) => {
  const role = state.currentUser.role;
  const roleConfig = state.roles[role];
  if (!roleConfig) return false;
  return roleConfig.permissions.includes(permission);
};

const currentRoleLabel = computed(() => {
  const roleConfig = state.roles[state.currentUser.role];
  return roleConfig ? roleConfig.label : "Unknown";
});

/* ── Actions ── */
const setTheme = (theme) => {
  state.theme = theme;
  localStorage.setItem("mc-theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
};

const toggleTheme = () => {
  setTheme(state.theme === "light" ? "dark" : "light");
};

const setLanguage = (lang) => {
  state.language = lang;
  localStorage.setItem("mc-lang", lang);
};

const markNotificationRead = (id) => {
  const n = state.notifications.find((n) => n.id === id);
  if (n) n.read = true;
};

const markAllRead = () => {
  state.notifications.forEach((n) => (n.read = true));
};

const addNotification = (notification) => {
  state.notifications.unshift({
    id: Date.now(),
    time: "Just now",
    read: false,
    ...notification,
  });
};

const showToast = (toast) => {
  const id = ++state.toastId;
  state.toasts.push({
    id,
    type: "success",
    duration: 4000,
    ...toast,
  });
  setTimeout(() => {
    state.toasts = state.toasts.filter((t) => t.id !== id);
  }, toast.duration || 4000);
};

const removeToast = (id) => {
  state.toasts = state.toasts.filter((t) => t.id !== id);
};

const openGlobalSearch = () => {
  state.globalSearchOpen = true;
  state.globalSearchQuery = "";
};

const closeGlobalSearch = () => {
  state.globalSearchOpen = false;
  state.globalSearchQuery = "";
};

/* ── Init theme on load ── */
const initTheme = () => {
  const saved = localStorage.getItem("mc-theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  state.theme = saved;
};

export default {
  state,
  unreadCount,
  hasPermission,
  currentRoleLabel,
  setTheme,
  toggleTheme,
  setLanguage,
  markNotificationRead,
  markAllRead,
  addNotification,
  showToast,
  removeToast,
  openGlobalSearch,
  closeGlobalSearch,
  initTheme,
};
