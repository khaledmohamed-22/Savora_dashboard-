<template>
  <div
    class="pricing-card"
    :class="[
      `tier-${plan.tier}`,
      {
        featured: plan.tier === 'gold',
        'best-value': plan.tier === 'platinum',
      },
    ]"
  >
    <!-- Badge -->
    <div v-if="plan.tier === 'gold'" class="plan-badge popular-badge">
      <i class="bi bi-star-fill me-1"></i> Popular
    </div>
    <div v-if="plan.tier === 'platinum'" class="plan-badge best-badge">
      <i class="bi bi-gem me-1"></i> Best Value
    </div>

    <!-- Header -->
    <div class="card-header-block">
      <div class="tier-icon-wrap" :class="`icon-${plan.tier}`">
        <i :class="tierIcon(plan.tier)"></i>
      </div>
      <div>
        <h3 class="plan-name">{{ plan.name }}</h3>
        <p class="plan-desc">{{ plan.description }}</p>
      </div>
    </div>

    <!-- Price -->
    <div class="plan-price-block">
      <div class="price-main">
        <span class="currency">$</span>
        <span class="price-amount">{{ plan.monthlyPrice.toFixed(2) }}</span>
      </div>
      <span class="price-period">/month</span>
      <div class="price-annual">
        <i class="bi bi-check2-circle me-1"></i>
        ${{ plan.annualPrice.toFixed(2) }}/year (save {{ annualSavings }}%)
      </div>
    </div>

    <!-- Status Badge -->
    <div class="plan-status-row">
      <span
        class="badge-pill"
        :class="plan.status === 'active' ? 'badge-active' : 'badge-suspended'"
      >
        <i
          :class="
            plan.status === 'active'
              ? 'bi bi-check-circle-fill'
              : 'bi bi-x-circle-fill'
          "
        ></i>
        {{ plan.status === "active" ? "Active" : "Inactive" }}
      </span>
    </div>

    <!-- Features -->
    <ul class="features-list">
      <li v-for="(feat, idx) in plan.features" :key="idx" class="feature-item">
        <span class="feat-check"><i class="bi bi-check2"></i></span>
        {{ feat }}
      </li>
    </ul>

    <!-- Action -->
    <button
      class="edit-btn"
      :class="`edit-btn-${plan.tier}`"
      @click="$emit('edit', plan)"
    >
      <i class="bi bi-pencil-square me-2"></i>Edit Plan
    </button>
  </div>
</template>

<script>
export default {
  name: "PricingCard",
  props: {
    plan: {
      type: Object,
      required: true,
    },
  },
  emits: ["edit"],
  computed: {
    annualSavings() {
      const monthly12 = this.plan.monthlyPrice * 12;
      const saved = ((monthly12 - this.plan.annualPrice) / monthly12) * 100;
      return Math.round(saved);
    },
  },
  methods: {
    tierIcon(tier) {
      const icons = {
        silver: "bi bi-shield-fill",
        gold: "bi bi-star-fill",
        platinum: "bi bi-gem",
      };
      return icons[tier] || "bi bi-circle-fill";
    },
  },
};
</script>

<style scoped>
/* ── Base card ── */
.pricing-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border);
  border-radius: 20px;
  padding: 28px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: relative;
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
  overflow: visible;
}
.pricing-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 48px rgba(28, 25, 23, 0.1);
}

/* ── Tier accents ── */
.tier-silver {
  border-top: 3px solid #94a3b8;
}
.tier-gold {
  border-top: 3px solid #f59e0b;
  box-shadow: 0 4px 24px rgba(245, 158, 11, 0.1);
}
.tier-platinum {
  border-top: 3px solid #a855f7;
  box-shadow: 0 4px 24px rgba(168, 85, 247, 0.1);
}

.featured {
  background: linear-gradient(155deg, #fffbeb 0%, #fff 60%);
  border-color: #f59e0b;
}
.best-value {
  background: linear-gradient(155deg, #faf5ff 0%, #fff 60%);
  border-color: #a855f7;
}

/* ── Badges ── */
.plan-badge {
  position: absolute;
  top: -14px;
  right: 20px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 4px 14px;
  border-radius: 99px;
  display: flex;
  align-items: center;
}
.popular-badge {
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
  color: #fff;
  box-shadow: 0 3px 12px rgba(245, 158, 11, 0.4);
}
.best-badge {
  background: linear-gradient(135deg, #a855f7, #c084fc);
  color: #fff;
  box-shadow: 0 3px 12px rgba(168, 85, 247, 0.4);
}

/* ── Header ── */
.card-header-block {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.tier-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
}
.icon-silver {
  background: #f1f5f9;
  color: #64748b;
}
.icon-gold {
  background: #fef3c7;
  color: #d97706;
}
.icon-platinum {
  background: #f5f3ff;
  color: #9333ea;
}

.plan-name {
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--text-primary);
  margin: 0 0 4px;
  font-weight: 700;
}
.plan-desc {
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.5;
}

/* ── Pricing ── */
.plan-price-block {
  background: var(--bg);
  border-radius: 14px;
  padding: 16px 18px;
}
.price-main {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  line-height: 1;
}
.currency {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-secondary);
  padding-bottom: 4px;
}
.price-amount {
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--text-primary);
  font-family: var(--font-display);
}
.price-period {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-top: 2px;
}
.price-annual {
  font-size: 0.76rem;
  color: var(--success);
  margin-top: 6px;
  font-weight: 600;
}

/* ── Status ── */
.plan-status-row {
  display: flex;
}

/* ── Features ── */
.features-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}
.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.5;
}
.feat-check {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--success-bg);
  color: var(--success);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 800;
  flex-shrink: 0;
  margin-top: 1px;
}
.tier-gold .feat-check {
  background: #fef3c7;
  color: #d97706;
}
.tier-platinum .feat-check {
  background: #f5f3ff;
  color: #9333ea;
}

/* ── Button ── */
.edit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 100%;
  padding: 11px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  border: 1.5px solid var(--border-strong);
  background: transparent;
  cursor: pointer;
  transition: all 0.2s var(--ease);
  color: var(--text-secondary);
}
.edit-btn:hover {
  border-color: currentColor;
}
.edit-btn-silver:hover {
  color: #64748b;
  background: #f1f5f9;
  border-color: #94a3b8;
}
.edit-btn-gold:hover {
  color: #d97706;
  background: #fef3c7;
  border-color: #f59e0b;
}
.edit-btn-platinum:hover {
  color: #9333ea;
  background: #f5f3ff;
  border-color: #a855f7;
}
</style>
