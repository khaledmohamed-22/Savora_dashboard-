<template>
  <aside
    class="sidebar"
    :class="{ collapsed: collapsed, 'mobile-open': mobileOpen }"
  >
    <!-- Ambient glow orbs -->
    <div class="ambient-orb orb-top"></div>
    <div class="ambient-orb orb-bottom"></div>

    <!-- Brand -->
    <div class="sidebar-brand">
      <div class="brand-logo-wrap">
        <div class="brand-logo">
          <img src="../assets/photo_2025-12-10_12-11-53.jpg" alt="Savora" />
        </div>
        <div class="brand-logo-ring"></div>
      </div>
      <transition name="text-reveal">
        <div v-if="!collapsed" class="brand-name">
          <span class="brand-title">Savora</span>
          <span class="brand-sub">
            <span class="sub-dot"></span>Admin Panel
          </span>
        </div>
      </transition>
      <button
        class="collapse-btn"
        @click="$emit('toggle')"
        :title="collapsed ? 'Expand' : 'Collapse'"
      >
        <span class="collapse-icon">
          <i
            :class="
              collapsed ? 'bi bi-arrow-bar-right' : 'bi bi-arrow-bar-left'
            "
          ></i>
        </span>
      </button>
    </div>

    <!-- Nav -->
    <nav class="sidebar-nav">
      <!-- Main Section -->
      <transition name="section-reveal">
        <div class="nav-section" v-if="!collapsed">
          <span class="nav-section-label">Main</span>
          <div class="section-line"></div>
        </div>
      </transition>

      <router-link
        v-for="(item, i) in mainNav"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :style="{ '--i': i }"
        :title="collapsed ? item.label : ''"
        @click="$emit('mobileClose')"
      >
        <span class="nav-icon">
          <i :class="item.icon"></i>
          <span class="icon-glow"></span>
        </span>
        <transition name="label-slide">
          <span v-if="!collapsed" class="nav-label">{{ item.label }}</span>
        </transition>
        <transition name="label-slide">
          <span v-if="!collapsed && item.badge" class="nav-badge">
            <span class="badge-dot"></span>{{ item.badge }}
          </span>
        </transition>
        <span class="nav-item-track"></span>
      </router-link>

      <div class="nav-divider">
        <span class="divider-glow"></span>
      </div>

      <!-- Insights Section -->
      <transition name="section-reveal">
        <div class="nav-section" v-if="!collapsed">
          <span class="nav-section-label">Insights</span>
          <div class="section-line"></div>
        </div>
      </transition>

      <router-link
        v-for="(item, i) in insightsNav"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :style="{ '--i': i + mainNav.length }"
        :title="collapsed ? item.label : ''"
        @click="$emit('mobileClose')"
      >
        <span class="nav-icon">
          <i :class="item.icon"></i>
          <span class="icon-glow"></span>
        </span>
        <transition name="label-slide">
          <span v-if="!collapsed" class="nav-label">{{ item.label }}</span>
        </transition>
        <span class="nav-item-track"></span>
      </router-link>

      <div class="nav-divider">
        <span class="divider-glow"></span>
      </div>

      <!-- Monetization Section -->
      <transition name="section-reveal">
        <div class="nav-section" v-if="!collapsed">
          <span class="nav-section-label">Monetization</span>
          <div class="section-line"></div>
        </div>
      </transition>

      <router-link
        to="/membership-plans"
        class="nav-item nav-item-premium"
        :style="{ '--i': mainNav.length + insightsNav.length }"
        :title="collapsed ? 'Membership Plans' : ''"
        @click="$emit('mobileClose')"
      >
        <span class="nav-icon premium-icon">
          <i class="bi bi-crown-fill"></i>
          <span class="icon-glow premium-glow"></span>
        </span>
        <transition name="label-slide">
          <span v-if="!collapsed" class="nav-label">Membership Plans</span>
        </transition>
        <transition name="label-slide">
          <span v-if="!collapsed" class="premium-chip">PRO</span>
        </transition>
        <span class="nav-item-track premium-track"></span>
      </router-link>

      <div class="nav-divider">
        <span class="divider-glow"></span>
      </div>

      <!-- Management Section -->
      <transition name="section-reveal">
        <div class="nav-section" v-if="!collapsed">
          <span class="nav-section-label">Management</span>
          <div class="section-line"></div>
        </div>
      </transition>

      <a
        v-for="(item, i) in mgmtNav"
        :key="item.label"
        href="#"
        class="nav-item nav-item-inactive"
        :style="{ '--i': mainNav.length + insightsNav.length + 1 + i }"
        :title="collapsed ? item.label : ''"
        @click.prevent
      >
        <span class="nav-icon">
          <i :class="item.icon"></i>
        </span>
        <transition name="label-slide">
          <span v-if="!collapsed" class="nav-label">{{ item.label }}</span>
        </transition>
        <transition name="label-slide">
          <span v-if="!collapsed" class="nav-soon">Soon</span>
        </transition>
      </a>
    </nav>

    <!-- Footer -->
    <div class="sidebar-footer">
      <div class="footer-divider"></div>

      <router-link
        to="/about"
        class="nav-item"
        @click="$emit('mobileClose')"
        :title="collapsed ? 'About' : ''"
      >
        <span class="nav-icon">
          <i class="bi bi-info-circle"></i>
          <span class="icon-glow"></span>
        </span>
        <transition name="label-slide">
          <span v-if="!collapsed" class="nav-label">About</span>
        </transition>
        <span class="nav-item-track"></span>
      </router-link>

      <div class="user-card" :class="{ compact: collapsed }">
        <div class="avatar">
          <span class="avatar-letter">A</span>
          <div class="avatar-ring"></div>
          <div class="avatar-status"></div>
        </div>
        <transition name="label-slide">
          <div v-if="!collapsed" class="user-info">
            <span class="user-name">Admin User</span>
            <span class="user-role">
              <span class="role-dot"></span>Super Admin
            </span>
          </div>
        </transition>
        <transition name="label-slide">
          <button v-if="!collapsed" class="user-menu-btn">
            <i class="bi bi-three-dots-vertical"></i>
          </button>
        </transition>
      </div>
    </div>

    <!-- Mobile close -->
    <button class="mobile-close-btn" @click="$emit('mobileClose')">
      <i class="bi bi-x-lg"></i>
    </button>
  </aside>
