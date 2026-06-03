<template>
  <teleport to="body">
    <div class="toast-container">
      <transition-group name="toast-slide">
        <div
          v-for="toast in store.state.toasts"
          :key="toast.id"
          class="toast-item"
          :class="[`toast-${toast.type}`]"
        >
          <div class="toast-icon">
            <i :class="iconForType(toast.type)"></i>
          </div>
          <div class="toast-content">
            <span class="toast-title" v-if="toast.title">{{
              toast.title
            }}</span>
            <span class="toast-msg">{{ toast.message }}</span>
          </div>
          <button class="toast-close" @click="store.removeToast(toast.id)">
            <i class="bi bi-x"></i>
          </button>
          <div
            class="toast-progress"
            :style="{ animationDuration: (toast.duration || 4000) + 'ms' }"
          ></div>
        </div>
      </transition-group>
    </div>
  </teleport>
</template>

<script>
import store from "@/store";

export default {
  name: "ToastContainer",
  data() {
    return { store };
  },
  methods: {
    iconForType(type) {
      const map = {
        success: "bi bi-check-circle-fill",
        error: "bi bi-x-circle-fill",
        warning: "bi bi-exclamation-triangle-fill",
        info: "bi bi-info-circle-fill",
      };
      return map[type] || map.info;
    },
  },
};
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;
  max-width: 400px;
  width: 100%;
}

.toast-item {
  pointer-events: all;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--r-md);
  background: var(--bg-card);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(12px);
}

.toast-icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.toast-success .toast-icon {
  background: var(--success-bg);
  color: var(--success);
}
.toast-error .toast-icon {
  background: var(--danger-bg);
  color: var(--danger);
}
.toast-warning .toast-icon {
  background: var(--warning-bg);
  color: var(--warning);
}
.toast-info .toast-icon {
  background: var(--info-bg);
  color: var(--info);
}

.toast-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.toast-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--text-primary);
}

.toast-msg {
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.4;
}

.toast-close {
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 1rem;
  cursor: pointer;
  padding: 2px;
  flex-shrink: 0;
  transition: color 0.2s;
}
.toast-close:hover {
  color: var(--text-primary);
}

.toast-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  border-radius: 0 0 var(--r-md) var(--r-md);
  animation: toast-countdown linear forwards;
}

.toast-success .toast-progress {
  background: var(--success);
}
.toast-error .toast-progress {
  background: var(--danger);
}
.toast-warning .toast-progress {
  background: var(--warning);
}
.toast-info .toast-progress {
  background: var(--info);
}

@keyframes toast-countdown {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

/* Transitions */
.toast-slide-enter-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.toast-slide-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.toast-slide-enter-from {
  opacity: 0;
  transform: translateX(80px) scale(0.95);
}
.toast-slide-leave-to {
  opacity: 0;
  transform: translateX(80px) scale(0.95);
}

@media (max-width: 480px) {
  .toast-container {
    right: 12px;
    left: 12px;
    max-width: none;
  }
}
</style>
