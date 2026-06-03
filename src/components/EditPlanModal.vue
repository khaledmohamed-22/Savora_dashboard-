<template>
  <teleport to="body">
    <transition name="modal-fade">
      <div v-if="show" class="modal-backdrop" @click.self="$emit('close')">
        <div class="edit-modal" :class="`modal-${form.tier}`">
          <!-- Header -->
          <div class="modal-head">
            <div class="modal-title-wrap">
              <div class="modal-tier-icon" :class="`icon-${form.tier}`">
                <i :class="tierIcon(form.tier)"></i>
              </div>
              <div>
                <h5 class="modal-title">Edit {{ form.name }} Plan</h5>
                <p class="modal-sub">Update plan details and pricing</p>
              </div>
            </div>
            <button class="modal-close" @click="$emit('close')">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>

          <div class="modal-body-wrap">
            <!-- Plan Name -->
            <div class="field-group">
              <label class="field-label">Plan Name</label>
              <input
                class="field-input"
                v-model="form.name"
                :class="{ 'is-invalid': errors.name }"
                placeholder="e.g. Silver"
              />
              <div v-if="errors.name" class="invalid-msg">
                {{ errors.name }}
              </div>
            </div>

            <!-- Pricing Row -->
            <div class="two-col">
              <div class="field-group">
                <label class="field-label">Monthly Price ($)</label>
                <div class="field-icon-wrap">
                  <i class="field-icon bi bi-currency-dollar"></i>
                  <input
                    class="field-input"
                    type="number"
                    min="0"
                    step="0.01"
                    v-model.number="form.monthlyPrice"
                    :class="{ 'is-invalid': errors.monthlyPrice }"
                    placeholder="9.99"
                  />
                </div>
                <div v-if="errors.monthlyPrice" class="invalid-msg">
                  {{ errors.monthlyPrice }}
                </div>
              </div>
              <div class="field-group">
                <label class="field-label">Annual Price ($)</label>
                <div class="field-icon-wrap">
                  <i class="field-icon bi bi-currency-dollar"></i>
                  <input
                    class="field-input"
                    type="number"
                    min="0"
                    step="0.01"
                    v-model.number="form.annualPrice"
                    :class="{ 'is-invalid': errors.annualPrice }"
                    placeholder="99.99"
                  />
                </div>
                <div v-if="errors.annualPrice" class="invalid-msg">
                  {{ errors.annualPrice }}
                </div>
              </div>
            </div>

            <!-- Description -->
            <div class="field-group">
              <label class="field-label">Description</label>
              <textarea
                class="field-input field-textarea"
                v-model="form.description"
                :class="{ 'is-invalid': errors.description }"
                rows="3"
                placeholder="Short plan description..."
              ></textarea>
              <div v-if="errors.description" class="invalid-msg">
                {{ errors.description }}
              </div>
            </div>

            <!-- Features -->
            <div class="field-group">
              <div class="features-header">
                <label class="field-label mb-0">Features</label>
                <button class="add-feat-btn" @click="addFeature" type="button">
                  <i class="bi bi-plus-lg me-1"></i>Add Feature
                </button>
              </div>
              <div class="features-inputs">
                <div
                  v-for="(feat, idx) in form.features"
                  :key="idx"
                  class="feat-input-row"
                >
                  <span class="feat-num">{{ idx + 1 }}</span>
                  <input
                    class="field-input"
                    v-model="form.features[idx]"
                    :placeholder="`Feature ${idx + 1}`"
                  />
                  <button
                    class="feat-remove"
                    @click="removeFeature(idx)"
                    type="button"
                    v-if="form.features.length > 1"
                  >
                    <i class="bi bi-x"></i>
                  </button>
                </div>
              </div>
              <div v-if="errors.features" class="invalid-msg">
                {{ errors.features }}
              </div>
            </div>

            <!-- Status -->
            <div class="field-group">
              <label class="field-label">Plan Status</label>
              <div class="status-toggle-row">
                <button
                  class="status-btn"
                  :class="{ active: form.status === 'active' }"
                  @click="form.status = 'active'"
                  type="button"
                >
                  <i class="bi bi-check-circle-fill me-2"></i>Active
                </button>
                <button
                  class="status-btn status-btn-inactive"
                  :class="{ active: form.status === 'inactive' }"
                  @click="form.status = 'inactive'"
                  type="button"
                >
                  <i class="bi bi-x-circle-fill me-2"></i>Inactive
                </button>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="modal-foot">
            <button
              class="btn-ghost"
              @click="$emit('close')"
              :disabled="saving"
            >
              Cancel
            </button>
            <button
              class="btn-save"
              :class="`save-${form.tier}`"
              @click="handleSave"
              :disabled="saving"
            >
              <span
                v-if="saving"
                class="spinner-border spinner-border-sm me-2"
              ></span>
              <i v-else class="bi bi-floppy-fill me-2"></i>
              {{ saving ? "Saving..." : "Save Changes" }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script>
import { ref, watch } from "vue";

export default {
  name: "EditPlanModal",
  props: {
    show: Boolean,
    plan: { type: Object, default: null },
  },
  emits: ["close", "save"],
  setup(props, { emit }) {
    const form = ref({
      id: null,
      name: "",
      tier: "silver",
      monthlyPrice: 0,
      annualPrice: 0,
      description: "",
      features: [""],
      status: "active",
    });
    const errors = ref({});
    const saving = ref(false);

    watch(
      () => props.plan,
      (p) => {
        if (p) {
          form.value = {
            ...p,
            features: [...(p.features || [""])],
          };
          errors.value = {};
        }
      },
      { immediate: true }
    );

    function validate() {
      const e = {};
      if (!form.value.name.trim()) e.name = "Plan name is required.";
      if (!form.value.monthlyPrice || form.value.monthlyPrice <= 0)
        e.monthlyPrice = "Enter a valid monthly price.";
      if (!form.value.annualPrice || form.value.annualPrice <= 0)
        e.annualPrice = "Enter a valid annual price.";
      if (form.value.annualPrice >= form.value.monthlyPrice * 12)
        e.annualPrice = "Annual price should be less than 12× monthly.";
      if (!form.value.description.trim())
        e.description = "Description is required.";
      if (form.value.features.some((f) => !f.trim()))
        e.features = "All feature fields must be filled in.";
      errors.value = e;
      return Object.keys(e).length === 0;
    }

    async function handleSave() {
      if (!validate()) return;
      saving.value = true;
      try {
        await new Promise((r) => setTimeout(r, 300)); // simulate async
        emit("save", { ...form.value });
      } finally {
        saving.value = false;
      }
    }

    function addFeature() {
      form.value.features.push("");
    }

    function removeFeature(idx) {
      form.value.features.splice(idx, 1);
    }

    function tierIcon(tier) {
      return {
        silver: "bi bi-shield-fill",
        gold: "bi bi-star-fill",
        platinum: "bi bi-gem",
      }[tier];
    }

    return {
      form,
      errors,
      saving,
      handleSave,
      addFeature,
      removeFeature,
      tierIcon,
    };
  },
};
</script>

<style scoped>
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
.edit-modal {
  background: var(--bg-card);
  border-radius: 20px;
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 24px 80px rgba(28, 25, 23, 0.2);
  border: 1.5px solid var(--border);
  overflow: hidden;
}
.modal-silver {
  border-top: 3px solid #94a3b8;
}
.modal-gold {
  border-top: 3px solid #f59e0b;
}
.modal-platinum {
  border-top: 3px solid #a855f7;
}

/* Head */
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 16px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
.modal-title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}
.modal-tier-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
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
.modal-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 2px;
}
.modal-sub {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin: 0;
}
.modal-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text-muted);
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}
.modal-close:hover {
  color: var(--danger);
  border-color: var(--danger);
  background: var(--danger-bg);
}