</template>

<script>
export default {
  name: "SideBar",
  props: {
    collapsed: Boolean,
    mobileOpen: Boolean,
  },
  emits: ["toggle", "mobileClose"],
  data() {
    return {
      mainNav: [
        { to: "/", label: "Dashboard", icon: "bi bi-grid-1x2-fill" },
        { to: "/availability", label: "Availability", icon: "bi bi-map-fill" },
        { to: "/Categories", label: "Categories", icon: "bi bi-tags-fill" },
        {
          to: "/Subcategories",
          label: "Subcategories",
          icon: "bi bi-diagram-3-fill",
        },
        {
          to: "/Activate",
          label: "Activation Center",
          icon: "bi bi-person-check-fill",
          badge: null,
        },
        { to: "/users", label: "Users", icon: "bi bi-people-fill" },
      ],
      insightsNav: [
        { to: "/analytics", label: "Analytics", icon: "bi bi-bar-chart-fill" },
        {
          to: "/reports",
          label: "Reports",
          icon: "bi bi-file-earmark-bar-graph-fill",
        },
      ],
      mgmtNav: [
        { label: "Orders", icon: "bi bi-bag-fill" },
        { label: "Inventory", icon: "bi bi-box-seam-fill" },
        { label: "Delivery", icon: "bi bi-truck" },
      ],
    };
  },
};
</script>

<style scoped>
/* ════════════════════════════════════════════
   PREMIUM SIDEBAR — Savora Admin
   Aesthetic: Warm luxury / refined dark glass
════════════════════════════════════════════ */

/* ── CSS Variables ── */
.sidebar {
  --brand: #c8782a;
  --brand-light: #e09448;
  --brand-glow: rgba(200, 120, 42, 0.22);
  --brand-subtle: rgba(200, 120, 42, 0.08);
  --gold: #d4a843;
  --gold-glow: rgba(212, 168, 67, 0.25);

  --bg-base: rgba(252, 250, 247, 0.92);
  --bg-elevated: rgba(255, 255, 255, 0.85);
  --bg-hover: rgba(200, 120, 42, 0.06);

  --border: rgba(200, 120, 42, 0.12);
  --border-soft: rgba(0, 0, 0, 0.06);

  --text-primary: #1c1914;
  --text-secondary: #5a4e42;
  --text-muted: #a09080;

  --sidebar-w: 260px;
  --sidebar-w-sm: 72px;
  --topbar-h: 68px;
  --ease: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --r-md: 12px;
  --r-lg: 16px;
}

