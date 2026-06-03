<template>
  <div class="analytics-page">
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">Insights</div>
        <h1 class="page-title">Analytics</h1>
        <p class="page-subtitle">Platform performance metrics and trends.</p>
      </div>
      <div class="header-actions">
        <select class="filter-select" v-model="period">
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
          <option value="1y">Last Year</option>
        </select>
        <button class="btn-ghost" @click="exportAnalytics">
          <i class="bi bi-download"></i> Export
        </button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="stats-grid">
      <div class="stat-card" v-for="k in kpis" :key="k.label">
        <div class="stat-icon" :style="{ background: k.bg, color: k.color }">
          <i :class="k.icon"></i>
        </div>
        <div class="stat-value">{{ k.value }}</div>
        <div class="stat-label">{{ k.label }}</div>
        <span
          class="stat-badge"
          :style="{ background: k.changeBg, color: k.changeColor }"
          ><i :class="k.changeIcon"></i> {{ k.change }}</span
        >
      </div>
    </div>

    <!-- Charts Row 1 -->
    <div class="charts-grid">
      <div class="pcard chart-card">
        <div class="pcard-header"><h5>User Growth</h5></div>
        <div class="pcard-body"><canvas ref="lineChart"></canvas></div>
      </div>
      <div class="pcard chart-card">
        <div class="pcard-header"><h5>Orders by Category</h5></div>
        <div class="pcard-body"><canvas ref="barChart"></canvas></div>
      </div>
    </div>

    <!-- Charts Row 2 -->
    <div class="charts-grid charts-grid-3">
      <div class="pcard chart-card">
        <div class="pcard-header"><h5>Revenue Distribution</h5></div>
        <div class="pcard-body chart-body-sm">
          <canvas ref="pieChart"></canvas>
        </div>
      </div>
      <div class="pcard chart-card" style="grid-column: span 2">
        <div class="pcard-header"><h5>Weekly Activity</h5></div>
        <div class="pcard-body"><canvas ref="areaChart"></canvas></div>
      </div>
    </div>

    <!-- Performance -->
    <div class="pcard">
      <div class="pcard-header"><h5>Performance Metrics</h5></div>
      <div class="pcard-body">
        <div class="perf-grid">
          <div class="perf-item" v-for="m in metrics" :key="m.label">
            <div class="perf-bar-wrap">
              <div
                class="perf-bar"
                :style="{ width: m.value + '%', background: m.color }"
              ></div>
            </div>
            <div class="perf-info">
              <span class="perf-label">{{ m.label }}</span
              ><span class="perf-val">{{ m.value }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import store from "@/store";
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

export default {
  name: "AnalyticsPage",
  data() {
    return {
      store,
      period: "30d",
      charts: [],
      kpis: [
        {
          label: "Total Revenue",
          value: "EGP 48,250",
          icon: "bi bi-currency-dollar",
          bg: "rgba(200,120,42,0.12)",
          color: "var(--brand)",
          change: "+12.5%",
          changeBg: "var(--success-bg)",
          changeColor: "var(--success)",
          changeIcon: "bi bi-arrow-up-short",
        },
        {
          label: "Active Users",
          value: "1,284",
          icon: "bi bi-people-fill",
          bg: "rgba(37,99,235,0.10)",
          color: "var(--info)",
          change: "+8.2%",
          changeBg: "var(--success-bg)",
          changeColor: "var(--success)",
          changeIcon: "bi bi-arrow-up-short",
        },
        {
          label: "Orders",
          value: "3,847",
          icon: "bi bi-bag-fill",
          bg: "rgba(22,163,74,0.10)",
          color: "var(--success)",
          change: "+15.7%",
          changeBg: "var(--success-bg)",
          changeColor: "var(--success)",
          changeIcon: "bi bi-arrow-up-short",
        },
        {
          label: "Avg Rating",
          value: "4.8",
          icon: "bi bi-star-fill",
          bg: "rgba(217,119,6,0.10)",
          color: "var(--warning)",
          change: "+0.2",
          changeBg: "var(--success-bg)",
          changeColor: "var(--success)",
          changeIcon: "bi bi-arrow-up-short",
        },
      ],
      metrics: [
        { label: "Server Uptime", value: 99.8, color: "var(--success)" },
        { label: "API Response Time", value: 85, color: "var(--info)" },
        { label: "Customer Satisfaction", value: 92, color: "var(--brand)" },
        { label: "Order Fulfillment", value: 88, color: "var(--warning)" },
      ],
    };
  },
  mounted() {
    this.$nextTick(() => this.renderCharts());
  },
  beforeUnmount() {
    this.charts.forEach((c) => c.destroy());
  },
  methods: {
    exportAnalytics() {
      store.showToast({
        type: "info",
        title: "Export Started",
        message: "Analytics report is being prepared for download.",
      });
    },
    renderCharts() {
      const style = getComputedStyle(document.documentElement);
      const brand = style.getPropertyValue("--brand").trim() || "#c8782a";
      const brandLight =
        style.getPropertyValue("--brand-light").trim() || "#e8a04a";
      const textMuted =
        style.getPropertyValue("--text-muted").trim() || "#a39d97";
      const gridColor = style.getPropertyValue("--border").trim() || "#eae6df";
      const commonOpts = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              font: { family: "Plus Jakarta Sans", size: 11 },
              color: textMuted,
            },
          },
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: {
              font: { family: "Plus Jakarta Sans", size: 10 },
              color: textMuted,
            },
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              font: { family: "Plus Jakarta Sans", size: 10 },
              color: textMuted,
            },
          },
        },
      };
      const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

      // Line
      this.charts.push(
        new Chart(this.$refs.lineChart, {
          type: "line",
          data: {
            labels,
            datasets: [
              {
                label: "Users",
                data: [320, 410, 500, 580, 720, 890, 1284],
                borderColor: brand,
                backgroundColor: brand + "18",
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: brand,
              },
            ],
          },
          options: {
            ...commonOpts,
            plugins: { ...commonOpts.plugins, legend: { display: false } },
          },
        })
      );

      // Bar
      this.charts.push(
        new Chart(this.$refs.barChart, {
          type: "bar",
          data: {
            labels: [
              "Appetizers",
              "Main Course",
              "Desserts",
              "Beverages",
              "Salads",
              "Soups",
            ],
            datasets: [
              {
                label: "Orders",
                data: [580, 920, 740, 430, 310, 280],
                backgroundColor: [
                  brand + "cc",
                  brandLight + "cc",
                  "#2563eb99",
                  "#16a34a99",
                  "#d9770699",
                  "#7c3aed99",
                ],
                borderRadius: 8,
                maxBarThickness: 40,
              },
            ],
          },
          options: {
            ...commonOpts,
            plugins: { ...commonOpts.plugins, legend: { display: false } },
          },
        })
      );

      // Pie
      this.charts.push(
        new Chart(this.$refs.pieChart, {
          type: "doughnut",
          data: {
            labels: ["Delivery", "Pickup", "Dine-in", "Catering"],
            datasets: [
              {
                data: [45, 25, 20, 10],
                backgroundColor: [brand, brandLight, "#2563eb", "#16a34a"],
                borderWidth: 0,
                spacing: 3,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "65%",
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  font: { family: "Plus Jakarta Sans", size: 11 },
                  color: textMuted,
                  padding: 16,
                  usePointStyle: true,
                  pointStyleWidth: 8,
                },
              },
            },
          },
        })
      );

      // Area
      this.charts.push(
        new Chart(this.$refs.areaChart, {
          type: "line",
          data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [
              {
                label: "Orders",
                data: [120, 180, 150, 220, 280, 350, 310],
                borderColor: brand,
                backgroundColor: brand + "15",
                fill: true,
                tension: 0.4,
              },
              {
                label: "Revenue (K)",
                data: [85, 120, 110, 160, 200, 280, 250],
                borderColor: "#2563eb",
                backgroundColor: "#2563eb10",
                fill: true,
                tension: 0.4,
              },
            ],
          },
          options: commonOpts,
        })
      );
    },
  },
};
</script>

