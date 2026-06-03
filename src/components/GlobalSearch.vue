<template>
  <teleport to="body">
    <transition name="search-fade">
      <div
        v-if="store.state.globalSearchOpen"
        class="gsearch-overlay"
        @click.self="store.closeGlobalSearch()"
      >
        <div class="gsearch-panel">
          <div class="gsearch-input-row">
            <i class="bi bi-search gsearch-icon"></i>
            <input
              ref="searchInput"
              v-model="query"
              type="text"
              class="gsearch-input"
              placeholder="Search users, categories, chiefs, reports..."
              @keydown.esc="store.closeGlobalSearch()"
            />
            <span class="gsearch-kbd">ESC</span>
          </div>

          <div class="gsearch-body" v-if="query.length > 0">
            <div v-if="allResults.length === 0" class="gsearch-empty">
              <i
                class="bi bi-search"
                style="
                  font-size: 1.5rem;
                  color: var(--text-muted);
                  margin-bottom: 8px;
                "
              ></i>
              <span>No results found for "{{ query }}"</span>
            </div>

            <template v-for="group in groupedResults" :key="group.type">
              <div class="gsearch-group">
                <div class="gsearch-group-label">
                  <i :class="group.icon"></i> {{ group.type }}
                </div>
                <div
                  v-for="item in group.items"
                  :key="item.id"
                  class="gsearch-result"
                  @click="navigateTo(item)"
                >
                  <div
                    class="gsearch-result-icon"
                    :style="{ background: item.iconBg }"
                  >
                    <i
                      :class="item.icon"
                      :style="{ color: item.iconColor }"
                    ></i>
                  </div>
                  <div class="gsearch-result-info">
                    <span
                      class="gsearch-result-title"
                      v-html="highlight(item.title)"
                    ></span>
                    <span class="gsearch-result-sub">{{ item.subtitle }}</span>
                  </div>
                  <i class="bi bi-arrow-right gsearch-arrow"></i>
                </div>
              </div>
            </template>
          </div>

          <div class="gsearch-body" v-else>
            <div class="gsearch-hints">
              <div class="gsearch-hint-title">Quick Links</div>
              <div
                v-for="link in quickLinks"
                :key="link.to"
                class="gsearch-result"
                @click="goTo(link.to)"
              >
                <div
                  class="gsearch-result-icon"
                  :style="{ background: link.bg }"
                >
                  <i :class="link.icon" :style="{ color: link.color }"></i>
                </div>
                <div class="gsearch-result-info">
                  <span class="gsearch-result-title">{{ link.label }}</span>
                  <span class="gsearch-result-sub">{{ link.desc }}</span>
                </div>
                <i class="bi bi-arrow-right gsearch-arrow"></i>
              </div>
            </div>
          </div>

          <div class="gsearch-footer">
            <span><kbd>↑↓</kbd> Navigate</span>
            <span><kbd>↵</kbd> Open</span>
            <span><kbd>ESC</kbd> Close</span>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script>
import store from "@/store";

