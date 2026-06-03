<template>
  <div class="membership-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">Management</div>
        <h1 class="page-title">Membership Plans</h1>
        <p class="page-subtitle">
          Manage subscription tiers, pricing, and subscriber accounts.
        </p>
      </div>
      <div class="header-actions">
        <button class="btn-ghost" @click="refreshAll" :disabled="loading">
          <i class="bi bi-arrow-clockwise me-1" :class="{ spin: loading }"></i>
          Refresh
        </button>
      </div>
    </div>

    <!-- ─── Stats Grid ─────────────────────────────────────────────── -->
    <div class="stats-grid" v-if="!statsLoading">
      <div class="stat-card" v-for="s in statCards" :key="s.label">
        <div class="stat-icon" :style="{ background: s.bg, color: s.color }">
          <i :class="s.icon"></i>
        </div>
        <div class="stat-value">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="stats-grid" v-else>
      <div class="stat-card" v-for="n in 6" :key="n">
        <div
          class="skeleton"
          style="width: 44px; height: 44px; border-radius: 12px"
        ></div>
        <div
          class="skeleton"
          style="height: 28px; width: 80px; margin-top: 10px"
        ></div>
        <div
          class="skeleton"
          style="height: 12px; width: 100px; margin-top: 6px"
        ></div>
      </div>
    </div>

    <!-- ─── Plans Section ──────────────────────────────────────────── -->
    <div class="section-header">
      <div>
        <h2 class="section-title">
          <i class="bi bi-crown-fill me-2" style="color: var(--brand)"></i>
          Subscription Tiers
        </h2>
        <p class="section-sub">
          Click "Edit Plan" to modify a plan's details and pricing.
        </p>
      </div>
    </div>

    <!-- Loading skeleton for plans -->
    <div class="plans-grid" v-if="plansLoading">
      <div class="pcard skeleton-card" v-for="n in 3" :key="n">
        <div
          class="skeleton"
          style="width: 48px; height: 48px; border-radius: 14px"
        ></div>
        <div
          class="skeleton"
          style="height: 20px; width: 100px; margin-top: 12px"
        ></div>
        <div
          class="skeleton"
          style="height: 48px; border-radius: 14px; margin-top: 12px"
        ></div>
        <div
          v-for="f in 4"
          :key="f"
          class="skeleton"
          style="height: 12px; margin-top: 8px; width: 80%"
        ></div>
        <div
          class="skeleton"
          style="height: 40px; border-radius: 12px; margin-top: 16px"
        ></div>
      </div>
    </div>

    <!-- Error state -->
    <div v-else-if="plansError" class="error-state pcard">
      <div class="pcard-body">
        <div class="empty-state">
          <div
            class="empty-state-icon"
            style="background: var(--danger-bg); color: var(--danger)"
          >
            <i class="bi bi-exclamation-triangle-fill"></i>
          </div>
          <h6>Failed to load plans</h6>
          <p>{{ plansError }}</p>
          <button class="btn-brand mt-3" @click="loadPlans">
            <i class="bi bi-arrow-clockwise me-2"></i>Retry
          </button>
        </div>
      </div>
    </div>

    <!-- Plans grid -->
    <div v-else class="plans-grid">
      <PricingCard
        v-for="plan in plans"
        :key="plan.id"
        :plan="plan"
        @edit="openEditModal"
      />
    </div>

    <!-- ─── Subscribers Section ────────────────────────────────────── -->
    <div class="section-header mt-section">
      <div>
        <h2 class="section-title">
          <i class="bi bi-people-fill me-2" style="color: var(--brand)"></i>
          Subscribers
        </h2>
        <p class="section-sub">View and manage all active memberships.</p>
      </div>
    </div>

    <SubscribersTable
      :subscribers="subscribers"
      :loading="subscribersLoading"
      @view="handleView"
      @upgrade="handleUpgrade"
      @downgrade="handleDowngrade"
      @cancel="handleCancel"
    />

    <!-- ─── Edit Modal ─────────────────────────────────────────────── -->
    <EditPlanModal
      :show="showEditModal"
      :plan="selectedPlan"
      @close="showEditModal = false"
      @save="handleSavePlan"
    />

    <!-- ─── Upgrade / Downgrade Modal ─────────────────────────────── -->
    <teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="showChangePlanModal"
          class="modal-backdrop"
          @click.self="showChangePlanModal = false"
        >
          <div class="change-plan-modal">
            <div class="modal-head">
              <h5 class="modal-title" style="margin: 0">
                <i
                  :class="
                    changePlanMode === 'upgrade'
                      ? 'bi bi-arrow-up-circle-fill'
                      : 'bi bi-arrow-down-circle-fill'
                  "
                  :style="{
                    color:
                      changePlanMode === 'upgrade'
                        ? 'var(--success)'
                        : 'var(--warning)',
                    marginRight: '8px',
                  }"
                ></i>
                {{ changePlanMode === "upgrade" ? "Upgrade" : "Downgrade" }}
                Subscription
              </h5>
              <button class="modal-close" @click="showChangePlanModal = false">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
            <div class="modal-body-wrap">
              <p class="change-plan-desc">
                Change <strong>{{ changePlanTarget?.name }}</strong
                >'s current <strong>{{ changePlanTarget?.plan }}</strong> plan
                to:
              </p>
              <div class="plan-options">
                <button
                  v-for="p in availablePlanOptions"
                  :key="p"
                  class="plan-option-btn"
                  :class="`plan-option-${p.toLowerCase()}`"
                  @click="confirmChangePlan(p)"
                >
                  <i :class="planIconMap[p]" class="me-2"></i>{{ p }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- ─── Toast ─────────────────────────────────────────────────── -->
    <transition name="toast-slide">
      <div
        v-if="toast.show"
        class="inline-toast"
        :class="`toast-${toast.type}`"
      >
        <i :class="toast.icon" class="me-2"></i>{{ toast.message }}
      </div>
    </transition>
  </div>
</template>

<script>
import { ref, computed, onMounted } from "vue";
import PricingCard from "@/components/PricingCard.vue";
import EditPlanModal from "@/components/EditPlanModal.vue";
import SubscribersTable from "@/components/SubscribersTable.vue";
import membershipService from "@/services/membershipService.js";

export default {
  name: "MembershipPlans",
  components: { PricingCard, EditPlanModal, SubscribersTable },

  setup() {
    /* ── State ── */
    const plans = ref([]);
    const subscribers = ref([]);
    const stats = ref(null);
    const plansLoading = ref(false);
    const subscribersLoading = ref(false);
    const statsLoading = ref(false);
    const plansError = ref(null);
    const loading = ref(false);

    const showEditModal = ref(false);
    const selectedPlan = ref(null);

    const showChangePlanModal = ref(false);
    const changePlanMode = ref("upgrade");
    const changePlanTarget = ref(null);

    const toast = ref({ show: false, message: "", type: "success", icon: "" });
    let toastTimer = null;

    const planIconMap = {
      Silver: "bi bi-shield-fill",
      Gold: "bi bi-star-fill",
      Platinum: "bi bi-gem",
    };
    const planOrder = ["Silver", "Gold", "Platinum"];

    /* ── Computed ── */
    const statCards = computed(() => {
      if (!stats.value) return [];
      const s = stats.value;
      return [
        {
          label: "Total Subscribers",
          value: s.totalSubscribers,
          icon: "bi bi-people-fill",
          bg: "#fdf3e7",
          color: "var(--brand)",
        },
        {
          label: "Silver Members",
          value: s.silverMembers,
          icon: "bi bi-shield-fill",
          bg: "#f1f5f9",
          color: "#64748b",
        },
        {
          label: "Gold Members",
          value: s.goldMembers,
          icon: "bi bi-star-fill",
          bg: "#fef3c7",
          color: "#d97706",
        },
        {
          label: "Platinum Members",
          value: s.platinumMembers,
          icon: "bi bi-gem",
          bg: "#f5f3ff",
          color: "#9333ea",
        },
        {
          label: "Monthly Revenue",
          value: `$${s.monthlyRevenue.toLocaleString()}`,
          icon: "bi bi-graph-up-arrow",
          bg: "#dcfce7",
          color: "var(--success)",
        },
        {
          label: "Annual Revenue",
          value: `$${s.annualRevenue.toLocaleString()}`,
          icon: "bi bi-cash-stack",
          bg: "#dbeafe",
          color: "var(--info)",
        },
      ];
    });

    const availablePlanOptions = computed(() => {
      if (!changePlanTarget.value) return [];
      const cur = changePlanTarget.value.plan;
      const curIdx = planOrder.indexOf(cur);
      if (changePlanMode.value === "upgrade")
        return planOrder.slice(curIdx + 1);
      return planOrder.slice(0, curIdx);
    });

    /* ── API calls ── */
    async function loadPlans() {
      plansLoading.value = true;
      plansError.value = null;
      try {
        const { data } = await membershipService.getPlans();
        plans.value = data;
      } catch (e) {
        plansError.value = e.message || "Unknown error";
      } finally {
        plansLoading.value = false;
      }
    }

    async function loadSubscribers() {
      subscribersLoading.value = true;
      try {
        const { data } = await membershipService.getSubscribers();
        subscribers.value = data;
      } catch (e) {
        showToast(
          "Failed to load subscribers.",
          "error",
          "bi bi-x-circle-fill"
        );
      } finally {
        subscribersLoading.value = false;
      }
    }

    async function loadStats() {
      statsLoading.value = true;
      try {
        const { data } = await membershipService.getStats();
        stats.value = data;
      } finally {
        statsLoading.value = false;
      }
    }

    async function refreshAll() {
      loading.value = true;
      await Promise.all([loadPlans(), loadSubscribers(), loadStats()]);
      loading.value = false;
    }

    onMounted(() => {
      loadPlans();
      loadSubscribers();
      loadStats();
    });

    /* ── Plan edit ── */
    function openEditModal(plan) {
      selectedPlan.value = { ...plan };
      showEditModal.value = true;
    }

    async function handleSavePlan(updatedPlan) {
      try {
        const { data } = await membershipService.updatePlan(
          updatedPlan.id,
          updatedPlan
        );
        const idx = plans.value.findIndex((p) => p.id === data.id);
        if (idx !== -1) plans.value[idx] = data;
        showEditModal.value = false;
        showToast(
          `${data.name} plan updated successfully.`,
          "success",
          "bi bi-check-circle-fill"
        );
      } catch (e) {
        showToast("Failed to update plan.", "error", "bi bi-x-circle-fill");
      }
    }

    /* ── Subscriber actions ── */
    function handleView(sub) {
      showToast(
        `Viewing ${sub.name}'s profile (demo).`,
        "info",
        "bi bi-info-circle-fill"
      );
    }

    function handleUpgrade(sub) {
      changePlanTarget.value = sub;
      changePlanMode.value = "upgrade";
      showChangePlanModal.value = true;
    }

    function handleDowngrade(sub) {
      changePlanTarget.value = sub;
      changePlanMode.value = "downgrade";
      showChangePlanModal.value = true;
    }

    async function confirmChangePlan(newPlan) {
      const sub = changePlanTarget.value;
      showChangePlanModal.value = false;
      try {
        if (changePlanMode.value === "upgrade") {
          await membershipService.upgradeSubscriber(sub.id, newPlan);
        } else {
          await membershipService.downgradeSubscriber(sub.id, newPlan);
        }
        const idx = subscribers.value.findIndex((s) => s.id === sub.id);
        if (idx !== -1) subscribers.value[idx].plan = newPlan;
        loadStats();
        showToast(
          `${sub.name} moved to ${newPlan} plan.`,
          "success",
          "bi bi-check-circle-fill"
        );
      } catch (e) {
        showToast(
          "Operation failed. Please try again.",
          "error",
          "bi bi-x-circle-fill"
        );
      }
    }

    async function handleCancel(sub) {
      if (!confirm(`Cancel ${sub.name}'s subscription? This cannot be undone.`))
        return;
      try {
        await membershipService.cancelSubscription(sub.id);
        subscribers.value = subscribers.value.filter((s) => s.id !== sub.id);
        loadStats();
        showToast(
          `${sub.name}'s subscription has been cancelled.`,
          "warning",
          "bi bi-x-circle-fill"
        );
      } catch (e) {
        showToast(
          "Failed to cancel subscription.",
          "error",
          "bi bi-x-circle-fill"
        );
      }
    }

    /* ── Toast ── */
    function showToast(
      message,
      type = "success",
      icon = "bi bi-check-circle-fill"
    ) {
      if (toastTimer) clearTimeout(toastTimer);
      toast.value = { show: true, message, type, icon };
      toastTimer = setTimeout(() => (toast.value.show = false), 3500);
    }

    return {
      plans,
      subscribers,
      stats,
      plansLoading,
      subscribersLoading,
      statsLoading,
      plansError,
      loading,
      statCards,
      showEditModal,
      selectedPlan,
      openEditModal,
      handleSavePlan,
      showChangePlanModal,
      changePlanMode,
      changePlanTarget,
      availablePlanOptions,
      confirmChangePlan,
      planIconMap,
      handleView,
      handleUpgrade,
      handleDowngrade,
      handleCancel,
      loadPlans,
      refreshAll,
      toast,
    };
  },
};
</script>

<style scoped>
.membership-page {
  padding: 28px 32px 48px;
  max-width: 1400px;
}

/* ── Section ── */
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.mt-section {
  margin-top: 40px;
}
.section-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--text-primary);
  margin: 0 0 4px;
}
.section-sub {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin: 0;
}