<style scoped>
.analytics-page {
  max-width: 1280px;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}
@media (max-width: 1100px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 500px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}
.charts-grid-3 {
  grid-template-columns: 1fr 2fr;
}
@media (max-width: 900px) {
  .charts-grid,
  .charts-grid-3 {
    grid-template-columns: 1fr;
  }
  .charts-grid-3 .pcard {
    grid-column: span 1 !important;
  }
}
.chart-card .pcard-body {
  height: 300px;
  position: relative;
}
.chart-body-sm {
  height: 280px;
}
.header-actions {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-shrink: 0;
}
@media (max-width: 600px) {
  .header-actions {
    flex-wrap: wrap;
  }
}
.filter-select {
  border: 1.5px solid var(--border);
  background: var(--bg);
  border-radius: var(--r-md);
  padding: 10px 14px;
  font-size: 0.85rem;
  color: var(--text-primary);
  font-family: var(--font-body);
  outline: none;
  cursor: pointer;
}
.filter-select:focus {
  border-color: var(--brand);
}
.perf-grid {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.perf-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.perf-bar-wrap {
  height: 8px;
  background: var(--border);
  border-radius: 99px;
  overflow: hidden;
}
.perf-bar {
  height: 100%;
  border-radius: 99px;
  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}
.perf-info {
  display: flex;
  justify-content: space-between;
}
.perf-label {
  font-size: 0.8rem;
  color: var(--text-secondary);
  font-weight: 500;
}
.perf-val {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-primary);
}
</style>