[data-theme="dark"] .sidebar {
  --bg-base: rgba(14, 12, 10, 0.94);
  --bg-elevated: rgba(24, 20, 16, 0.9);
  --bg-hover: rgba(200, 120, 42, 0.1);

  --border: rgba(200, 120, 42, 0.14);
  --border-soft: rgba(255, 255, 255, 0.05);

  --text-primary: #f5ede0;
  --text-secondary: #c4a882;
  --text-muted: #6b5840;
}

/* ── Shell ── */
.sidebar {
  width: var(--sidebar-w);
  height: 100vh;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: relative;
  z-index: 200;
  overflow: hidden;
  transition: width 0.35s var(--ease);

  /* Premium glass morphism */
  background: var(--bg-base);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border-right: 1px solid var(--border);

  box-shadow: 1px 0 0 rgba(255, 255, 255, 0.6) inset,
    0 0 0 0.5px var(--border-soft), 4px 0 32px rgba(0, 0, 0, 0.06),
    12px 0 60px rgba(0, 0, 0, 0.03);
}

[data-theme="dark"] .sidebar {
  box-shadow: 1px 0 0 rgba(255, 255, 255, 0.03) inset,
    4px 0 32px rgba(0, 0, 0, 0.5);
}

.sidebar.collapsed {
  width: var(--sidebar-w-sm);
}

/* ── Ambient Orbs ── */
.ambient-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
.orb-top {
  width: 200px;
  height: 200px;
  top: -80px;
  left: -60px;
  background: radial-gradient(
    circle,
    rgba(200, 120, 42, 0.14) 0%,
    transparent 65%
  );
  animation: orb-drift 8s ease-in-out infinite alternate;
}
.orb-bottom {
  width: 180px;
  height: 180px;
  bottom: 60px;
  right: -70px;
  background: radial-gradient(
    circle,
    rgba(212, 168, 67, 0.1) 0%,
    transparent 65%
  );
  animation: orb-drift 10s ease-in-out infinite alternate-reverse;
}
@keyframes orb-drift {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(12px, 16px) scale(1.08);
  }
}

/* ── Brand ── */
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 16px 14px;
  min-height: var(--topbar-h);
  flex-shrink: 0;
  position: relative;
  z-index: 1;
  border-bottom: 1px solid var(--border);
  background: linear-gradient(135deg, rgba(200, 120, 42, 0.04) 100%);
}

.brand-logo-wrap {
  position: relative;
  flex-shrink: 0;
}
.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 13px;
  overflow: hidden;
  position: relative;
  z-index: 1;
  box-shadow: 0 4px 16px rgba(200, 120, 42, 0.28), 0 1px 4px rgba(0, 0, 0, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
}
.brand-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.brand-logo-ring {
  position: absolute;
  inset: -3px;
  border-radius: 16px;
  border: 1.5px solid rgba(200, 120, 42, 0.35);
  background: transparent;
  animation: ring-pulse 3s ease-in-out infinite;
}
@keyframes ring-pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.03);
  }
}

.brand-name {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}
.brand-title {
  font-family: "Georgia", "Playfair Display", serif;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  white-space: nowrap;
  line-height: 1.2;
  background: linear-gradient(
    135deg,
    var(--text-primary) 0%,
    var(--brand) 120%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.brand-sub {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--text-muted);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 1px;
}
.sub-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--brand);
  flex-shrink: 0;
  animation: dot-blink 2.5s ease-in-out infinite;
}
@keyframes dot-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

/* Collapse button */
.collapse-btn {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  margin-left: auto;
  transition: all 0.25s var(--ease-spring);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
}
.collapse-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--brand-subtle);
  opacity: 0;
  transition: opacity 0.2s;
}
.collapse-btn:hover {
  border-color: var(--brand);
  color: var(--brand);
  transform: scale(1.08);
  box-shadow: 0 0 12px var(--brand-glow);
}
.collapse-btn:hover::before {
  opacity: 1;
}
.collapse-icon {
  position: relative;
  z-index: 1;
  font-size: 0.8rem;
}

/* ── Nav ── */
.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 14px 10px;
  display: flex;
  flex-direction: column;
  gap: 1px;
  position: relative;
  z-index: 1;
  scrollbar-width: thin;
  scrollbar-color: rgba(200, 120, 42, 0.2) transparent;
}
.sidebar-nav::-webkit-scrollbar {
  width: 3px;
}
.sidebar-nav::-webkit-scrollbar-thumb {
  background: rgba(200, 120, 42, 0.25);
  border-radius: 99px;
}

