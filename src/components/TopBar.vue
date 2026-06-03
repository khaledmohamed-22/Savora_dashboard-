<template>
  <header class="topbar">
    <!-- Mobile hamburger -->
    <button class="topbar-hamburger" @click="$emit('toggleMobileSidebar')">
      <i class="bi bi-list"></i>
    </button>

    <!-- Breadcrumb / page title -->
    <div class="topbar-left">
      <div class="breadcrumb-trail">
        <span class="bc-root">Savora</span>
        <i class="bi bi-chevron-right bc-sep"></i>
        <span class="bc-current">{{ currentPageName }}</span>
      </div>
    </div>

    <div class="topbar-right">
      <!-- Search -->
      <div class="search-box" @click="openSearch">
        <i class="bi bi-search search-ico"></i>
        <span class="search-placeholder">Search...</span>
        <span class="search-kbd">⌘K</span>
      </div>

      <!-- Dark mode toggle -->
      <button
        class="topbar-icon-btn"
        @click="toggleTheme"
        :title="isDark ? 'Light Mode' : 'Dark Mode'"
      >
        <i :class="isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill'"></i>
      </button>

      <!-- Notification bell -->
      <div class="notif-wrapper">
        <button
          class="topbar-icon-btn"
          :class="{ 'has-dot': unreadCount > 0 }"
          @click="notifOpen = !notifOpen"
        >
          <i class="bi bi-bell"></i>
        </button>
        <!-- Notification dropdown -->
        <transition name="dropdown-fade">
          <div v-if="notifOpen" class="notif-dropdown">
            <div class="notif-header">
              <span class="notif-title">Notifications</span>
              <button
                v-if="unreadCount > 0"
                class="notif-mark-btn"
                @click="markAllRead"
              >
                Mark all read
              </button>
            </div>
            <div class="notif-list">
              <div
                v-for="n in store.state.notifications"
                :key="n.id"
                class="notif-item"
                :class="{ unread: !n.read }"
                @click="markRead(n.id)"
              >
                <div class="notif-icon-sm" :class="[`notif-${n.type}`]">
                  <i :class="n.icon"></i>
                </div>
                <div class="notif-info">
                  <span class="notif-item-title">{{ n.title }}</span>
                  <span class="notif-item-msg">{{ n.message }}</span>
                  <span class="notif-item-time">{{ n.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <!-- Avatar -->
      <div class="topbar-avatar">A</div>
    </div>

    <!-- Click-away for notification dropdown -->
    <div v-if="notifOpen" class="click-away" @click="notifOpen = false"></div>
  </header>
</template>

<script>
import store from "@/store";

export default {
  name: "TopBar",
  emits: ["toggleMobileSidebar", "toggleSidebar"],
  data() {
    return {
      store,
      notifOpen: false,
    };
  },
  computed: {
    currentPageName() {
      const map = {
        "/": "Dashboard",
        "/availability": "Availability Zones",
        "/Categories": "Categories",
        "/Subcategories": "Subcategories",
        "/Activate": "Activate Chiefs",
        "/users": "Users",
        "/analytics": "Analytics",
        "/reports": "Reports",
        "/about": "About",
      };
      return map[this.$route.path] || this.$route.name || "Dashboard";
    },
    isDark() {
      return store.state.theme === "dark";
    },
    unreadCount() {
      return store.unreadCount.value;
    },
  },
  methods: {
    openSearch() {
      store.openGlobalSearch();
    },
    toggleTheme() {
      store.toggleTheme();
    },
    markRead(id) {
      store.markNotificationRead(id);
    },
    markAllRead() {
      store.markAllRead();
    },
  },
};
</script>

<style scoped>
.topbar {
  height: var(--topbar-h);
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 24px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.topbar-hamburger {
  display: none;
  background: none;
  border: none;
  font-size: 1.25rem;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px;
  border-radius: 8px;
  transition: all 0.2s;
}
.topbar-hamburger:hover {
  background: var(--bg);
  color: var(--text-primary);
}

.topbar-left {
  flex: 1;
  min-width: 0;
}
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8125rem;
}
.bc-root {
  color: var(--text-muted);
  font-weight: 500;
}
.bc-sep {
  color: var(--border-strong);
  font-size: 0.6rem;
}
.bc-current {
  color: var(--text-primary);
  font-weight: 700;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: var(--r-md);
  padding: 7px 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.search-box:hover {
  border-color: var(--brand);
  background: var(--bg-card);
}
.search-ico {
  color: var(--text-muted);
  font-size: 0.8rem;
}
.search-placeholder {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: var(--text-muted);
  width: 100px;
}
.search-kbd {
  font-size: 0.65rem;
  font-weight: 600;
  background: var(--border);
  color: var(--text-muted);
  padding: 2px 6px;
  border-radius: 5px;
}

.topbar-icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1.5px solid var(--border);
  background: var(--bg-card);
  color: var(--text-secondary);
  font-size: 0.9375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}
.topbar-icon-btn:hover {
  border-color: var(--brand);
  color: var(--brand);
  background: var(--brand-pale);
}
.topbar-icon-btn.has-dot::after {
  content: "";
  position: absolute;
  top: 7px;
  right: 7px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--danger);
  border: 1.5px solid var(--bg-card);
}

.topbar-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-light) 100%);
  color: #fff;
  font-weight: 700;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(200, 120, 42, 0.25);
}

/* ---- Notification Dropdown ---- */
.notif-wrapper {
  position: relative;
}
.notif-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 360px;
  max-height: 420px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--r-xl);
  box-shadow: var(--shadow-lg);
  z-index: 500;
  overflow: hidden;
}
.notif-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px 12px;
  border-bottom: 1px solid var(--border);
}
.notif-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-primary);
}
.notif-mark-btn {
  background: none;
  border: none;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--brand);
  cursor: pointer;
  font-family: var(--font-body);
}
.notif-mark-btn:hover {
  text-decoration: underline;
}
.notif-list {
  max-height: 340px;
  overflow-y: auto;
}
.notif-item {
  display: flex;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition: background 0.15s;
}
.notif-item:last-child {
  border-bottom: none;
}
.notif-item:hover {
  background: var(--brand-pale);
}
.notif-item.unread {
  background: rgba(200, 120, 42, 0.04);
}
.notif-icon-sm {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  flex-shrink: 0;
}
.notif-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.notif-item-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--text-primary);
}
.notif-item-msg {
  font-size: 0.78rem;
  color: var(--text-secondary);
  line-height: 1.4;
}
.notif-item-time {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-top: 2px;
}
.notif-success {
  background: var(--success-bg);
  color: var(--success);
}
.notif-warning {
  background: var(--warning-bg);
  color: var(--warning);
}
.notif-info {
  background: var(--info-bg);
  color: var(--info);
}

.click-away {
  position: fixed;
  inset: 0;
  z-index: 99;
}

/* ---- Dropdown transition ---- */
.dropdown-fade-enter-active {
  transition: all 0.2s var(--ease);
}
.dropdown-fade-leave-active {
  transition: all 0.15s var(--ease);
}
.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
}

@media (max-width: 992px) {
  .topbar-hamburger {
    display: flex;
  }
  .search-box {
    display: none;
  }
  .topbar {
    padding: 0 16px;
  }
  .notif-dropdown {
    position: fixed;
    right: 12px;
    left: 12px;
    width: auto;
    top: 72px;
  }
}
@media (max-width: 480px) {
  .topbar-right {
    gap: 4px;
  }
}
</style>