/* Body */
.modal-body-wrap {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
}
.field-textarea {
  resize: vertical;
  min-height: 80px;
}
.is-invalid {
  border-color: var(--danger) !important;
}
.invalid-msg {
  font-size: 0.75rem;
  color: var(--danger);
}

/* Features */
.features-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.add-feat-btn {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--brand);
  background: var(--brand-pale);
  border: none;
  border-radius: 8px;
  padding: 4px 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.2s;
}
.add-feat-btn:hover {
  background: var(--brand);
  color: #fff;
}
.features-inputs {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.feat-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.feat-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--brand-pale);
  color: var(--brand);
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.feat-remove {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  flex-shrink: 0;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  transition: all 0.2s;
}
.feat-remove:hover {
  color: var(--danger);
  border-color: var(--danger);
  background: var(--danger-bg);
}

/* Status */
.status-toggle-row {
  display: flex;
  gap: 10px;
}
.status-btn {
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: 1.5px solid var(--border);
  background: var(--bg);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}
.status-btn.active {
  background: var(--success-bg);
  color: var(--success);
  border-color: var(--success);
}
.status-btn-inactive.active {
  background: var(--danger-bg);
  color: var(--danger);
  border-color: var(--danger);
}

/* Footer */
.modal-foot {
  padding: 16px 24px 20px;
  border-top: 1px solid var(--border);
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  flex-shrink: 0;
}
.btn-save {
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.2s;
}
.save-silver {
  background: #64748b;
  color: #fff;
}
.save-silver:hover {
  background: #475569;
}
.save-gold {
  background: #d97706;
  color: #fff;
}
.save-gold:hover {
  background: #b45309;
}
.save-platinum {
  background: #9333ea;
  color: #fff;
}
.save-platinum:hover {
  background: #7c3aed;
}
.btn-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Transition */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: all 0.25s;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-from .edit-modal,
.modal-fade-leave-to .edit-modal {
  transform: scale(0.95) translateY(10px);
}

@media (max-width: 480px) {
  .two-col {
    grid-template-columns: 1fr;
  }
}
</style>