/* ── Stats ── */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 14px;
  margin-bottom: 36px;
}
.stat-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border);
  border-radius: 16px;
  padding: 18px 16px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(28, 25, 23, 0.07);
}
.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  margin-bottom: 10px;
}
.stat-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-primary);
  font-family: var(--font-display);
  line-height: 1;
  margin-bottom: 4px;
}
.stat-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.6px;
}

/* ── Plans Grid ── */
.plans-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 12px;
}
.skeleton-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 0;
  min-height: 420px;
}

/* ── Change Plan Modal ── */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(28, 25, 23, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1060;
  padding: 16px;
}
.change-plan-modal {
  background: var(--bg-card);
  border-radius: 18px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 24px 80px rgba(28, 25, 23, 0.2);
  border: 1.5px solid var(--border);
  overflow: hidden;
}
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--border);
}
.modal-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
}
.modal-close {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text-muted);
  cursor: pointer;
  font-size: 0.78rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.modal-close:hover {
  color: var(--danger);
  border-color: var(--danger);
  background: var(--danger-bg);
}
.modal-body-wrap {
  padding: 20px;
}
.change-plan-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 16px;
}
.plan-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.plan-option-btn {
  width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  border: 1.5px solid var(--border);
  background: var(--bg);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.2s;
}
.plan-option-silver:hover {
  color: #475569;
  border-color: #94a3b8;
  background: #f1f5f9;
}
.plan-option-gold:hover {
  color: #d97706;
  border-color: #f59e0b;
  background: #fef3c7;
}
.plan-option-platinum:hover {
  color: #9333ea;
  border-color: #a855f7;
  background: #f5f3ff;
}

/* ── Inline Toast ── */
.inline-toast {
  position: fixed;
  bottom: 28px;
  right: 28px;
  padding: 13px 20px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  box-shadow: 0 8px 24px rgba(28, 25, 23, 0.15);
  z-index: 2000;
}
.toast-success {
  background: var(--success);
  color: #fff;
}
.toast-error {
  background: var(--danger);
  color: #fff;
}
.toast-warning {
  background: var(--warning);
  color: #fff;
}
.toast-info {
  background: var(--info);
  color: #fff;
}
.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: all 0.3s;
}
.toast-slide-enter-from,
.toast-slide-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

/* ── Spinner ── */
.spin {
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ── Modal Transition ── */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* ── Responsive ── */
@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 900px) {
  .membership-page {
    padding: 20px 16px 40px;
  }
  .plans-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 580px) {
  .plans-grid {
    grid-template-columns: 1fr;
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
