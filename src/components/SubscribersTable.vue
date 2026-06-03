<template>
  <div>
    <!-- Filter Bar -->
    <div class="pcard filter-card">
      <div class="pcard-body" style="padding: 14px 20px">
        <div class="filter-row">
          <div class="field-icon-wrap search-wrap">
            <i class="field-icon bi bi-search"></i>
            <input
              class="field-input"
              v-model="searchQ"
              placeholder="Search by name or email..."
            />
          </div>
          <select class="filter-select" v-model="filterPlan">
            <option value="">All Plans</option>
            <option value="Silver">Silver</option>
            <option value="Gold">Gold</option>
            <option value="Platinum">Platinum</option>
          </select>
          <select class="filter-select" v-model="filterStatus">
            <option value="">All Payment Status</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Overdue">Overdue</option>
          </select>
          <span class="results-count">{{ filtered.length }} results</span>
        </div>
      </div>
    </div>

    <!-- Table Card -->
    <div class="pcard">
      <div class="pcard-body no-pad">
        <!-- Loading -->
        <div v-if="loading" style="padding: 16px">
          <div v-for="n in 5" :key="n" class="loading-row">
            <div class="skeleton" style="height: 13px; width: 180px"></div>
            <div class="skeleton" style="height: 13px; flex: 1"></div>
            <div
              class="skeleton"
              style="height: 22px; width: 70px; border-radius: 99px"
            ></div>
          </div>
        </div>

        <!-- Empty -->
        <div v-else-if="!paginated.length" class="empty-state">
          <div class="empty-state-icon"><i class="bi bi-people"></i></div>
          <h6>
            {{
              subscribers.length === 0
                ? "No subscribers yet"
                : "No results found"
            }}
          </h6>
          <p>
            {{
              subscribers.length === 0
                ? "Subscribers will appear here."
                : "Try adjusting your filters."
            }}
          </p>
        </div>

        <!-- Table -->
        <div v-else class="table-responsive">
          <table class="premium-table">
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email</th>
                <th>Current Plan</th>
                <th>Start Date</th>
                <th>Expiry Date</th>
                <th>Payment Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="sub in paginated" :key="sub.id">
                <td>
                  <div class="user-cell">
                    <div class="avatar avatar-sm">{{ initials(sub.name) }}</div>
                    <span class="user-name-text">{{ sub.name }}</span>
                  </div>
                </td>
                <td>
                  <span class="email-text">{{ sub.email }}</span>
                </td>
                <td>
                  <span
                    class="plan-pill"
                    :class="`plan-pill-${sub.plan.toLowerCase()}`"
                  >
                    <i :class="planIcon(sub.plan)" class="me-1"></i>
                    {{ sub.plan }}
                  </span>
                </td>
                <td>
                  <span class="date-text">{{ formatDate(sub.startDate) }}</span>
                </td>
                <td>
                  <span
                    class="date-text"
                    :class="{ 'expiry-soon': isExpiringSoon(sub.expiryDate) }"
                  >
                    {{ formatDate(sub.expiryDate) }}
                    <i
                      v-if="isExpiringSoon(sub.expiryDate)"
                      class="bi bi-exclamation-circle-fill ms-1"
                    ></i>
                  </span>
                </td>
                <td>
                  <span
                    class="badge-pill"
                    :class="paymentClass(sub.paymentStatus)"
                  >
                    <i :class="paymentIcon(sub.paymentStatus)"></i>
                    {{ sub.paymentStatus }}
                  </span>
                </td>
                <td>
                  <div class="action-group">
                    <button
                      class="action-btn"
                      title="View"
                      @click="$emit('view', sub)"
                    >
                      <i class="bi bi-eye"></i>
                    </button>
                    <button
                      class="action-btn action-upgrade"
                      title="Upgrade"
                      @click="$emit('upgrade', sub)"
                      :disabled="sub.plan === 'Platinum'"
                    >
                      <i class="bi bi-arrow-up-circle"></i>
                    </button>
                    <button
                      class="action-btn action-downgrade"
                      title="Downgrade"
                      @click="$emit('downgrade', sub)"
                      :disabled="sub.plan === 'Silver'"
                    >
                      <i class="bi bi-arrow-down-circle"></i>
                    </button>
                    <button
                      class="action-btn action-cancel"
                      title="Cancel Subscription"
                      @click="$emit('cancel', sub)"
                    >
                      <i class="bi bi-x-circle"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination-row" v-if="totalPages > 1">
      <span class="page-info">Page {{ currentPage }} of {{ totalPages }}</span>
      <div class="page-btns">
        <button
          class="page-btn"
          :disabled="currentPage === 1"
          @click="currentPage--"
        >
          <i class="bi bi-chevron-left"></i>
        </button>
        <button
          v-for="p in visiblePages"
          :key="p"
          class="page-btn"
          :class="{ active: p === currentPage }"
          @click="currentPage = p"
        >
          {{ p }}
        </button>
        <button
          class="page-btn"
          :disabled="currentPage === totalPages"
          @click="currentPage++"
        >
          <i class="bi bi-chevron-right"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from "vue";

