<template>
  <teleport to="body">
    <transition name="modal-fade">
      <div v-if="visible" class="confirm-overlay" @click.self="onCancel">
        <div class="confirm-dialog" :class="[`confirm-${type}`]">
          <div class="confirm-icon-wrap">
            <div class="confirm-icon" :class="[`icon-${type}`]">
              <i :class="iconClass"></i>
            </div>
          </div>
          <h4 class="confirm-title">{{ title }}</h4>
          <p class="confirm-message">{{ message }}</p>
          <div class="confirm-actions">
            <button class="btn-ghost" @click="onCancel">
              {{ cancelText }}
            </button>
            <button
              class="btn-brand"
              :class="{ 'btn-danger-solid': type === 'danger' }"
              @click="onConfirm"
            >
              <i v-if="confirmIcon" :class="confirmIcon"></i>
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script>
export default {
  name: "ConfirmDialog",
  props: {
    visible: { type: Boolean, default: false },
    title: { type: String, default: "Confirm Action" },
    message: { type: String, default: "Are you sure you want to proceed?" },
    type: { type: String, default: "warning" }, // warning | danger | info
    confirmText: { type: String, default: "Confirm" },
    cancelText: { type: String, default: "Cancel" },
    confirmIcon: { type: String, default: "" },
  },
  emits: ["confirm", "cancel"],
  computed: {
    iconClass() {
      const map = {
        danger: "bi bi-exclamation-triangle-fill",
        warning: "bi bi-question-circle-fill",
        info: "bi bi-info-circle-fill",
      };
      return map[this.type] || map.warning;
    },
  },
  methods: {
    onConfirm() {
      this.$emit("confirm");
    },
    onCancel() {
      this.$emit("cancel");
    },
  },
};
</script>

<style scoped>
.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(28, 25, 23, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9000;
  padding: 20px;
}

.confirm-dialog {
  background: var(--bg-card);
  border-radius: var(--r-xl);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  padding: 32px 28px 24px;
  max-width: 420px;
  width: 100%;
  text-align: center;
}

.confirm-icon-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}

.confirm-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.icon-danger {
  background: var(--danger-bg);
  color: var(--danger);
}
.icon-warning {
  background: var(--warning-bg);
  color: var(--warning);
}
.icon-info {
  background: var(--info-bg);
  color: var(--info);
}

.confirm-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.confirm-message {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 24px;
}

.confirm-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}
.confirm-actions .btn-ghost,
.confirm-actions .btn-brand {
  flex: 1;
  justify-content: center;
}

.btn-danger-solid {
  background: linear-gradient(
    135deg,
    var(--danger) 0%,
    #ef4444 100%
  ) !important;
  box-shadow: 0 4px 20px rgba(220, 38, 38, 0.28) !important;
}
.btn-danger-solid:hover {
  box-shadow: 0 6px 24px rgba(220, 38, 38, 0.38) !important;
}

/* Transition */
.modal-fade-enter-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.modal-fade-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-from .confirm-dialog {
  transform: scale(0.9) translateY(20px);
}
.modal-fade-leave-to .confirm-dialog {
  transform: scale(0.95);
}
</style>
