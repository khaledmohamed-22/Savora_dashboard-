<template>
  <div
    class="app-shell"
    :class="{
      'sidebar-collapsed': sidebarCollapsed,
      'sidebar-open': mobileSidebarOpen,
    }"
  >
    <SideBar
      :collapsed="sidebarCollapsed"
      :mobileOpen="mobileSidebarOpen"
      @toggle="sidebarCollapsed = !sidebarCollapsed"
      @mobileClose="mobileSidebarOpen = false"
    />
    <!-- Mobile overlay -->
    <div class="mobile-overlay" @click="mobileSidebarOpen = false"></div>

    <div class="app-body">
      <TopBar
        @toggleMobileSidebar="mobileSidebarOpen = !mobileSidebarOpen"
        @toggleSidebar="sidebarCollapsed = !sidebarCollapsed"
        :sidebarCollapsed="sidebarCollapsed"
      />
      <main class="page-content">
        <transition name="page-fade" mode="out-in">
          <router-view :key="$route.path" />
        </transition>
      </main>
    </div>

    <!-- Global overlays -->
    <ToastContainer />
    <GlobalSearch />
  </div>
</template>

<script>
import SideBar from "./components/SideBar.vue";
import TopBar from "./components/TopBar.vue";
import ToastContainer from "./components/ToastContainer.vue";
import GlobalSearch from "./components/GlobalSearch.vue";
import store from "./store";

export default {
  components: { SideBar, TopBar, ToastContainer, GlobalSearch },
  data() {
    return {
      sidebarCollapsed: false,
      mobileSidebarOpen: false,
    };
  },
  mounted() {
    store.initTheme();
  },
};
</script>

<style>
/* ============================================================
   GLOBAL DESIGN SYSTEM — MISS CHEF ADMIN
   ============================================================ */
@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  /* Brand Palette */
  --brand: #c8782a;
  --brand-light: #e8a04a;
  --brand-pale: #fdf3e7;
  --brand-glow: rgba(200, 120, 42, 0.18);

  /* Neutrals */

  --bg-card: #ffffff;
  --bg-input: #fafaf8;
  --border: #eae6df;
  --border-strong: #d4cec4;

  /* Text */
  --text-primary: #1c1917;
  --text-secondary: #6b6560;
  --text-muted: #a39d97;
  --text-inverse: #ffffff;

  /* Semantic */
  --success: #16a34a;
  --success-bg: #dcfce7;
  --warning: #d97706;
  --warning-bg: #fef3c7;
  --danger: #dc2626;
  --danger-bg: #fee2e2;
  --info: #2563eb;
  --info-bg: #dbeafe;

  /* Sidebar */
  --sidebar-w: 260px;
  --sidebar-w-sm: 72px;
  --topbar-h: 64px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(28, 25, 23, 0.06),
    0 1px 2px rgba(28, 25, 23, 0.04);
  --shadow-md: 0 4px 16px rgba(28, 25, 23, 0.08),
    0 2px 4px rgba(28, 25, 23, 0.04);
  --shadow-lg: 0 12px 40px rgba(28, 25, 23, 0.1),
    0 4px 8px rgba(28, 25, 23, 0.06);
  --shadow-brand: 0 4px 20px rgba(200, 120, 42, 0.28);

  /* Radius */
  --r-sm: 8px;
  --r-md: 12px;
  --r-lg: 16px;
  --r-xl: 20px;
  --r-full: 9999px;

  /* Typography */
  --font-body: "Manrope", sans-serif;
  --font-display: "Manrope", sans-serif;
  /* Transitions */
  --ease: cubic-bezier(0.4, 0, 0.2, 1);
}
html,
body,
button,
input,
textarea,
select {
  font-family: var(--font-body);
}
h1,
h2,
h3,
h4,
h5,
h6,
.page-title,
.card-heading,
.stat-value {
  font-family: var(--font-display);
  letter-spacing: -0.04em;
  font-weight: 700;
  line-height: 1.15;
}
/* ---- Dark Mode ---- */
[data-theme="dark"] {
  --bg: #121212;
  --bg-card: #1e1e1e;
  --bg-input: #2a2a2a;
  --border: #2e2e2e;
  --border-strong: #3a3a3a;

  --text-primary: #f0ede8;
  --text-secondary: #a8a29e;
  --text-muted: #6b6560;

  --brand-pale: rgba(200, 120, 42, 0.15);
  --brand-glow: rgba(200, 120, 42, 0.25);

  --success-bg: rgba(22, 163, 74, 0.15);
  --warning-bg: rgba(217, 119, 6, 0.15);
  --danger-bg: rgba(220, 38, 38, 0.15);
  --info-bg: rgba(37, 99, 235, 0.15);

  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 12px 40px rgba(0, 0, 0, 0.4);
  --shadow-brand: 0 4px 20px rgba(200, 120, 42, 0.35);
}