export default {
  name: "SubscribersTable",
  props: {
    subscribers: { type: Array, default: () => [] },
    loading: Boolean,
  },
  emits: ["view", "upgrade", "downgrade", "cancel"],
  setup(props) {
    const searchQ = ref("");
    const filterPlan = ref("");
    const filterStatus = ref("");
    const currentPage = ref(1);
    const perPage = 8;

    const filtered = computed(() => {
      let list = props.subscribers;
      const q = searchQ.value.toLowerCase();
      if (q)
        list = list.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q)
        );
      if (filterPlan.value)
        list = list.filter((s) => s.plan === filterPlan.value);
      if (filterStatus.value)
        list = list.filter((s) => s.paymentStatus === filterStatus.value);
      return list;
    });

    const totalPages = computed(() =>
      Math.max(1, Math.ceil(filtered.value.length / perPage))
    );

    const paginated = computed(() => {
      const start = (currentPage.value - 1) * perPage;
      return filtered.value.slice(start, start + perPage);
    });

    const visiblePages = computed(() => {
      const pages = [];
      const total = totalPages.value;
      const cur = currentPage.value;
      for (let i = Math.max(1, cur - 2); i <= Math.min(total, cur + 2); i++)
        pages.push(i);
      return pages;
    });

    function initials(name) {
      return name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    }
    function formatDate(d) {
      return new Date(d).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }
    function isExpiringSoon(d) {
      const diff = (new Date(d) - new Date()) / (1000 * 60 * 60 * 24);
      return diff > 0 && diff < 30;
    }
    function planIcon(plan) {
      return (
        {
          Silver: "bi bi-shield-fill",
          Gold: "bi bi-star-fill",
          Platinum: "bi bi-gem",
        }[plan] || "bi bi-circle"
      );
    }
    function paymentClass(s) {
      return (
        {
          Paid: "badge-active",
          Pending: "badge-pending",
          Overdue: "badge-suspended",
        }[s] || ""
      );
    }
    function paymentIcon(s) {
      return (
        {
          Paid: "bi bi-check-circle-fill",
          Pending: "bi bi-clock-fill",
          Overdue: "bi bi-exclamation-circle-fill",
        }[s] || ""
      );
    }

    return {
      searchQ,
      filterPlan,
      filterStatus,
      currentPage,
      filtered,
      totalPages,
      paginated,
      visiblePages,
      initials,
      formatDate,
      isExpiringSoon,
      planIcon,
      paymentClass,
      paymentIcon,
    };
  },
};
</script>

<style scoped>
.filter-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.search-wrap {
  flex: 1;
  min-width: 200px;
}
.filter-select {
  background: var(--bg-input);
  border: 1.5px solid var(--border);
  border-radius: var(--r-md);
  padding: 10px 14px;
  font-size: 0.875rem;
  color: var(--text-primary);
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}
.filter-select:focus {
  border-color: var(--brand);
}
.results-count {
  font-size: 0.8rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.loading-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.avatar-sm {
  width: 32px !important;
  height: 32px !important;
  font-size: 0.72rem !important;
}
.user-name-text {
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--text-primary);
}
.email-text {
  font-size: 0.82rem;
  color: var(--text-secondary);
}
.date-text {
  font-size: 0.82rem;
  color: var(--text-secondary);
}
.expiry-soon {
  color: var(--warning);
  font-weight: 600;
}

.plan-pill {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 99px;
  font-size: 0.72rem;
  font-weight: 700;
}
.plan-pill-silver {
  background: #f1f5f9;
  color: #475569;
}
.plan-pill-gold {
  background: #fef3c7;
  color: #d97706;
}
.plan-pill-platinum {
  background: #f5f3ff;
  color: #9333ea;
}

.action-group {
  display: flex;
  gap: 6px;
}
.action-btn {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text-muted);
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s;
}
.action-btn:hover {
  color: var(--brand);
  border-color: var(--brand);
  background: var(--brand-pale);
}
.action-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.action-upgrade:hover {
  color: var(--success);
  border-color: var(--success);
  background: var(--success-bg);
}
.action-downgrade:hover {
  color: var(--warning);
  border-color: var(--warning);
  background: var(--warning-bg);
}
.action-cancel:hover {
  color: var(--danger);
  border-color: var(--danger);
  background: var(--danger-bg);
}

.pagination-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  flex-wrap: wrap;
  gap: 10px;
}
.page-info {
  font-size: 0.82rem;
  color: var(--text-muted);
}
.page-btns {
  display: flex;
  gap: 6px;
}
.page-btn {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1.5px solid var(--border);
  background: var(--bg-card);
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}
.page-btn:hover {
  border-color: var(--brand);
  color: var(--brand);
}
.page-btn.active {
  background: var(--brand);
  color: #fff;
  border-color: var(--brand);
}
.page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
</style>