export default {
  name: "GlobalSearch",
  data() {
    return {
      store,
      query: "",
      quickLinks: [
        {
          to: "/",
          label: "Dashboard",
          desc: "Overview & analytics",
          icon: "bi bi-grid-1x2-fill",
          bg: "rgba(200,120,42,0.12)",
          color: "var(--brand)",
        },
        {
          to: "/users",
          label: "Users",
          desc: "Manage all users",
          icon: "bi bi-people-fill",
          bg: "rgba(37,99,235,0.10)",
          color: "var(--info)",
        },
        {
          to: "/Categories",
          label: "Categories",
          desc: "Food categories",
          icon: "bi bi-tags-fill",
          bg: "rgba(22,163,74,0.10)",
          color: "var(--success)",
        },
        {
          to: "/Activate",
          label: "Activate Chiefs",
          desc: "Approval workflow",
          icon: "bi bi-person-check-fill",
          bg: "rgba(217,119,6,0.10)",
          color: "var(--warning)",
        },
        {
          to: "/analytics",
          label: "Analytics",
          desc: "Charts & insights",
          icon: "bi bi-bar-chart-fill",
          bg: "rgba(124,58,237,0.10)",
          color: "#7C3AED",
        },
        {
          to: "/reports",
          label: "Reports",
          desc: "Generate & export reports",
          icon: "bi bi-file-earmark-bar-graph",
          bg: "rgba(8,145,178,0.10)",
          color: "#0891B2",
        },
      ],
      searchableItems: [
        // Users
        {
          id: "u1",
          title: "Gordon Ramsay",
          subtitle: "Active Chef",
          type: "Users",
          icon: "bi bi-person-fill",
          iconBg: "rgba(22,163,74,0.10)",
          iconColor: "var(--success)",
          route: "/users",
        },
        {
          id: "u2",
          title: "Julia Childs",
          subtitle: "Pending Chef",
          type: "Users",
          icon: "bi bi-person-fill",
          iconBg: "rgba(217,119,6,0.10)",
          iconColor: "var(--warning)",
          route: "/users",
        },
        {
          id: "u3",
          title: "Jamie Oliver",
          subtitle: "Pending Chef",
          type: "Users",
          icon: "bi bi-person-fill",
          iconBg: "rgba(217,119,6,0.10)",
          iconColor: "var(--warning)",
          route: "/users",
        },
        {
          id: "u4",
          title: "Admin User",
          subtitle: "Administrator",
          type: "Users",
          icon: "bi bi-shield-fill",
          iconBg: "rgba(200,120,42,0.12)",
          iconColor: "var(--brand)",
          route: "/users",
        },
        // Categories
        {
          id: "c1",
          title: "Appetizers",
          subtitle: "Food Category",
          type: "Categories",
          icon: "bi bi-tag-fill",
          iconBg: "rgba(37,99,235,0.10)",
          iconColor: "var(--info)",
          route: "/Categories",
        },
        {
          id: "c2",
          title: "Main Course",
          subtitle: "Food Category",
          type: "Categories",
          icon: "bi bi-tag-fill",
          iconBg: "rgba(37,99,235,0.10)",
          iconColor: "var(--info)",
          route: "/Categories",
        },
        {
          id: "c3",
          title: "Desserts",
          subtitle: "Food Category",
          type: "Categories",
          icon: "bi bi-tag-fill",
          iconBg: "rgba(37,99,235,0.10)",
          iconColor: "var(--info)",
          route: "/Categories",
        },
        // Subcategories
        {
          id: "s1",
          title: "Spicy Wings",
          subtitle: "Subcategory",
          type: "Subcategories",
          icon: "bi bi-diagram-3-fill",
          iconBg: "rgba(200,120,42,0.12)",
          iconColor: "var(--brand)",
          route: "/Subcategories",
        },
        {
          id: "s2",
          title: "Vegan Options",
          subtitle: "Subcategory",
          type: "Subcategories",
          icon: "bi bi-diagram-3-fill",
          iconBg: "rgba(200,120,42,0.12)",
          iconColor: "var(--brand)",
          route: "/Subcategories",
        },
        // Chiefs
        {
          id: "ch1",
          title: "Activate Chiefs",
          subtitle: "Approval workflow",
          type: "Pages",
          icon: "bi bi-person-check-fill",
          iconBg: "rgba(217,119,6,0.10)",
          iconColor: "var(--warning)",
          route: "/Activate",
        },
        // Reports
        {
          id: "r1",
          title: "User Reports",
          subtitle: "Export user data",
          type: "Reports",
          icon: "bi bi-file-earmark-bar-graph",
          iconBg: "rgba(22,163,74,0.10)",
          iconColor: "var(--success)",
          route: "/reports",
        },
        {
          id: "r2",
          title: "Activity Reports",
          subtitle: "System activity logs",
          type: "Reports",
          icon: "bi bi-clock-history",
          iconBg: "rgba(37,99,235,0.10)",
          iconColor: "var(--info)",
          route: "/reports",
        },
        // Settings
        {
          id: "set1",
          title: "Profile Settings",
          subtitle: "Manage your profile",
          type: "Settings",
          icon: "bi bi-person-gear",
          iconBg: "rgba(8,145,178,0.10)",
          iconColor: "#0891B2",
          route: "/settings",
        },
        {
          id: "set2",
          title: "Appearance",
          subtitle: "Theme & display",
          type: "Settings",
          icon: "bi bi-palette-fill",
          iconBg: "rgba(124,58,237,0.10)",
          iconColor: "#7C3AED",
          route: "/settings",
        },
      ],
    };
  },
  computed: {
    allResults() {
      if (!this.query.trim()) return [];
      const q = this.query.toLowerCase();
      return this.searchableItems.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      );
    },
    groupedResults() {
      const groups = {};
      const iconMap = {
        Users: "bi bi-people-fill",
        Categories: "bi bi-tags-fill",
        Subcategories: "bi bi-diagram-3-fill",
        Pages: "bi bi-window-stack",
        Reports: "bi bi-file-earmark-bar-graph",
        Settings: "bi bi-gear-fill",
      };
      this.allResults.forEach((item) => {
        if (!groups[item.type]) {
          groups[item.type] = {
            type: item.type,
            icon: iconMap[item.type] || "bi bi-folder",
            items: [],
          };
        }
        groups[item.type].items.push(item);
      });
      return Object.values(groups);
    },
  },
  watch: {
    "store.state.globalSearchOpen"(open) {
      if (open) {
        this.query = "";
        this.$nextTick(() => {
          this.$refs.searchInput?.focus();
        });
      }
    },
  },
  mounted() {
    window.addEventListener("keydown", this.handleKeydown);
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKeydown);
  },
  methods: {
    handleKeydown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (this.store.state.globalSearchOpen) {
          this.store.closeGlobalSearch();
        } else {
          this.store.openGlobalSearch();
        }
      }
    },
    highlight(text) {
      if (!this.query.trim()) return text;
      const regex = new RegExp(
        `(${this.query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
        "gi"
      );
      return text.replace(regex, '<mark class="gsearch-highlight">$1</mark>');
    },
    navigateTo(item) {
      this.store.closeGlobalSearch();
      this.$router.push(item.route);
    },
    goTo(path) {
      this.store.closeGlobalSearch();
      this.$router.push(path);
    },
  },
};
</script>

<style scoped>
.gsearch-overlay {
  position: fixed;
  inset: 0;
  background: rgba(28, 25, 23, 0.55);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  z-index: 9500;
  padding: 80px 20px 20px;
}

.gsearch-panel {
  background: var(--bg-card);
  border-radius: var(--r-xl);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 620px;
  overflow: hidden;
}

.gsearch-input-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
}

.gsearch-icon {
  font-size: 1.1rem;
  color: var(--brand);
  flex-shrink: 0;
}

.gsearch-input {
  flex: 1;
  border: none;
  background: none;
  outline: none;
  font-size: 1rem;
  font-family: var(--font-body);
  color: var(--text-primary);
}
.gsearch-input::placeholder {
  color: var(--text-muted);
}

.gsearch-kbd {
  font-size: 0.65rem;
  font-weight: 600;
  background: var(--border);
  color: var(--text-muted);
  padding: 3px 8px;
  border-radius: 5px;
  flex-shrink: 0;
}

.gsearch-body {
  max-height: 380px;
  overflow-y: auto;
  padding: 8px;
}

.gsearch-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 16px;
  color: var(--text-muted);
  font-size: 0.875rem;
}

.gsearch-group {
  margin-bottom: 4px;
}

.gsearch-group-label {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 10px 12px 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.gsearch-result {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--r-md);
  cursor: pointer;
  transition: background 0.15s;
}
.gsearch-result:hover {
  background: var(--brand-pale);
}

.gsearch-result-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.gsearch-result-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.gsearch-result-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.gsearch-result-sub {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.gsearch-arrow {
  color: var(--text-muted);
  font-size: 0.8rem;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.15s;
}
.gsearch-result:hover .gsearch-arrow {
  opacity: 1;
}

.gsearch-hints {
  padding: 0;
}
.gsearch-hint-title {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 10px 12px 6px;
}

.gsearch-footer {
  display: flex;
  gap: 16px;
  padding: 10px 20px;
  border-top: 1px solid var(--border);
  font-size: 0.72rem;
  color: var(--text-muted);
}
.gsearch-footer kbd {
  background: var(--border);
  padding: 2px 5px;
  border-radius: 4px;
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 700;
}

:deep(.gsearch-highlight) {
  background: rgba(200, 120, 42, 0.2);
  color: var(--brand);
  padding: 0 1px;
  border-radius: 2px;
}

/* Transitions */
.search-fade-enter-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.search-fade-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.search-fade-enter-from,
.search-fade-leave-to {
  opacity: 0;
}
.search-fade-enter-from .gsearch-panel {
  transform: scale(0.96) translateY(-10px);
}

@media (max-width: 600px) {
  .gsearch-overlay {
    padding: 20px 12px;
  }
  .gsearch-footer {
    display: none;
  }
}
</style>