/* Section Labels */
.nav-section {
  padding: 10px 8px 5px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.nav-section-label {
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  white-space: nowrap;
  flex-shrink: 0;
}
.section-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, var(--border), transparent);
}

/* Nav Item */
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: var(--r-md);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.855rem;
  font-weight: 500;
  transition: background 0.22s var(--ease), color 0.22s var(--ease),
    transform 0.22s var(--ease-spring), box-shadow 0.22s var(--ease);
  cursor: pointer;
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  animation: item-in 0.45s var(--ease-spring) both;
  animation-delay: calc(var(--i, 0) * 50ms);
}
@keyframes item-in {
  from {
    opacity: 0;
    transform: translateX(-14px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.nav-item::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: var(--r-md);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent);
  opacity: 0;
  transition: opacity 0.2s;
}
.nav-item:hover::after {
  opacity: 1;
}

.nav-item:hover {
  background: var(--bg-hover);
  color: var(--brand);
  transform: translateX(3px);
}

/* Active state */
.nav-item.router-link-exact-active {
  background: linear-gradient(
    135deg,
    rgba(200, 120, 42, 0.12) 0%,
    rgba(200, 120, 42, 0.06) 100%
  );
  color: var(--brand);
  font-weight: 650;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.5) inset,
    0 2px 8px rgba(200, 120, 42, 0.12);
}
.nav-item.router-link-exact-active .nav-item-track {
  opacity: 1;
  transform: scaleY(1);
}
.nav-item.router-link-exact-active .nav-icon {
  background: rgba(200, 120, 42, 0.14);
  box-shadow: 0 0 12px var(--brand-glow);
}
.nav-item.router-link-exact-active .icon-glow {
  opacity: 1;
}

/* Active indicator track */
.nav-item-track {
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(to bottom, var(--brand-light), var(--brand));
  box-shadow: 0 0 8px var(--brand-glow);
  opacity: 0;
  transform: scaleY(0.4);
  transition: all 0.3s var(--ease-spring);
}

/* Nav Icon */
.nav-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
  flex-shrink: 0;
  transition: all 0.25s var(--ease);
  background: transparent;
  position: relative;
}
.icon-glow {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: radial-gradient(
    circle at center,
    var(--brand-glow),
    transparent 70%
  );
  opacity: 0;
  transition: opacity 0.3s;
}
.nav-item:hover .nav-icon {
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
}
[data-theme="dark"] .nav-item:hover .nav-icon {
  background: rgba(255, 255, 255, 0.06);
}

/* Nav Label */
.nav-label {
  flex: 1;
  letter-spacing: 0.01em;
}

/* Badge */
.nav-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background: linear-gradient(135deg, #e53e3e, #c53030);
  color: #fff;
  font-size: 0.6rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 99px;
  box-shadow: 0 2px 6px rgba(229, 62, 62, 0.4);
  letter-spacing: 0.04em;
}
.badge-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.7);
  animation: badge-pulse 1.8s ease-in-out infinite;
}
@keyframes badge-pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.4);
    opacity: 1;
  }
}

/* Inactive */
.nav-item-inactive {
  opacity: 0.42;
  cursor: not-allowed;
  pointer-events: none;
}

/* Soon chip */
.nav-soon {
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: var(--border);
  color: var(--text-muted);
  padding: 2px 7px;
  border-radius: 6px;
  border: 1px solid var(--border-soft);
}

/* Divider */
.nav-divider {
  height: 1px;
  margin: 10px 4px;
  background: var(--border);
  position: relative;
  overflow: visible;
}
.divider-glow {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 6px;
  background: radial-gradient(
    ellipse,
    rgba(200, 120, 42, 0.3),
    transparent 70%
  );
  border-radius: 50%;
}

