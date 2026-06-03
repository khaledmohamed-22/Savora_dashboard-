<template>
  <div class="users-page">
    <!-- ═══════════════════════════════════════════════════ PAGE HEADER -->
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">Management</div>
        <h1 class="page-title">Users</h1>
        <p class="page-subtitle">
          Manage all platform users — customers, chefs, and delivery drivers.
        </p>
      </div>
      <div class="header-actions">
        <button class="btn-ghost" @click="exportUsers">
          <i class="bi bi-download"></i> Export
        </button>
        <button class="btn-brand" @click="openCreateModal">
          <i class="bi bi-plus-lg"></i> Add User
        </button>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════ STATS CARDS -->
    <div class="stats-grid">
      <div class="stat-card" v-for="s in userStats" :key="s.label">
        <div class="stat-icon" :style="{ background: s.bg, color: s.color }">
          <i :class="s.icon"></i>
        </div>
        <div class="stat-value">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>

    <!-- ════════════════════════════════════════════════ FILTER BAR -->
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
          <select class="filter-select" v-model="filterType">
            <option value="">All Users</option>
            <option value="customer">Customers</option>
            <option value="chef">Chefs</option>
            <option value="driver">Drivers</option>
          </select>
          <select class="filter-select" v-model="filterPlan">
            <option value="">All Plans</option>
            <option value="none">No Plan</option>
            <option value="silver">Silver</option>
            <option value="gold">Gold</option>
            <option value="platinum">Platinum</option>
          </select>
          <select class="filter-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
          <div class="bulk-actions" v-if="selectedIds.length">
            <button class="btn-ghost btn-sm" @click="bulkDelete">
              <i class="bi bi-trash"></i> Delete ({{ selectedIds.length }})
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════ TABLE -->
    <div class="pcard">
      <div class="pcard-body no-pad">
        <!-- Loading -->
        <div v-if="loading" style="padding: 16px">
          <div v-for="n in 6" :key="n" class="loading-row">
            <div
              class="skeleton"
              style="width: 20px; height: 20px; border-radius: 4px"
            ></div>
            <div
              class="skeleton"
              style="width: 36px; height: 36px; border-radius: 50%"
            ></div>
            <div class="skeleton" style="height: 13px; flex: 1"></div>
            <div
              class="skeleton"
              style="height: 22px; width: 60px; border-radius: 99px"
            ></div>
            <div
              class="skeleton"
              style="height: 22px; width: 70px; border-radius: 99px"
            ></div>
          </div>
        </div>

        <!-- Empty -->
        <div v-else-if="!paginatedUsers.length" class="empty-state">
          <div class="empty-state-icon"><i class="bi bi-people"></i></div>
          <h6>
            {{ users.length === 0 ? "No users yet" : "No results found" }}
          </h6>
          <p>
            {{
              users.length === 0
                ? "Add your first user to get started."
                : "Try adjusting your filters."
            }}
          </p>
        </div>

        <!-- Table -->
        <div v-else class="table-responsive">
          <table class="premium-table">
            <thead>
              <tr>
                <th style="width: 40px">
                  <input
                    type="checkbox"
                    @change="toggleSelectAll"
                    :checked="allSelected"
                  />
                </th>
                <th @click="sortBy('name')" class="sortable-th">
                  User <i :class="sortIcon('name')"></i>
                </th>
                <th @click="sortBy('email')" class="sortable-th">
                  Email <i :class="sortIcon('email')"></i>
                </th>
                <th>User Type</th>
                <th>Membership Plan</th>
                <th>Status</th>
                <th @click="sortBy('joinedAt')" class="sortable-th">
                  Joined <i :class="sortIcon('joinedAt')"></i>
                </th>
                <th style="text-align: right; padding-right: 20px">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in paginatedUsers" :key="user.id">
                <td>
                  <input
                    type="checkbox"
                    :checked="selectedIds.includes(user.id)"
                    @change="toggleSelect(user.id)"
                  />
                </td>
                <td>
                  <div class="profile-cell">
                    <div class="avatar" :class="avatarClass(user.userType)">
                      {{ getInitials(user.name) }}
                    </div>
                    <span class="profile-name">{{ user.name }}</span>
                  </div>
                </td>
                <td>
                  <span
                    style="font-size: 0.85rem; color: var(--text-secondary)"
                    >{{ user.email }}</span
                  >
                </td>
                <td>
                  <span
                    class="badge-pill"
                    :class="typeBadgeClass(user.userType)"
                  >
                    <i :class="typeIcon(user.userType)"></i>
                    {{ capitalize(user.userType) }}
                  </span>
                </td>
                <td>
                  <span
                    v-if="user.plan && user.plan !== 'none'"
                    class="plan-badge"
                    :class="`plan-${user.plan}`"
                  >
                    <i :class="planIcon(user.plan)"></i>
                    {{ capitalize(user.plan) }}
                  </span>
                  <span v-else class="no-plan">—</span>
                </td>
                <td>
                  <span :class="['badge-pill', statusClass(user.status)]">
                    <i :class="statusIcon(user.status)"></i>
                    {{ capitalize(user.status) }}
                  </span>
                </td>
                <td>
                  <span class="date-text">{{ formatDate(user.joinedAt) }}</span>
                </td>
                <td>
                  <div class="table-actions">
                    <button
                      class="btn-icon-sq edit"
                      @click="viewUser(user)"
                      title="View Details"
                    >
                      <i class="bi bi-eye"></i>
                    </button>
                    <button
                      class="btn-icon-sq edit"
                      @click="editUser(user)"
                      title="Edit"
                    >
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button
                      v-if="user.status === 'active'"
                      class="btn-icon-sq warn"
                      @click="suspendUser(user)"
                      title="Suspend"
                    >
                      <i class="bi bi-pause-fill"></i>
                    </button>
                    <button
                      v-if="user.status === 'suspended'"
                      class="btn-icon-sq success"
                      @click="reactivateUser(user)"
                      title="Reactivate"
                    >
                      <i class="bi bi-arrow-counterclockwise"></i>
                    </button>
                    <button
                      class="btn-icon-sq danger"
                      @click="confirmDelete(user)"
                      title="Delete"
                    >
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <PaginationBar
          :currentPage="page"
          :totalItems="filteredUsers.length"
          :perPage="perPage"
          @page-change="page = $event"
        />
      </div>
    </div>

    <!-- ══════════════════════════════════════════ CREATE / EDIT MODAL -->
    <ModalPanel
      :visible="showModal"
      :title="editingUser ? 'Edit User' : 'Create User'"
      icon="bi bi-person-plus-fill"
      size="lg"
      @close="showModal = false"
    >
      <div class="form-grid-2">
        <div class="form-field">
          <label class="field-label">Full Name</label>
          <input
            class="field-input"
            v-model="form.name"
            placeholder="Full name"
          />
        </div>
        <div class="form-field">
          <label class="field-label">Email</label>
          <input
            class="field-input"
            type="email"
            v-model="form.email"
            placeholder="email@example.com"
          />
        </div>
        <div class="form-field">
          <label class="field-label">Phone</label>
          <input
            class="field-input"
            v-model="form.phone"
            placeholder="+20 100 000 0000"
          />
        </div>
        <div class="form-field">
          <label class="field-label">User Type</label>
          <select class="field-select" v-model="form.userType">
            <option value="customer">Customer</option>
            <option value="chef">Chef</option>
            <option value="driver">Driver</option>
          </select>
        </div>
        <div class="form-field">
          <label class="field-label">Status</label>
          <select class="field-select" v-model="form.status">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
        <div class="form-field">
          <label class="field-label">Membership Plan</label>
          <select class="field-select" v-model="form.plan">
            <option value="none">No Plan</option>
            <option value="silver">Silver</option>
            <option value="gold">Gold</option>
            <option value="platinum">Platinum</option>
          </select>
        </div>

        <!-- Chef-specific fields -->
        <template v-if="form.userType === 'chef'">
          <div class="form-field form-full">
            <div class="form-section-label">Chef Information</div>
          </div>
          <div class="form-field">
            <label class="field-label">Kitchen Name</label>
            <input
              class="field-input"
              v-model="form.kitchenName"
              placeholder="Kitchen name"
            />
          </div>
          <div class="form-field">
            <label class="field-label">Cuisine Type</label>
            <input
              class="field-input"
              v-model="form.cuisineType"
              placeholder="e.g. Italian, Egyptian..."
            />
          </div>
          <div class="form-field">
            <label class="field-label">Region</label>
            <input
              class="field-input"
              v-model="form.region"
              placeholder="City / District"
            />
          </div>
        </template>

        <!-- Driver-specific fields -->
        <template v-if="form.userType === 'driver'">
          <div class="form-field form-full">
            <div class="form-section-label">Driver Information</div>
          </div>
          <div class="form-field">
            <label class="field-label">Region</label>
            <input
              class="field-input"
              v-model="form.region"
              placeholder="Delivery region"
            />
          </div>
          <div class="form-field">
            <label class="field-label">Vehicle Type</label>
            <select class="field-select" v-model="form.vehicleType">
              <option value="Motorcycle">Motorcycle</option>
              <option value="Car">Car</option>
              <option value="Bicycle">Bicycle</option>
              <option value="Van">Van</option>
            </select>
          </div>
          <div class="form-field">
            <label class="field-label">Vehicle Model</label>
            <input
              class="field-input"
              v-model="form.vehicleModel"
              placeholder="e.g. Toyota Corolla 2022"
            />
          </div>
        </template>
      </div>

      <template #footer>
        <button class="btn-ghost" @click="showModal = false">Cancel</button>
        <button class="btn-brand" @click="saveUser">
          <i class="bi bi-check-lg"></i>
          {{ editingUser ? "Save Changes" : "Create User" }}
        </button>
      </template>
    </ModalPanel>

    <!-- ══════════════════════════════════════════════ VIEW DETAILS MODAL -->
    <ModalPanel
      :visible="showViewModal"
      title="User Details"
      icon="bi bi-person-fill"
      size="xl"
      @close="showViewModal = false"
    >
      <div v-if="viewingUser" class="user-detail">
        <!-- Profile header -->
        <div class="detail-header">
          <div
            class="avatar avatar-xl"
            :class="avatarClass(viewingUser.userType)"
          >
            {{ getInitials(viewingUser.name) }}
          </div>
          <div class="detail-header-info">
            <h3 style="margin: 0 0 6px">{{ viewingUser.name }}</h3>
            <p
              style="
                color: var(--text-muted);
                margin: 0 0 8px;
                font-size: 0.875rem;
              "
            >
              {{ viewingUser.email }}
            </p>
            <div
              style="
                display: flex;
                gap: 8px;
                flex-wrap: wrap;
                align-items: center;
              "
            >
              <span
                class="badge-pill"
                :class="typeBadgeClass(viewingUser.userType)"
              >
                <i :class="typeIcon(viewingUser.userType)"></i>
                {{ capitalize(viewingUser.userType) }}
              </span>
              <span :class="['badge-pill', statusClass(viewingUser.status)]">
                <i :class="statusIcon(viewingUser.status)"></i>
                {{ capitalize(viewingUser.status) }}
              </span>
              <span
                v-if="viewingUser.plan && viewingUser.plan !== 'none'"
                class="plan-badge"
                :class="`plan-${viewingUser.plan}`"
              >
                <i :class="planIcon(viewingUser.plan)"></i>
                {{ capitalize(viewingUser.plan) }}
              </span>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <!-- Basic Info -->
        <div class="detail-section-title">
          <i class="bi bi-person-fill"></i> Personal Information
        </div>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">Full Name</span>
            <span class="detail-value">{{ viewingUser.name }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Email</span>
            <span class="detail-value">{{ viewingUser.email }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Phone</span>
            <span class="detail-value">{{ viewingUser.phone || "—" }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Joined Date</span>
            <span class="detail-value">{{
              formatDate(viewingUser.joinedAt)
            }}</span>
          </div>
        </div>

        <!-- ── CUSTOMER ── -->
        <template v-if="viewingUser.userType === 'customer'">
          <div class="divider"></div>
          <div class="detail-section-title">
            <i class="bi bi-bag-fill"></i> Order Statistics
          </div>
          <div class="metrics-grid">
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: var(--brand-pale); color: var(--brand)"
              >
                <i class="bi bi-bag-check-fill"></i>
              </div>
              <div class="metric-value">
                {{ viewingUser.stats?.totalOrders ?? 0 }}
              </div>
              <div class="metric-label">Total Orders</div>
            </div>
            <div class="metric-card metric-highlight">
              <div
                class="metric-icon"
                style="
                  background: rgba(22, 163, 74, 0.12);
                  color: var(--success);
                "
              >
                <i class="bi bi-cash-stack"></i>
              </div>
              <div class="metric-value">
                ${{ (viewingUser.stats?.totalSpent ?? 0).toLocaleString() }}
              </div>
              <div class="metric-label">Total Spent</div>
            </div>
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: var(--info-bg); color: var(--info)"
              >
                <i class="bi bi-clock-history"></i>
              </div>
              <div class="metric-value">
                {{
                  viewingUser.stats?.lastOrderDate
                    ? formatDate(viewingUser.stats.lastOrderDate)
                    : "—"
                }}
              </div>
              <div class="metric-label">Last Order</div>
            </div>
          </div>
        </template>

        <!-- ── CHEF ── -->
        <template v-if="viewingUser.userType === 'chef'">
          <div class="divider"></div>
          <div class="detail-section-title">
            <i class="bi bi-person-workspace"></i> Chef Information
          </div>
          <div class="detail-grid">
            <div class="detail-item">
              <span class="detail-label">Kitchen Name</span>
              <span class="detail-value">{{
                viewingUser.kitchenName || "—"
              }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Cuisine Type</span>
              <span class="detail-value">{{
                viewingUser.cuisineType || "—"
              }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Region</span>
              <span class="detail-value">{{ viewingUser.region || "—" }}</span>
            </div>
          </div>
          <div class="divider"></div>
          <div class="detail-section-title">
            <i class="bi bi-graph-up-arrow"></i> Performance Metrics
          </div>
          <div class="metrics-grid metrics-grid-4">
            <div class="metric-card metric-highlight">
              <div
                class="metric-icon"
                style="
                  background: rgba(22, 163, 74, 0.12);
                  color: var(--success);
                "
              >
                <i class="bi bi-cash-stack"></i>
              </div>
              <div class="metric-value">
                ${{ (viewingUser.stats?.totalRevenue ?? 0).toLocaleString() }}
              </div>
              <div class="metric-label">Total Revenue</div>
            </div>
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: var(--brand-pale); color: var(--brand)"
              >
                <i class="bi bi-bag-check-fill"></i>
              </div>
              <div class="metric-value">
                {{ viewingUser.stats?.totalOrders ?? 0 }}
              </div>
              <div class="metric-label">Orders Cooked</div>
            </div>
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: #fef3c7; color: #d97706"
              >
                <i class="bi bi-star-fill"></i>
              </div>
              <div class="metric-value">
                {{ viewingUser.stats?.rating ?? "—" }}
              </div>
              <div class="metric-label">Avg Rating</div>
            </div>
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: var(--info-bg); color: var(--info)"
              >
                <i class="bi bi-egg-fried"></i>
              </div>
              <div class="metric-value">
                {{ viewingUser.stats?.activeDishes ?? 0 }}
              </div>
              <div class="metric-label">Active Dishes</div>
            </div>
          </div>
          <div class="divider"></div>
          <div class="detail-section-title">
            <i class="bi bi-crown-fill"></i> Membership
          </div>
          <div class="plan-comparison">
            <div
              v-for="p in ['silver', 'gold', 'platinum']"
              :key="p"
              class="plan-option"
              :class="{ 'plan-option-active': viewingUser.plan === p }"
            >
              <span class="plan-badge plan-badge-lg" :class="`plan-${p}`">
                <i :class="planIcon(p)"></i> {{ capitalize(p) }}
              </span>
              <i
                v-if="viewingUser.plan === p"
                class="bi bi-check-circle-fill plan-check"
              ></i>
            </div>
          </div>
        </template>

        <!-- ── DRIVER ── -->
        <template v-if="viewingUser.userType === 'driver'">
          <div class="divider"></div>
          <div class="detail-section-title">
            <i class="bi bi-truck"></i> Delivery Information
          </div>
          <div class="detail-grid">
            <div class="detail-item">
              <span class="detail-label">Region</span>
              <span class="detail-value">{{ viewingUser.region || "—" }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Vehicle Type</span>
              <span class="detail-value">{{
                viewingUser.vehicleType || "—"
              }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Vehicle Model</span>
              <span class="detail-value">{{
                viewingUser.vehicleModel || "—"
              }}</span>
            </div>
          </div>
          <div class="divider"></div>
          <div class="detail-section-title">
            <i class="bi bi-graph-up-arrow"></i> Performance Metrics
          </div>
          <div class="metrics-grid metrics-grid-4">
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: var(--brand-pale); color: var(--brand)"
              >
                <i class="bi bi-box-seam-fill"></i>
              </div>
              <div class="metric-value">
                {{ viewingUser.stats?.totalOrders ?? 0 }}
              </div>
              <div class="metric-label">Orders Delivered</div>
            </div>
            <div class="metric-card metric-highlight">
              <div
                class="metric-icon"
                style="
                  background: rgba(22, 163, 74, 0.12);
                  color: var(--success);
                "
              >
                <i class="bi bi-cash-stack"></i>
              </div>
              <div class="metric-value">
                ${{ (viewingUser.stats?.totalRevenue ?? 0).toLocaleString() }}
              </div>
              <div class="metric-label">Total Revenue</div>
            </div>
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: #fef3c7; color: #d97706"
              >
                <i class="bi bi-star-fill"></i>
              </div>
              <div class="metric-value">
                {{ viewingUser.stats?.rating ?? "—" }}
              </div>
              <div class="metric-label">Avg Rating</div>
            </div>
            <div class="metric-card">
              <div
                class="metric-icon"
                style="background: var(--info-bg); color: var(--info)"
              >
                <i class="bi bi-percent"></i>
              </div>
              <div class="metric-value">
                {{ viewingUser.stats?.completionRate ?? 0 }}%
              </div>
              <div class="metric-label">Completion Rate</div>
            </div>
          </div>
          <div class="divider"></div>
          <div class="detail-section-title">
            <i class="bi bi-crown-fill"></i> Membership
          </div>
          <div class="plan-comparison">
            <div
              v-for="p in ['silver', 'gold', 'platinum']"
              :key="p"
              class="plan-option"
              :class="{ 'plan-option-active': viewingUser.plan === p }"
            >
              <span class="plan-badge plan-badge-lg" :class="`plan-${p}`">
                <i :class="planIcon(p)"></i> {{ capitalize(p) }}
              </span>
              <i
                v-if="viewingUser.plan === p"
                class="bi bi-check-circle-fill plan-check"
              ></i>
            </div>
          </div>
        </template>

        <!-- Activity Log -->
        <div class="divider"></div>
        <h6 class="activity-title">Activity Log</h6>
        <div class="activity-log">
          <div
            class="log-item"
            v-for="log in getUserLogs(viewingUser)"
            :key="log.id"
          >
            <div class="activity-dot" :style="{ background: log.color }"></div>
            <div class="activity-content">
              <span class="activity-text">{{ log.text }}</span>
              <span class="activity-time">{{ log.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </ModalPanel>

    <!-- ══════════════════════════════════════════════════ DELETE CONFIRM -->
    <ConfirmDialog
      :visible="showDeleteConfirm"
      title="Delete User"
      message="This action cannot be undone. The user's data will be permanently removed."
      type="danger"
      confirmText="Delete"
      confirmIcon="bi bi-trash"
      @confirm="doDelete"
      @cancel="showDeleteConfirm = false"
    />
  </div>
</template>

<script>
import store from "@/store";
import ModalPanel from "@/components/ModalPanel.vue";
import ConfirmDialog from "@/components/ConfirmDialog.vue";
import PaginationBar from "@/components/PaginationBar.vue";

/* ────────────────────────────── MOCK DATA ─────────────────────────────── */
const MOCK_USERS = [
  /* ── CUSTOMERS (12) ── */
  {
    id: 101,
    name: "Layla Ibrahim",
    email: "layla.ibrahim@mail.com",
    phone: "+20 100 111 0001",
    userType: "customer",
    status: "active",
    joinedAt: "2024-02-10",
    plan: "none",
    stats: { totalOrders: 34, totalSpent: 820, lastOrderDate: "2025-01-15" },
  },
  {
    id: 102,
    name: "Khaled Mansour",
    email: "khaled.m@mail.com",
    phone: "+20 101 222 0002",
    userType: "customer",
    status: "active",
    joinedAt: "2024-03-22",
    plan: "silver",
    stats: { totalOrders: 58, totalSpent: 1340, lastOrderDate: "2025-01-20" },
  },
  {
    id: 103,
    name: "Sara Youssef",
    email: "sara.y@mail.com",
    phone: "+20 102 333 0003",
    userType: "customer",
    status: "active",
    joinedAt: "2024-04-05",
    plan: "gold",
    stats: { totalOrders: 91, totalSpent: 2670, lastOrderDate: "2025-01-22" },
  },
  {
    id: 104,
    name: "Omar Tarek",
    email: "omar.tarek@mail.com",
    phone: "+20 103 444 0004",
    userType: "customer",
    status: "inactive",
    joinedAt: "2024-05-18",
    plan: "none",
    stats: { totalOrders: 7, totalSpent: 145, lastOrderDate: "2024-08-10" },
  },
  {
    id: 105,
    name: "Mona Gamal",
    email: "mona.gamal@mail.com",
    phone: "+20 104 555 0005",
    userType: "customer",
    status: "active",
    joinedAt: "2024-06-30",
    plan: "platinum",
    stats: { totalOrders: 143, totalSpent: 5810, lastOrderDate: "2025-01-23" },
  },
  {
    id: 106,
    name: "Youssef Adel",
    email: "youssef.adel@mail.com",
    phone: "+20 105 666 0006",
    userType: "customer",
    status: "suspended",
    joinedAt: "2024-07-14",
    plan: "none",
    stats: { totalOrders: 12, totalSpent: 290, lastOrderDate: "2024-11-05" },
  },
  {
    id: 107,
    name: "Hana Walid",
    email: "hana.walid@mail.com",
    phone: "+20 106 777 0007",
    userType: "customer",
    status: "active",
    joinedAt: "2024-08-01",
    plan: "silver",
    stats: { totalOrders: 29, totalSpent: 640, lastOrderDate: "2025-01-18" },
  },
  {
    id: 108,
    name: "Amr Fathy",
    email: "amr.fathy@mail.com",
    phone: "+20 107 888 0008",
    userType: "customer",
    status: "active",
    joinedAt: "2024-09-09",
    plan: "gold",
    stats: { totalOrders: 67, totalSpent: 1990, lastOrderDate: "2025-01-21" },
  },
  {
    id: 109,
    name: "Randa Sobhy",
    email: "randa.s@mail.com",
    phone: "+20 108 999 0009",
    userType: "customer",
    status: "active",
    joinedAt: "2024-10-15",
    plan: "none",
    stats: { totalOrders: 18, totalSpent: 430, lastOrderDate: "2025-01-10" },
  },
  {
    id: 110,
    name: "Tamer Ezzat",
    email: "tamer.e@mail.com",
    phone: "+20 109 000 0010",
    userType: "customer",
    status: "inactive",
    joinedAt: "2024-11-20",
    plan: "silver",
    stats: { totalOrders: 4, totalSpent: 95, lastOrderDate: "2024-12-20" },
  },
  {
    id: 111,
    name: "Dina Samir",
    email: "dina.samir@mail.com",
    phone: "+20 110 111 0011",
    userType: "customer",
    status: "active",
    joinedAt: "2024-12-01",
    plan: "platinum",
    stats: { totalOrders: 22, totalSpent: 870, lastOrderDate: "2025-01-22" },
  },
  {
    id: 112,
    name: "Wael Abdou",
    email: "wael.abdou@mail.com",
    phone: "+20 111 222 0012",
    userType: "customer",
    status: "active",
    joinedAt: "2025-01-02",
    plan: "none",
    stats: { totalOrders: 3, totalSpent: 72, lastOrderDate: "2025-01-15" },
  },

  /* ── CHEFS (12) ── */
  {
    id: 201,
    name: "Gordon Ramsay",
    email: "gordon@kitchen.com",
    phone: "+20 120 111 0001",
    userType: "chef",
    status: "active",
    joinedAt: "2024-01-15",
    plan: "platinum",
    kitchenName: "Hell's Kitchen Cairo",
    cuisineType: "European / Fusion",
    region: "Cairo – Downtown",
    stats: {
      totalRevenue: 48200,
      totalOrders: 892,
      rating: 4.9,
      activeDishes: 24,
    },
  },
  {
    id: 202,
    name: "Julia Childs",
    email: "julia@frenchcooking.com",
    phone: "+20 120 222 0002",
    userType: "chef",
    status: "active",
    joinedAt: "2024-02-20",
    plan: "gold",
    kitchenName: "La Maison Julia",
    cuisineType: "French",
    region: "Alexandria – Smouha",
    stats: {
      totalRevenue: 29100,
      totalOrders: 541,
      rating: 4.8,
      activeDishes: 18,
    },
  },
  {
    id: 203,
    name: "Guy Fieri",
    email: "guy@flavortown.com",
    phone: "+20 120 333 0003",
    userType: "chef",
    status: "suspended",
    joinedAt: "2024-03-10",
    plan: "silver",
    kitchenName: "Flavour Town Grill",
    cuisineType: "American BBQ",
    region: "Giza – Dokki",
    stats: {
      totalRevenue: 14300,
      totalOrders: 280,
      rating: 4.1,
      activeDishes: 9,
    },
  },
  {
    id: 204,
    name: "Nobu Matsuhisa",
    email: "nobu@nobu.com",
    phone: "+20 120 444 0004",
    userType: "chef",
    status: "active",
    joinedAt: "2024-04-05",
    plan: "platinum",
    kitchenName: "Nobu by the Nile",
    cuisineType: "Japanese / Peruvian",
    region: "Cairo – Zamalek",
    stats: {
      totalRevenue: 61500,
      totalOrders: 1104,
      rating: 4.95,
      activeDishes: 31,
    },
  },
  {
    id: 205,
    name: "Jamie Oliver",
    email: "jamie@simple.com",
    phone: "+20 120 555 0005",
    userType: "chef",
    status: "active",
    joinedAt: "2024-05-18",
    plan: "gold",
    kitchenName: "Jamie's Italian Alex",
    cuisineType: "Italian",
    region: "Alexandria – Sidi Bishr",
    stats: {
      totalRevenue: 22800,
      totalOrders: 415,
      rating: 4.7,
      activeDishes: 21,
    },
  },
  {
    id: 206,
    name: "Ina Garten",
    email: "ina@contessa.com",
    phone: "+20 120 666 0006",
    userType: "chef",
    status: "active",
    joinedAt: "2024-06-01",
    plan: "silver",
    kitchenName: "Barefoot Contessa Home",
    cuisineType: "American Comfort",
    region: "Cairo – Maadi",
    stats: {
      totalRevenue: 11200,
      totalOrders: 224,
      rating: 4.6,
      activeDishes: 15,
    },
  },
  {
    id: 207,
    name: "Martha Stewart",
    email: "martha@ms.com",
    phone: "+20 120 777 0007",
    userType: "chef",
    status: "active",
    joinedAt: "2024-07-12",
    plan: "platinum",
    kitchenName: "Martha's Entertaining",
    cuisineType: "American Fine Dining",
    region: "Cairo – Heliopolis",
    stats: {
      totalRevenue: 38900,
      totalOrders: 673,
      rating: 4.85,
      activeDishes: 28,
    },
  },
  {
    id: 208,
    name: "Anthony Bourdain",
    email: "anthony@noshoes.com",
    phone: "+20 120 888 0008",
    userType: "chef",
    status: "inactive",
    joinedAt: "2024-08-20",
    plan: "none",
    kitchenName: "No Reservations Kitchen",
    cuisineType: "World Street Food",
    region: "Cairo – Mohandessin",
    stats: {
      totalRevenue: 4200,
      totalOrders: 88,
      rating: 4.4,
      activeDishes: 7,
    },
  },
  {
    id: 209,
    name: "Heston Blumenthal",
    email: "heston@fat.com",
    phone: "+20 120 999 0009",
    userType: "chef",
    status: "active",
    joinedAt: "2024-09-08",
    plan: "platinum",
    kitchenName: "Fat Duck Cairo",
    cuisineType: "Molecular Gastronomy",
    region: "Giza – Sheikh Zayed",
    stats: {
      totalRevenue: 55100,
      totalOrders: 801,
      rating: 4.92,
      activeDishes: 19,
    },
  },
  {
    id: 210,
    name: "Yotam Ottolenghi",
    email: "yotam@otto.com",
    phone: "+20 120 010 0010",
    userType: "chef",
    status: "active",
    joinedAt: "2024-10-14",
    plan: "gold",
    kitchenName: "Ottolenghi Alex",
    cuisineType: "Middle Eastern",
    region: "Alexandria – Montaza",
    stats: {
      totalRevenue: 18700,
      totalOrders: 362,
      rating: 4.75,
      activeDishes: 22,
    },
  },
  {
    id: 211,
    name: "Nigella Lawson",
    email: "nigella@domestic.com",
    phone: "+20 120 011 0011",
    userType: "chef",
    status: "active",
    joinedAt: "2024-11-05",
    plan: "silver",
    kitchenName: "Domestic Goddess Eats",
    cuisineType: "British Home Cooking",
    region: "Cairo – New Cairo",
    stats: {
      totalRevenue: 9800,
      totalOrders: 195,
      rating: 4.5,
      activeDishes: 13,
    },
  },
  {
    id: 212,
    name: "René Redzepi",
    email: "rene@noma.com",
    phone: "+20 120 012 0012",
    userType: "chef",
    status: "active",
    joinedAt: "2024-12-01",
    plan: "platinum",
    kitchenName: "Noma Pop-up Cairo",
    cuisineType: "New Nordic",
    region: "Cairo – 5th Settlement",
    stats: {
      totalRevenue: 31400,
      totalOrders: 488,
      rating: 4.88,
      activeDishes: 16,
    },
  },

  /* ── DRIVERS (12) ── */
  {
    id: 301,
    name: "Ahmed Hassan",
    email: "ahmed.h@mail.com",
    phone: "+20 130 111 0001",
    userType: "driver",
    status: "active",
    joinedAt: "2024-01-20",
    plan: "silver",
    region: "Cairo – Nasr City",
    vehicleType: "Motorcycle",
    vehicleModel: "Yamaha NMAX 155",
    stats: {
      totalOrders: 1204,
      totalRevenue: 18060,
      rating: 4.9,
      completionRate: 98,
    },
  },
  {
    id: 302,
    name: "Karim Nasser",
    email: "karim.n@mail.com",
    phone: "+20 130 222 0002",
    userType: "driver",
    status: "active",
    joinedAt: "2024-02-14",
    plan: "gold",
    region: "Giza – 6th October",
    vehicleType: "Car",
    vehicleModel: "Toyota Corolla 2022",
    stats: {
      totalOrders: 876,
      totalRevenue: 13140,
      rating: 4.8,
      completionRate: 97,
    },
  },
  {
    id: 303,
    name: "Sherif Hossam",
    email: "sherif.h@mail.com",
    phone: "+20 130 333 0003",
    userType: "driver",
    status: "active",
    joinedAt: "2024-03-08",
    plan: "none",
    region: "Alexandria – Miami",
    vehicleType: "Bicycle",
    vehicleModel: "Trek FX3",
    stats: {
      totalOrders: 412,
      totalRevenue: 4944,
      rating: 4.3,
      completionRate: 92,
    },
  },
  {
    id: 304,
    name: "Mahmoud Ali",
    email: "mahmoud.ali@mail.com",
    phone: "+20 130 444 0004",
    userType: "driver",
    status: "suspended",
    joinedAt: "2024-04-22",
    plan: "none",
    region: "Cairo – Maadi",
    vehicleType: "Motorcycle",
    vehicleModel: "Honda CB150R",
    stats: {
      totalOrders: 234,
      totalRevenue: 3510,
      rating: 3.9,
      completionRate: 85,
    },
  },
  {
    id: 305,
    name: "Samy Tawfik",
    email: "samy.t@mail.com",
    phone: "+20 130 555 0005",
    userType: "driver",
    status: "active",
    joinedAt: "2024-05-30",
    plan: "silver",
    region: "Cairo – Heliopolis",
    vehicleType: "Motorcycle",
    vehicleModel: "Suzuki GSX 150",
    stats: {
      totalOrders: 988,
      totalRevenue: 14820,
      rating: 4.7,
      completionRate: 96,
    },
  },
  {
    id: 306,
    name: "Bassem Nagy",
    email: "bassem.n@mail.com",
    phone: "+20 130 666 0006",
    userType: "driver",
    status: "active",
    joinedAt: "2024-06-18",
    plan: "platinum",
    region: "Cairo – Zamalek",
    vehicleType: "Car",
    vehicleModel: "Hyundai Accent 2023",
    stats: {
      totalOrders: 1521,
      totalRevenue: 22815,
      rating: 4.95,
      completionRate: 99,
    },
  },
  {
    id: 307,
    name: "Ziad Hamdy",
    email: "ziad.h@mail.com",
    phone: "+20 130 777 0007",
    userType: "driver",
    status: "active",
    joinedAt: "2024-07-05",
    plan: "gold",
    region: "Giza – Dokki",
    vehicleType: "Motorcycle",
    vehicleModel: "Kymco Agility 125",
    stats: {
      totalOrders: 740,
      totalRevenue: 11100,
      rating: 4.6,
      completionRate: 95,
    },
  },
  {
    id: 308,
    name: "Essam Lotfy",
    email: "essam.l@mail.com",
    phone: "+20 130 888 0008",
    userType: "driver",
    status: "inactive",
    joinedAt: "2024-08-11",
    plan: "none",
    region: "Cairo – Mohandessin",
    vehicleType: "Bicycle",
    vehicleModel: "Decathlon Rockrider",
    stats: {
      totalOrders: 101,
      totalRevenue: 1212,
      rating: 4.1,
      completionRate: 88,
    },
  },
  {
    id: 309,
    name: "Ghada Ramzy",
    email: "ghada.r@mail.com",
    phone: "+20 130 999 0009",
    userType: "driver",
    status: "active",
    joinedAt: "2024-09-25",
    plan: "silver",
    region: "Cairo – New Cairo",
    vehicleType: "Car",
    vehicleModel: "Kia Picanto 2021",
    stats: {
      totalOrders: 654,
      totalRevenue: 9810,
      rating: 4.75,
      completionRate: 97,
    },
  },
  {
    id: 310,
    name: "Ibrahim Fawzy",
    email: "ibrahim.f@mail.com",
    phone: "+20 130 010 0010",
    userType: "driver",
    status: "active",
    joinedAt: "2024-10-19",
    plan: "gold",
    region: "Alexandria – Sidi Gaber",
    vehicleType: "Motorcycle",
    vehicleModel: "Yamaha MT-07",
    stats: {
      totalOrders: 532,
      totalRevenue: 7980,
      rating: 4.8,
      completionRate: 96,
    },
  },
  {
    id: 311,
    name: "Mariam Khairy",
    email: "mariam.k@mail.com",
    phone: "+20 130 011 0011",
    userType: "driver",
    status: "active",
    joinedAt: "2024-11-14",
    plan: "silver",
    region: "Giza – Sheikh Zayed",
    vehicleType: "Car",
    vehicleModel: "Nissan Sunny 2020",
    stats: {
      totalOrders: 398,
      totalRevenue: 5970,
      rating: 4.65,
      completionRate: 94,
    },
  },
  {
    id: 312,
    name: "Hossam Fouad",
    email: "hossam.f@mail.com",
    phone: "+20 130 012 0012",
    userType: "driver",
    status: "active",
    joinedAt: "2024-12-07",
    plan: "platinum",
    region: "Cairo – 5th Settlement",
    vehicleType: "Van",
    vehicleModel: "Ford Transit 2022",
    stats: {
      totalOrders: 287,
      totalRevenue: 8610,
      rating: 4.85,
      completionRate: 98,
    },
  },
];

export default {
  name: "UsersPage",
  components: { ModalPanel, ConfirmDialog, PaginationBar },

  data() {
    return {
      store,
      loading: true,
      searchQ: "",
      filterType: "",
      filterPlan: "",
      filterStatus: "",
      page: 1,
      perPage: 10,
      sortField: "name",
      sortDir: "asc",
      selectedIds: [],

      showModal: false,
      showViewModal: false,
      showDeleteConfirm: false,

      editingUser: null,
      viewingUser: null,
      deletingUser: null,

      form: {
        name: "",
        email: "",
        phone: "",
        userType: "customer",
        status: "active",
        plan: "none",
        kitchenName: "",
        cuisineType: "",
        region: "",
        vehicleType: "Motorcycle",
        vehicleModel: "",
      },
      users: [],
    };
  },

  computed: {
    userStats() {
      const u = this.users;
      return [
        {
          label: "Total Users",
          value: u.length,
          icon: "bi bi-people-fill",
          bg: "rgba(200,120,42,0.12)",
          color: "var(--brand)",
        },
        {
          label: "Customers",
          value: u.filter((x) => x.userType === "customer").length,
          icon: "bi bi-person-fill",
          bg: "rgba(37,99,235,0.10)",
          color: "var(--info)",
        },
        {
          label: "Chefs",
          value: u.filter((x) => x.userType === "chef").length,
          icon: "bi bi-person-workspace",
          bg: "rgba(200,120,42,0.10)",
          color: "var(--brand)",
        },
        {
          label: "Drivers",
          value: u.filter((x) => x.userType === "driver").length,
          icon: "bi bi-truck",
          bg: "rgba(168,85,247,0.10)",
          color: "#9333ea",
        },
        {
          label: "Active Users",
          value: u.filter((x) => x.status === "active").length,
          icon: "bi bi-check-circle-fill",
          bg: "rgba(22,163,74,0.10)",
          color: "var(--success)",
        },
        {
          label: "Suspended Users",
          value: u.filter((x) => x.status === "suspended").length,
          icon: "bi bi-slash-circle-fill",
          bg: "rgba(220,38,38,0.10)",
          color: "var(--danger)",
        },
      ];
    },

    filteredUsers() {
      let result = this.users.filter((u) => {
        const q = this.searchQ.toLowerCase();
        const matchSearch =
          !q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q);
        const matchType = !this.filterType || u.userType === this.filterType;
        const matchPlan =
          !this.filterPlan ||
          (this.filterPlan === "none"
            ? !u.plan || u.plan === "none"
            : u.plan === this.filterPlan);
        const matchStatus =
          !this.filterStatus || u.status === this.filterStatus;
        return matchSearch && matchType && matchPlan && matchStatus;
      });
      result.sort((a, b) => {
        const va = a[this.sortField] || "";
        const vb = b[this.sortField] || "";
        return this.sortDir === "asc"
          ? va.localeCompare(vb)
          : vb.localeCompare(va);
      });
      return result;
    },

    paginatedUsers() {
      const start = (this.page - 1) * this.perPage;
      return this.filteredUsers.slice(start, start + this.perPage);
    },

    allSelected() {
      return (
        this.paginatedUsers.length > 0 &&
        this.paginatedUsers.every((u) => this.selectedIds.includes(u.id))
      );
    },
  },

  mounted() {
    this.loadUsers();
  },

  methods: {
    async loadUsers() {
      this.loading = true;
      await new Promise((r) => setTimeout(r, 500));
      this.users = MOCK_USERS.map((u) => ({ ...u }));
      this.loading = false;
    },

    /* ── CRUD ── */
    openCreateModal() {
      this.editingUser = null;
      this.form = {
        name: "",
        email: "",
        phone: "",
        userType: "customer",
        status: "active",
        plan: "none",
        kitchenName: "",
        cuisineType: "",
        region: "",
        vehicleType: "Motorcycle",
        vehicleModel: "",
      };
      this.showModal = true;
    },

    editUser(user) {
      this.editingUser = user;
      this.form = {
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        userType: user.userType,
        status: user.status,
        plan: user.plan || "none",
        kitchenName: user.kitchenName || "",
        cuisineType: user.cuisineType || "",
        region: user.region || "",
        vehicleType: user.vehicleType || "Motorcycle",
        vehicleModel: user.vehicleModel || "",
      };
      this.showModal = true;
    },

    viewUser(user) {
      this.viewingUser = user;
      this.showViewModal = true;
    },

    saveUser() {
      const payload = { ...this.form };
      if (this.editingUser) {
        Object.assign(this.editingUser, payload);
        store.showToast({
          type: "success",
          title: "User Updated",
          message: `${payload.name} has been updated.`,
        });
      } else {
        this.users.push({
          id: Date.now(),
          ...payload,
          joinedAt: new Date().toISOString().split("T")[0],
          stats: {},
        });
        store.showToast({
          type: "success",
          title: "User Created",
          message: `${payload.name} has been added.`,
        });
      }
      this.showModal = false;
    },

    confirmDelete(user) {
      this.deletingUser = user;
      this.showDeleteConfirm = true;
    },

    doDelete() {
      this.users = this.users.filter((u) => u.id !== this.deletingUser.id);
      store.showToast({
        type: "error",
        title: "User Deleted",
        message: `${this.deletingUser.name} has been removed.`,
      });
      this.showDeleteConfirm = false;
    },

    suspendUser(user) {
      user.status = "suspended";
      store.showToast({
        type: "warning",
        title: "User Suspended",
        message: `${user.name} has been suspended.`,
      });
    },

    reactivateUser(user) {
      user.status = "active";
      store.showToast({
        type: "success",
        title: "User Reactivated",
        message: `${user.name} is now active.`,
      });
    },

    bulkDelete() {
      this.users = this.users.filter((u) => !this.selectedIds.includes(u.id));
      this.selectedIds = [];
      store.showToast({
        type: "error",
        title: "Users Deleted",
        message: "Selected users removed.",
      });
    },

    toggleSelect(id) {
      this.selectedIds.includes(id)
        ? (this.selectedIds = this.selectedIds.filter((i) => i !== id))
        : this.selectedIds.push(id);
    },

    toggleSelectAll(e) {
      this.selectedIds = e.target.checked
        ? this.paginatedUsers.map((u) => u.id)
        : [];
    },

    sortBy(field) {
      if (this.sortField === field) {
        this.sortDir = this.sortDir === "asc" ? "desc" : "asc";
      } else {
        this.sortField = field;
        this.sortDir = "asc";
      }
    },

    sortIcon(field) {
      if (this.sortField !== field) return "bi bi-chevron-expand";
      return this.sortDir === "asc" ? "bi bi-chevron-up" : "bi bi-chevron-down";
    },

    exportUsers() {
      store.showToast({
        type: "info",
        title: "Export Started",
        message: "User data is being prepared for download.",
      });
    },

    /* ── Activity logs per user type ── */
    getUserLogs(user) {
      const base = [
        {
          id: 1,
          text: "Account created",
          time: formatDate(user.joinedAt),
          color: "var(--success)",
        },
        {
          id: 2,
          text: "Profile verified",
          time: "Shortly after joining",
          color: "var(--info)",
        },
      ];
      if (user.userType === "customer") {
        base.push(
          {
            id: 3,
            text: "First order placed",
            time: "2 days after joining",
            color: "var(--brand)",
          },
          {
            id: 4,
            text: "Subscription upgraded",
            time: user.plan !== "none" ? "Recently" : "—",
            color: "#9333ea",
          }
        );
      }
      if (user.userType === "chef") {
        base.push(
          {
            id: 3,
            text: "Verification approved",
            time: "3 days after joining",
            color: "var(--success)",
          },
          {
            id: 4,
            text: "First dish published",
            time: "1 week after joining",
            color: "var(--brand)",
          },
          {
            id: 5,
            text: "Subscription upgraded",
            time: user.plan !== "none" ? "Recently" : "—",
            color: "#9333ea",
          }
        );
      }
      if (user.userType === "driver") {
        base.push(
          {
            id: 3,
            text: "Verification approved",
            time: "2 days after joining",
            color: "var(--success)",
          },
          {
            id: 4,
            text: "First delivery completed",
            time: "3 days after joining",
            color: "var(--brand)",
          },
          {
            id: 5,
            text: "Order milestone reached",
            time: "Last month",
            color: "var(--info)",
          }
        );
      }
      return base;
    },

    /* ── Helpers ── */
    getInitials(name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();
    },
    capitalize(s) {
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
    },
    formatDate(d) {
      return new Date(d).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
    statusClass(s) {
      return (
        {
          active: "badge-active",
          inactive: "badge-pending",
          suspended: "badge-suspended",
        }[s] || ""
      );
    },
    statusIcon(s) {
      return (
        {
          active: "bi bi-check-circle-fill",
          inactive: "bi bi-pause-circle-fill",
          suspended: "bi bi-slash-circle-fill",
        }[s] || ""
      );
    },
    typeBadgeClass(t) {
      return (
        {
          customer: "badge-type-customer",
          chef: "badge-type-chef",
          driver: "badge-type-driver",
        }[t] || ""
      );
    },
    typeIcon(t) {
      return (
        {
          customer: "bi bi-person-fill",
          chef: "bi bi-person-workspace",
          driver: "bi bi-truck",
        }[t] || ""
      );
    },
    avatarClass(t) {
      return { chef: "avatar-chef", driver: "avatar-driver" }[t] || "";
    },
    planIcon(p) {
      return (
        {
          silver: "bi bi-shield-fill",
          gold: "bi bi-star-fill",
          platinum: "bi bi-gem",
        }[p] || ""
      );
    },
  },
};

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
</script>

<style scoped>
/* ══ Layout ══════════════════════════════════════════════════════════════ */
.users-page {
  max-width: 1380px;
}

/* ══ Stats grid ══════════════════════════════════════════════════════════ */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}
@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 700px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ══ Filter bar ══════════════════════════════════════════════════════════ */
.filter-card {
  margin-bottom: 16px;
}
.filter-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.search-wrap {
  flex: 1;
  min-width: 200px;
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
.btn-sm {
  padding: 7px 14px;
  font-size: 0.8rem;
}

/* ══ Table ═══════════════════════════════════════════════════════════════ */
.profile-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.profile-name {
  font-weight: 600;
  font-size: 0.9rem;
}
.date-text {
  font-size: 0.85rem;
  color: var(--text-secondary);
}
.table-actions {
  display: flex;
  justify-content: flex-end;
  gap: 4px;
}
.sortable-th {
  cursor: pointer;
  user-select: none;
}
.sortable-th i {
  font-size: 0.65rem;
  margin-left: 4px;
  opacity: 0.5;
}
.loading-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}
.header-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}

/* ══ Avatar variants ══════════════════════════════════════════════════════ */
.avatar-chef {
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-light) 100%);
}
.avatar-driver {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
}

/* ══ User type badges ════════════════════════════════════════════════════ */
.badge-type-customer {
  background: var(--info-bg);
  color: var(--info);
}
.badge-type-chef {
  background: var(--brand-pale);
  color: var(--brand);
}
.badge-type-driver {
  background: #f5f3ff;
  color: #9333ea;
}

/* ══ Plan badges (table) ═════════════════════════════════════════════════ */
.plan-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 99px;
  font-size: 0.72rem;
  font-weight: 700;
}
.plan-silver {
  background: #f1f5f9;
  color: #475569;
}
.plan-gold {
  background: #fef3c7;
  color: #d97706;
}
.plan-platinum {
  background: #f5f3ff;
  color: #9333ea;
}
.no-plan {
  color: var(--text-muted);
  font-size: 0.85rem;
}

/* ══ Table action buttons ═════════════════════════════════════════════════ */
.btn-icon-sq {
  width: 30px;
  height: 30px;
  border-radius: var(--r-sm);
  border: 1.5px solid var(--border);
  background: var(--bg);
  color: var(--text-muted);
  cursor: pointer;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.18s;
}
.btn-icon-sq.edit:hover {
  color: var(--brand);
  border-color: var(--brand);
  background: var(--brand-pale);
}
.btn-icon-sq.danger:hover {
  color: var(--danger);
  border-color: var(--danger);
  background: var(--danger-bg);
}
.btn-icon-sq.warn:hover {
  color: var(--warning);
  border-color: var(--warning);
  background: var(--warning-bg);
}
.btn-icon-sq.success:hover {
  color: var(--success);
  border-color: var(--success);
  background: var(--success-bg);
}

/* ══ Edit form ═══════════════════════════════════════════════════════════ */
.form-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.form-full {
  grid-column: 1 / -1;
}
.form-section-label {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 8px 0 0;
  border-top: 1px solid var(--border);
}
@media (max-width: 500px) {
  .form-grid-2 {
    grid-template-columns: 1fr;
  }
}

/* ══ View modal internals ════════════════════════════════════════════════ */
.user-detail {
}
.detail-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 8px;
}
.detail-header-info {
  flex: 1;
}
.avatar-xl {
  width: 60px !important;
  height: 60px !important;
  font-size: 1.2rem !important;
}

.divider {
  height: 1px;
  background: var(--border);
  margin: 18px 0;
}

.detail-section-title {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 14px;
}
.detail-section-title i {
  color: var(--brand);
  font-size: 0.9rem;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
@media (max-width: 480px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.detail-label {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: var(--text-muted);
}
.detail-value {
  font-size: 0.9rem;
  color: var(--text-primary);
  font-weight: 500;
}

/* ══ Metrics ═════════════════════════════════════════════════════════════ */
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.metrics-grid-4 {
  grid-template-columns: repeat(4, 1fr);
}
@media (max-width: 600px) {
  .metrics-grid,
  .metrics-grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
.metric-card {
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: box-shadow 0.2s;
}
.metric-card:hover {
  box-shadow: 0 4px 16px rgba(28, 25, 23, 0.07);
}
.metric-highlight {
  border-color: var(--success);
  background: rgba(22, 163, 74, 0.04);
}
.metric-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}
.metric-value {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-primary);
  font-family: var(--font-display);
  line-height: 1;
}
.metric-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* ══ Plan comparison ═════════════════════════════════════════════════════ */
.plan-comparison {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.plan-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 12px;
  border: 1.5px solid var(--border);
  background: var(--bg);
  transition: all 0.2s;
}
.plan-option-active {
  border-color: var(--brand);
  background: var(--brand-pale);
}
.plan-badge-lg {
  font-size: 0.85rem;
  padding: 5px 14px;
}
.plan-check {
  color: var(--success);
  font-size: 0.9rem;
}

/* ══ Activity log ════════════════════════════════════════════════════════ */
.activity-title {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-muted);
  margin-bottom: 12px;
}
.activity-log {
  display: flex;
  flex-direction: column;
}
.log-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
}
.log-item:last-child {
  border-bottom: none;
}
.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}
.activity-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.activity-text {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-primary);
}
.activity-time {
  font-size: 0.75rem;
  color: var(--text-muted);
}
</style>