html,
html,
body {
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.65;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}

.page-title {
  font-weight: 800;
}

.stat-value {
  font-weight: 800;
}

.premium-table td {
  font-weight: 500;
}

.field-input,
.field-select {
  font-weight: 500;
}

/* ---- App Shell Layout ---- */
.app-shell {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow-x: visible;
  overflow-y: hidden;
  background: var(--bg);
}
.sidebar.collapsed .sidebar-brand {
  justify-content: center;
  padding: 12px;
}

.sidebar.collapsed .collapse-btn {
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
  z-index: 9999;
}
.app-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  transition: margin-left 0.3s var(--ease);
}

.page-content {
  flex: 1;
  overflow-y: auto;
  padding: 28px 32px;
  background: var(--bg);
}

/* ---- Page Transitions ---- */
.page-fade-enter-active {
  transition: opacity 0.2s var(--ease), transform 0.2s var(--ease);
}
.page-fade-leave-active {
  transition: opacity 0.15s var(--ease);
}
.page-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.page-fade-leave-to {
  opacity: 0;
}

/* ---- Mobile overlay ---- */
.mobile-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(28, 25, 23, 0.45);
  z-index: 199;
  backdrop-filter: blur(2px);
}
@media (max-width: 992px) {
  .sidebar-open .mobile-overlay {
    display: block;
  }
  .page-content {
    padding: 20px 16px;
  }
}

/* ---- Universal Page Header ---- */
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 28px;
  gap: 16px;
  flex-wrap: wrap;
}
.page-header-left .page-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: var(--brand);
  margin-bottom: 4px;
}
.page-header-left .page-title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.05em;
  color: var(--text-primary);
  line-height: 1.2;
  margin: 0;
}
.page-header-left .page-subtitle {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-top: 4px;
}

/* ---- Premium Cards ---- */
.pcard {
  background: var(--bg-card);
  border-radius: var(--r-xl);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: box-shadow 0.2s var(--ease);
}
.pcard-header {
  padding: 20px 24px 16px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.pcard-header h5,
.pcard-header .card-heading {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}
.pcard-body {
  padding: 24px;
}
.pcard-body.no-pad {
  padding: 0;
}

/* ---- Stat Cards ---- */
.stat-card {
  background: var(--bg-card);
  border-radius: var(--r-xl);
  border: 1px solid var(--border);
  padding: 22px 24px;
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
  transition: box-shadow 0.2s var(--ease), transform 0.2s var(--ease);
}
.stat-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
.stat-card .stat-icon {
  width: 46px;
  height: 46px;
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  margin-bottom: 14px;
}
.stat-card .stat-value {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: -0.06em;
  color: var(--text-primary);
  line-height: 1;
  margin-bottom: 4px;
}
.stat-card .stat-label {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  font-weight: 500;
}
.stat-card .stat-badge {
  position: absolute;
  top: 18px;
  right: 18px;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: var(--r-full);
}

/* ---- Premium Buttons ---- */
.btn-brand {
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-light) 100%);
  color: #fff;
  border: none;
  border-radius: var(--r-md);
  padding: 10px 20px;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: var(--font-body);
  cursor: pointer;
  box-shadow: var(--shadow-brand);
  transition: all 0.2s var(--ease);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}