/* ── Premium nav item ── */
.nav-item-premium {
  position: relative;
}
.nav-item-premium::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: var(--r-md);
  background: linear-gradient(
    135deg,
    rgba(212, 168, 67, 0.04) 0%,
    rgba(200, 120, 42, 0.04) 100%
  );
  pointer-events: none;
}
.premium-icon {
  color: var(--gold);
}
.premium-glow {
  background: radial-gradient(
    circle at center,
    var(--gold-glow),
    transparent 70%
  );
}
.nav-item-premium:hover .premium-glow,
.nav-item-premium.router-link-exact-active .premium-glow {
  opacity: 1;
}
.premium-track {
  background: linear-gradient(to bottom, #f0c040, #d4a843);
  box-shadow: 0 0 8px var(--gold-glow);
}
.premium-chip {
  font-size: 0.56rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  background: linear-gradient(135deg, #d4a843, #c8782a);
  color: #fff;
  padding: 2px 7px;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(212, 168, 67, 0.35);
}

/* ── Footer ── */
.sidebar-footer {
  padding: 8px 10px 14px;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}
.footer-divider {
  height: 1px;
  background: linear-gradient(
    to right,
    transparent,
    var(--border),
    transparent
  );
  margin-bottom: 10px;
}

/* User Card */
.user-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: var(--r-lg);
  margin-top: 4px;
  cursor: pointer;
  transition: all 0.25s var(--ease);
  border: 1px solid transparent;
  position: relative;
  overflow: hidden;
}
.user-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(200, 120, 42, 0.07) 0%,
    rgba(212, 168, 67, 0.05) 100%
  );
  opacity: 0;
  transition: opacity 0.2s;
}
.user-card:hover {
  border-color: var(--border);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}
.user-card:hover::before {
  opacity: 1;
}
.user-card.compact {
  justify-content: center;
  padding: 8px;
}

/* Avatar */
.avatar {
  position: relative;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.avatar-letter {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-light) 100%);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(200, 120, 42, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  position: relative;
  z-index: 1;
}
.avatar-ring {
  position: absolute;
  inset: -2px;
  border-radius: 14px;
  border: 1.5px solid rgba(200, 120, 42, 0.3);
  animation: ring-pulse 3s ease-in-out infinite;
}
.avatar-status {
  position: absolute;
  bottom: -1px;
  right: -1px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid var(--bg-base);
  z-index: 2;
  box-shadow: 0 0 6px rgba(34, 197, 94, 0.5);
  animation: status-pulse 2s ease-in-out infinite;
}
@keyframes status-pulse {
  0%,
  100% {
    box-shadow: 0 0 4px rgba(34, 197, 94, 0.4);
  }
  50% {
    box-shadow: 0 0 10px rgba(34, 197, 94, 0.7);
  }
}

.user-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.user-name {
  font-size: 0.8125rem;
  font-weight: 650;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-role {
  font-size: 0.67rem;
  color: var(--text-muted);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 4px;
}
.role-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--brand);
  flex-shrink: 0;
}
.user-menu-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 0.875rem;
  cursor: pointer;
  padding: 4px;
  flex-shrink: 0;
  border-radius: 7px;
  transition: all 0.2s;
  position: relative;
  z-index: 1;
}
.user-menu-btn:hover {
  background: var(--bg-hover);
  color: var(--brand);
}

/* ── Mobile close ── */
.mobile-close-btn {
  display: none;
  position: absolute;
  top: 16px;
  right: 14px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 9px;
  width: 30px;
  height: 30px;
  font-size: 0.9rem;
  color: var(--text-secondary);
  cursor: pointer;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  z-index: 10;
}
.mobile-close-btn:hover {
  color: var(--brand);
  border-color: var(--brand);
}

/* ── Transitions ── */
.text-reveal-enter-active,
.text-reveal-leave-active {
  transition: opacity 0.25s var(--ease), transform 0.25s var(--ease);
}
.text-reveal-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}
.text-reveal-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}

.label-slide-enter-active,
.label-slide-leave-active {
  transition: opacity 0.2s var(--ease), transform 0.2s var(--ease);
}
.label-slide-enter-from {
  opacity: 0;
  transform: translateX(-8px);
}
.label-slide-leave-to {
  opacity: 0;
  transform: translateX(-8px);
}

.section-reveal-enter-active,
.section-reveal-leave-active {
  transition: opacity 0.3s var(--ease), transform 0.3s var(--ease);
}
.section-reveal-enter-from {
  opacity: 0;
  transform: translateX(-12px);
}
.section-reveal-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}

/* ── Responsive ── */
@media (max-width: 992px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    transform: translateX(-100%);
    transition: transform 0.35s var(--ease);
    width: var(--sidebar-w) !important;
  }
  .sidebar.mobile-open {
    transform: translateX(0);
    box-shadow: 4px 0 40px rgba(0, 0, 0, 0.18), 20px 0 80px rgba(0, 0, 0, 0.1);
  }
  .mobile-close-btn {
    display: flex;
  }
  .collapse-btn {
    display: none;
  }
}
</style>
