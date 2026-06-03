<template>
  <div class="reports-page">
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">Data</div>
        <h1 class="page-title">Reports</h1>
        <p class="page-subtitle">Generate and export platform reports.</p>
      </div>
      <div class="header-actions">
        <button class="btn-ghost" @click="refreshHistory">
          <i class="bi bi-arrow-clockwise"></i> Refresh
        </button>
      </div>
    </div>

    <!-- Report Types -->
    <div class="report-grid">
      <div
        class="pcard report-card"
        v-for="r in reportTypes"
        :key="r.id"
        @click="selectedReport = r.id"
      >
        <div
          class="report-card-inner"
          :class="{ active: selectedReport === r.id }"
        >
          <div
            class="report-icon"
            :style="{ background: r.bg, color: r.color }"
          >
            <i :class="r.icon"></i>
          </div>
          <h6>{{ r.title }}</h6>
          <p>{{ r.desc }}</p>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="pcard" style="margin-bottom: 16px">
      <div class="pcard-body" style="padding: 16px 20px">
        <div class="filter-row">
          <div class="form-field" style="flex: 1; min-width: 160px">
            <label class="field-label">Date Range</label>
            <select class="field-select" v-model="dateRange">
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">Last Year</option>
              <option value="all">All Time</option>
            </select>
          </div>
          <div class="form-field" style="flex: 1; min-width: 160px">
            <label class="field-label">Format</label>
            <select class="field-select" v-model="exportFormat">
              <option value="csv">CSV</option>
              <option value="excel">Excel</option>
              <option value="pdf">PDF</option>
            </select>
          </div>
          <button
            class="btn-brand"
            style="align-self: flex-end; height: 44px"
            @click="generateReport"
          >
            <i class="bi bi-download"></i> Generate Report
          </button>
        </div>
      </div>
    </div>

    <!-- Preview Table -->
    <div class="pcard">
      <div class="pcard-header">
        <h5>Report Preview — {{ currentReportTitle }}</h5>
        <span class="count-badge">{{ previewData.length }} records</span>
      </div>
      <div class="pcard-body no-pad">
        <div v-if="generating" style="padding: 16px">
          <div v-for="n in 5" :key="n" class="loading-row">
            <div class="skeleton" style="height: 13px; flex: 1"></div>
            <div class="skeleton" style="height: 13px; width: 100px"></div>
            <div class="skeleton" style="height: 13px; width: 80px"></div>
          </div>
        </div>
        <div v-else-if="!previewData.length" class="empty-state">
          <div class="empty-state-icon">
            <i class="bi bi-file-earmark-bar-graph"></i>
          </div>
          <h6>No data available</h6>
          <p>Select a report type and generate to see data.</p>
        </div>
        <div v-else class="table-responsive">
          <table class="premium-table">
            <thead>
              <tr>
                <th v-for="col in previewColumns" :key="col">{{ col }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in previewData" :key="i">
                <td v-for="col in previewColumns" :key="col">{{ row[col] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- History -->
    <div class="pcard" style="margin-top: 16px">
      <div class="pcard-header"><h5>Export History</h5></div>
      <div class="pcard-body no-pad">
        <div class="history-list">
          <div class="history-item" v-for="h in history" :key="h.id">
            <div class="history-icon">
              <i :class="formatIcon(h.format)"></i>
            </div>
            <div class="history-info">
              <span class="history-name">{{ h.name }}</span
              ><span class="history-meta">{{ h.date }} · {{ h.size }}</span>
            </div>
            <button
              class="btn-ghost"
              style="padding: 6px 12px; font-size: 0.78rem"
              @click="redownload(h)"
            >
              <i class="bi bi-download"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import store from "@/store";

export default {
  name: "ReportsPage",
  data() {
    return {
      store,
      selectedReport: "users",
      dateRange: "30d",
      exportFormat: "csv",
      generating: false,
      reportTypes: [
        {
          id: "users",
          title: "User Report",
          desc: "All user accounts and activity",
          icon: "bi bi-people-fill",
          bg: "rgba(37,99,235,0.10)",
          color: "var(--info)",
        },
        {
          id: "activity",
          title: "Activity Report",
          desc: "Platform activity and events",
          icon: "bi bi-clock-history",
          bg: "rgba(200,120,42,0.12)",
          color: "var(--brand)",
        },
        {
          id: "orders",
          title: "Order Report",
          desc: "Orders, revenue, and trends",
          icon: "bi bi-bag-fill",
          bg: "rgba(22,163,74,0.10)",
          color: "var(--success)",
        },
        {
          id: "chiefs",
          title: "Chiefs Report",
          desc: "Chef registrations and status",
          icon: "bi bi-person-check-fill",
          bg: "rgba(217,119,6,0.10)",
          color: "var(--warning)",
        },
      ],
      previewData: [],
      previewColumns: [],
      history: [
        {
          id: 1,
          name: "Users_Report_Nov2024.csv",
          date: "Nov 28, 2024",
          size: "124 KB",
          format: "csv",
        },
        {
          id: 2,
          name: "Activity_Report_Nov2024.pdf",
          date: "Nov 25, 2024",
          size: "2.1 MB",
          format: "pdf",
        },
        {
          id: 3,
          name: "Orders_Report_Oct2024.xlsx",
          date: "Oct 31, 2024",
          size: "890 KB",
          format: "excel",
        },
      ],
    };
  },
  computed: {
    currentReportTitle() {
      return (
        this.reportTypes.find((r) => r.id === this.selectedReport)?.title ||
        "Report"
      );
    },
  },
  methods: {
    async generateReport() {
      this.generating = true;
      await new Promise((r) => setTimeout(r, 800));
      if (this.selectedReport === "users") {
        this.previewColumns = [
          "ID",
          "Name",
          "Email",
          "Role",
          "Status",
          "Joined",
        ];
        this.previewData = [
          {
            ID: 1,
            Name: "Admin User",
            Email: "admin@misschef.com",
            Role: "Admin",
            Status: "Active",
            Joined: "Jan 15, 2024",
          },
          {
            ID: 2,
            Name: "Sarah Manager",
            Email: "sarah@misschef.com",
            Role: "Manager",
            Status: "Active",
            Joined: "Mar 22, 2024",
          },
          {
            ID: 3,
            Name: "Gordon Ramsay",
            Email: "gordon@kitchen.com",
            Role: "Staff",
            Status: "Active",
            Joined: "Nov 10, 2024",
          },
          {
            ID: 4,
            Name: "Julia Childs",
            Email: "julia@frenchcooking.com",
            Role: "Staff",
            Status: "Pending",
            Joined: "Dec 9, 2024",
          },
          {
            ID: 5,
            Name: "Guy Fieri",
            Email: "guy@flavortown.com",
            Role: "Staff",
            Status: "Suspended",
            Joined: "Aug 15, 2024",
          },
        ];
      } else if (this.selectedReport === "activity") {
        this.previewColumns = ["Date", "Event", "User", "Details"];
        this.previewData = [
          {
            Date: "Dec 10",
            Event: "Login",
            User: "Admin",
            Details: "Dashboard access",
          },
          {
            Date: "Dec 10",
            Event: "Create",
            User: "Admin",
            Details: "Added category Desserts",
          },
          {
            Date: "Dec 9",
            Event: "Register",
            User: "Julia Childs",
            Details: "New chef application",
          },
          {
            Date: "Dec 8",
            Event: "Update",
            User: "Admin",
            Details: "Zone Nasr City modified",
          },
        ];
      } else if (this.selectedReport === "orders") {
        this.previewColumns = [
          "Order #",
          "Customer",
          "Items",
          "Total",
          "Status",
          "Date",
        ];
        this.previewData = [
          {
            "Order #": "#1247",
            Customer: "Ahmed M.",
            Items: 3,
            Total: "EGP 450",
            Status: "Delivered",
            Date: "Dec 10",
          },
          {
            "Order #": "#1246",
            Customer: "Sara K.",
            Items: 2,
            Total: "EGP 280",
            Status: "In Progress",
            Date: "Dec 10",
          },
          {
            "Order #": "#1245",
            Customer: "Mohamed A.",
            Items: 5,
            Total: "EGP 720",
            Status: "Delivered",
            Date: "Dec 9",
          },
        ];
      } else {
        this.previewColumns = ["ID", "Name", "Email", "Status", "Applied"];
        this.previewData = [
          {
            ID: 1,
            Name: "Gordon Ramsay",
            Email: "gordon@kitchen.com",
            Status: "Active",
            Applied: "Nov 10, 2024",
          },
          {
            ID: 2,
            Name: "Julia Childs",
            Email: "julia@frenchcooking.com",
            Status: "Pending",
            Applied: "Dec 9, 2024",
          },
        ];
      }
      this.generating = false;
      store.showToast({
        type: "success",
        title: "Report Generated",
        message: `${this.currentReportTitle} is ready.`,
      });
    },
    redownload(h) {
      store.showToast({ type: "info", title: "Downloading", message: h.name });
    },
    refreshHistory() {
      store.showToast({
        type: "info",
        title: "Refreshed",
        message: "Export history has been refreshed.",
      });
    },
    formatIcon(f) {
      return (
        {
          csv: "bi bi-filetype-csv",
          excel: "bi bi-filetype-xlsx",
          pdf: "bi bi-filetype-pdf",
        }[f] || "bi bi-file-earmark"
      );
    },
  },
};
</script>

<style scoped>
.reports-page {
  max-width: 1280px;
}
.report-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 20px;
}
@media (max-width: 900px) {
  .report-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 500px) {
  .report-grid {
    grid-template-columns: 1fr;
  }
}
.report-card {
  cursor: pointer;
  transition: all 0.2s;
}
.report-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
.report-card-inner {
  padding: 20px;
  border-radius: var(--r-lg);
  border: 2px solid transparent;
  transition: border-color 0.2s;
}
.report-card-inner.active {
  border-color: var(--brand);
  background: var(--brand-pale);
}
.report-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  margin-bottom: 12px;
}
.report-card h6 {
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 4px;
}
.report-card p {
  font-size: 0.78rem;
  color: var(--text-secondary);
  margin: 0;
}
.filter-row {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
}
.table-responsive {
  overflow-x: auto;
}
.count-badge {
  background: var(--brand-pale);
  color: var(--brand);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
  margin-left: 8px;
}
.loading-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}
.header-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}
@media (max-width: 600px) {
  .header-actions {
    flex-wrap: wrap;
  }
}
.history-list {
  display: flex;
  flex-direction: column;
}
.history-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--border);
}
.history-item:last-child {
  border-bottom: none;
}
.history-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--r-sm);
  background: var(--brand-pale);
  color: var(--brand);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
}
.history-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.history-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}
.history-meta {
  font-size: 0.75rem;
  color: var(--text-muted);
}
</style>