.btn-brand:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(200, 120, 42, 0.38);
  color: #fff;
}
.btn-brand:disabled {
  background: var(--border-strong);
  box-shadow: none;
  color: var(--text-muted);
  cursor: not-allowed;
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  padding: 10px 20px;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: var(--font-body);
  cursor: pointer;
  transition: all 0.2s var(--ease);
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.btn-ghost:hover {
  background: var(--bg);
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.btn-icon-sq {
  width: 36px;
  height: 36px;
  border-radius: var(--r-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.2s var(--ease);
}
.btn-icon-sq.danger {
  background: transparent;
  color: var(--text-muted);
}
.btn-icon-sq.danger:hover {
  background: var(--danger-bg);
  color: var(--danger);
}
.btn-icon-sq.edit {
  background: transparent;
  color: var(--text-muted);
}
.btn-icon-sq.edit:hover {
  background: var(--info-bg);
  color: var(--info);
}

/* ---- Forms ---- */
.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: var(--text-secondary);
}
.field-input,
.field-select {
  background: var(--bg-input);
  border: 1.5px solid var(--border);
  border-radius: var(--r-md);
  padding: 10px 14px;
  font-size: 0.9375rem;
  font-family: var(--font-body);
  color: var(--text-primary);
  outline: none;
  transition: border-color 0.2s var(--ease), box-shadow 0.2s var(--ease);
  width: 100%;
}
.field-input:focus,
.field-select:focus {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px var(--brand-glow);
  background: var(--bg-card);
}
.field-input::placeholder {
  color: var(--text-muted);
}
.field-icon-wrap {
  position: relative;
}
.field-icon-wrap .field-input,
.field-icon-wrap .field-select {
  padding-left: 40px;
}
.field-icon-wrap .field-icon {
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--brand);
  font-size: 1rem;
  pointer-events: none;
}

/* ---- Tables ---- */
.table-responsive {
  overflow-x: auto;
}
.premium-table {
  width: 100%;
  border-collapse: collapse;
}
.premium-table thead th {
  background: var(--brand-pale);
  color: var(--brand);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  font-weight: 800;
  letter-spacing: 0.9px;
  text-transform: uppercase;
  padding: 13px 16px;
  border: none;
  white-space: nowrap;
}
.field-input,
.field-select {
  font-size: 0.95rem;
  font-weight: 500;
}

.field-input::placeholder {
  font-weight: 400;
}
.premium-table thead th:first-child {
  border-radius: var(--r-md) 0 0 0;
}
.premium-table thead th:last-child {
  border-radius: 0 var(--r-md) 0 0;
}
.premium-table tbody tr {
  border-bottom: 1px solid var(--border);
  transition: background 0.15s;
}
.premium-table tbody tr:last-child {
  border-bottom: none;
}
.premium-table tbody tr:hover {
  background: var(--brand-pale);
}
.premium-table td {
  padding: 14px 16px;
  vertical-align: middle;
  color: var(--text-primary);
  font-size: 0.9rem;
}

/* ---- Badges ---- */
.badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: var(--r-full);
  font-size: 0.72rem;
  font-weight: 700;
}
.badge-active {
  background: var(--success-bg);
  color: var(--success);
}
.badge-pending {
  background: var(--warning-bg);
  color: var(--warning);
}
.badge-suspended {
  background: var(--danger-bg);
  color: var(--danger);
}
.badge-category {
  background: var(--brand-pale);
  color: var(--brand);
}

/* ---- Avatar ---- */
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-light) 100%);
  color: #fff;
  font-weight: 700;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(200, 120, 42, 0.2);
}

/* ---- Empty State ---- */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 24px;
  text-align: center;
}
.empty-state-icon {
  width: 72px;
  height: 72px;
  border-radius: var(--r-xl);
  background: var(--brand-pale);
  color: var(--brand);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin-bottom: 18px;
}
.empty-state h6 {
  font-weight: 700;
  font-size: 1rem;
  color: var(--text-primary);
  margin-bottom: 6px;
}
.empty-state p {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0;
}

/* ---- Loading Skeleton ---- */
.skeleton {
  background: linear-gradient(
    90deg,
    var(--border) 25%,
    var(--border-strong) 50%,
    var(--border) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 6px;
}
@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* ---- Divider ---- */
.divider {
  height: 1px;
  background: var(--border);
  margin: 20px 0;
}

/* ---- Scrollbar ---- */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--border-strong);
  border-radius: 99px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--text-muted);
}

* {
  font-family: var(--font-body);
}

h1,
h2,
h3,
h4,
h5,
h6,
.page-title,
.stat-value {
  font-family: var(--font-display) !important;
}
</style>
