<template>
  <div class="activate-page">
    <!-- ═══════════════════════════════════════════════════════════ PAGE HEADER -->
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">User Management</div>
        <h1 class="page-title">User Verification Center</h1>
        <p class="page-subtitle">
          Review registrations, verify chefs and delivery drivers, and manage
          account status.
        </p>
      </div>
      <div class="header-stats">
        <div class="hstat">
          <span class="hstat-num" style="color: var(--brand)">{{
            users.length
          }}</span>
          <span class="hstat-label">Total</span>
        </div>
        <div class="hstat-divider"></div>
        <div class="hstat">
          <span class="hstat-num" style="color: var(--warning)">{{
            pendingCount
          }}</span>
          <span class="hstat-label">Pending</span>
        </div>
        <div class="hstat-divider"></div>
        <div class="hstat">
          <span class="hstat-num" style="color: var(--success)">{{
            activeCount
          }}</span>
          <span class="hstat-label">Approved</span>
        </div>
        <div class="hstat-divider"></div>
        <div class="hstat">
          <span class="hstat-num" style="color: var(--danger)">{{
            suspendedCount
          }}</span>
          <span class="hstat-label">Suspended</span>
        </div>
        <div class="hstat-divider"></div>
        <div class="hstat">
          <span class="hstat-num" style="color: var(--danger)">{{
            rejectedCount
          }}</span>
          <span class="hstat-label">Rejected</span>
        </div>
      </div>
    </div>

    <!-- ═════════════════════════════════════════════════ FILTER / SEARCH BAR -->
    <div class="pcard filter-card">
      <div class="pcard-body" style="padding: 16px 20px">
        <div class="filter-row">
          <div class="field-icon-wrap search-wrap">
            <i class="field-icon bi bi-search"></i>
            <input
              class="field-input"
              type="text"
              v-model="searchQuery"
              placeholder="Search by name or email..."
            />
          </div>

          <!-- Status tabs -->
          <div class="filter-tabs">
            <button
              v-for="tab in statusTabs"
              :key="tab.value"
              class="filter-tab"
              :class="{ active: filterStatus === tab.value }"
              @click="filterStatus = tab.value"
            >
              {{ tab.label }}
              <span class="tab-count">{{ tab.count }}</span>
            </button>
          </div>

          <div class="filter-divider"></div>

          <!-- Account-type tabs -->
          <div class="filter-tabs">
            <button
              v-for="tab in typeTabs"
              :key="tab.value"
              class="filter-tab"
              :class="{ active: filterType === tab.value }"
              @click="filterType = tab.value"
            >
              <i :class="tab.icon" style="font-size: 0.8rem"></i>
              {{ tab.label }}
              <span class="tab-count">{{ tab.count }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ════════════════════════════════════════════════════════════ MAIN TABLE -->
    <div class="pcard">
      <div class="pcard-body no-pad">
        <!-- Loading skeleton -->
        <div v-if="loading" style="padding: 16px">
          <div
            v-for="n in 5"
            :key="n"
            style="
              display: flex;
              align-items: center;
              gap: 14px;
              margin-bottom: 18px;
            "
          >
            <div
              class="skeleton"
              style="
                width: 42px;
                height: 42px;
                border-radius: 50%;
                flex-shrink: 0;
              "
            ></div>
            <div class="skeleton" style="height: 13px; width: 160px"></div>
            <div
              class="skeleton"
              style="height: 22px; width: 60px; border-radius: 99px"
            ></div>
            <div class="skeleton" style="height: 13px; width: 90px"></div>
            <div
              class="skeleton"
              style="height: 22px; width: 80px; border-radius: 99px"
            ></div>
            <div
              class="skeleton"
              style="height: 28px; width: 120px; margin-left: auto"
            ></div>
          </div>
        </div>

        <!-- Empty state -->
        <div v-else-if="filteredUsers.length === 0" class="empty-state">
          <div class="empty-state-icon"><i class="bi bi-person-x"></i></div>
          <h6>No users found</h6>
          <p>Try adjusting your search or filter criteria.</p>
        </div>

        <!-- Table -->
        <div v-else class="table-responsive">
          <table class="premium-table chiefs-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Account Type</th>
                <th>Region</th>
                <th>Submission Date</th>
                <th>Verification Status</th>
                <th style="text-align: right; padding-right: 20px">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="user in filteredUsers"
                :key="user.id"
                class="chief-row"
              >
                <!-- User -->
                <td>
                  <div class="profile-cell">
                    <div class="avatar avatar-lg">
                      {{ getInitials(user.name) }}
                    </div>
                    <div class="profile-info">
                      <span class="profile-name">{{ user.name }}</span>
                      <span class="profile-email">{{ user.email }}</span>
                    </div>
                  </div>
                </td>

                <!-- Account Type -->
                <td>
                  <span
                    class="badge-pill"
                    :class="
                      user.accountType === 'chef'
                        ? 'badge-type-chef'
                        : 'badge-type-driver'
                    "
                  >
                    <i
                      :class="
                        user.accountType === 'chef'
                          ? 'bi bi-person-workspace'
                          : 'bi bi-truck'
                      "
                    ></i>
                    {{ user.accountType === "chef" ? "Chef" : "Driver" }}
                  </span>
                </td>

                <!-- Region -->
                <td>
                  <span class="region-text">
                    <i
                      class="bi bi-geo-alt"
                      style="color: var(--text-muted); margin-right: 4px"
                    ></i>
                    {{ user.region || "—" }}
                  </span>
                </td>

                <!-- Submission Date -->
                <td>
                  <span class="date-text">{{
                    formatDate(user.submittedAt)
                  }}</span>
                </td>

                <!-- Status -->
                <td>
                  <span :class="['badge-pill', getStatusClass(user.status)]">
                    <i :class="getStatusIcon(user.status)"></i>
                    {{ capitalize(user.status) }}
                  </span>
                </td>

                <!-- Actions -->
                <td>
                  <div class="action-cell">
                    <button class="btn-action view" @click="openDetails(user)">
                      <i class="bi bi-eye"></i>
                      <span>Review</span>
                    </button>

                    <div class="action-menu">
                      <button
                        class="btn-icon-sq menu-trigger"
                        @click.stop="toggleActionMenu(user.id)"
                      >
                        <i class="bi bi-three-dots"></i>
                      </button>

                      <transition name="menu-fade">
                        <div
                          v-if="activeMenu === user.id"
                          class="action-dropdown"
                        >
                          <button
                            v-if="user.status === 'pending'"
                            class="dropdown-item success"
                            @click="updateStatus(user.id, 'active')"
                          >
                            <i class="bi bi-check-circle"></i>
                            Approve Account
                          </button>

                          <button
                            v-if="user.status === 'pending'"
                            class="dropdown-item danger"
                            @click="openRejectDialog(user)"
                          >
                            <i class="bi bi-x-circle"></i>
                            Reject Account
                          </button>

                          <button
                            v-if="user.status === 'active'"
                            class="dropdown-item warning"
                            @click="updateStatus(user.id, 'suspended')"
                          >
                            <i class="bi bi-pause-circle"></i>
                            Suspend Account
                          </button>

                          <button
                            v-if="user.status === 'suspended'"
                            class="dropdown-item info"
                            @click="updateStatus(user.id, 'active')"
                          >
                            <i class="bi bi-arrow-clockwise"></i>
                            Reactivate Account
                          </button>

                          <button
                            v-if="user.status === 'rejected'"
                            class="dropdown-item success"
                            @click="updateStatus(user.id, 'active')"
                          >
                            <i class="bi bi-check-circle"></i>
                            Approve Account
                          </button>

                          <div class="dropdown-divider"></div>

                          <button
                            class="dropdown-item danger"
                            @click="confirmDeleteUser(user)"
                          >
                            <i class="bi bi-trash"></i>
                            Delete Account
                          </button>
                        </div>
                      </transition>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════════ DETAILS MODAL (SHARED) -->
    <teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="showDetailsModal && selectedUser"
          class="details-backdrop"
          @click.self="showDetailsModal = false"
        >
          <div class="details-modal">
            <!-- Modal Header -->
            <div class="details-header">
              <div class="details-header-left">
                <div class="avatar avatar-xl">
                  {{ getInitials(selectedUser.name) }}
                </div>
                <div>
                  <h4 class="details-name">{{ selectedUser.name }}</h4>
                  <div class="details-meta">
                    <span
                      class="badge-pill"
                      :class="
                        selectedUser.accountType === 'chef'
                          ? 'badge-type-chef'
                          : 'badge-type-driver'
                      "
                    >
                      <i
                        :class="
                          selectedUser.accountType === 'chef'
                            ? 'bi bi-person-workspace'
                            : 'bi bi-truck'
                        "
                      ></i>
                      {{
                        selectedUser.accountType === "chef" ? "Chef" : "Driver"
                      }}
                    </span>
                    <span
                      :class="[
                        'badge-pill',
                        getStatusClass(selectedUser.status),
                      ]"
                      style="margin-left: 8px"
                    >
                      <i :class="getStatusIcon(selectedUser.status)"></i>
                      {{ capitalize(selectedUser.status) }}
                    </span>
                  </div>
                </div>
              </div>
              <button class="modal-close-btn" @click="showDetailsModal = false">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>

            <!-- Modal Body -->
            <div class="details-body">
              <!-- ── Personal Info (both types) ── -->
              <div class="details-section">
                <div class="section-title-row">
                  <i class="bi bi-person-fill section-icon"></i>
                  <h6 class="section-heading">Personal Information</h6>
                </div>
                <div class="info-grid">
                  <div class="info-item">
                    <span class="info-label">Full Name</span>
                    <span class="info-value">{{ selectedUser.name }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Email</span>
                    <span class="info-value">{{ selectedUser.email }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Phone</span>
                    <span class="info-value">{{ selectedUser.phone }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Submission Date</span>
                    <span class="info-value">{{
                      formatDate(selectedUser.submittedAt)
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- ─────────────────── CHEF-SPECIFIC ────────────── -->
              <template v-if="selectedUser.accountType === 'chef'">
                <!-- Chef Information -->
                <div class="details-section">
                  <div class="section-title-row">
                    <i class="bi bi-person-workspace section-icon"></i>
                    <h6 class="section-heading">Chef Information</h6>
                  </div>
                  <div class="info-grid">
                    <div class="info-item">
                      <span class="info-label">Kitchen Name</span>
                      <span class="info-value">{{
                        selectedUser.kitchen?.name
                      }}</span>
                    </div>
                    <div class="info-item">
                      <span class="info-label">Cuisine Type</span>
                      <span class="info-value">{{
                        selectedUser.kitchen?.cuisineType
                      }}</span>
                    </div>
                    <div class="info-item info-full">
                      <span class="info-label">Description</span>
                      <span class="info-value">{{
                        selectedUser.kitchen?.description
                      }}</span>
                    </div>
                  </div>
                </div>

                <!-- Verification Documents -->
                <div class="details-section">
                  <div class="section-title-row">
                    <i class="bi bi-file-earmark-check-fill section-icon"></i>
                    <h6 class="section-heading">Verification Documents</h6>
                  </div>
                  <div class="docs-grid">
                    <div
                      class="doc-card"
                      v-for="doc in chefDocuments"
                      :key="doc.key"
                    >
                      <div
                        class="doc-preview"
                        @click="
                          openImagePreview(selectedUser.documents?.[doc.key])
                        "
                      >
                        <img
                          v-if="selectedUser.documents?.[doc.key]"
                          :src="selectedUser.documents[doc.key]"
                          :alt="doc.label"
                        />
                        <div v-else class="doc-placeholder">
                          <i class="bi bi-image"></i>
                        </div>
                        <div class="doc-overlay">
                          <i class="bi bi-zoom-in"></i>
                        </div>
                      </div>
                      <span class="doc-label">{{ doc.label }}</span>
                    </div>
                  </div>
                </div>

                <!-- Submitted Dishes -->
                <div class="details-section">
                  <div class="section-title-row">
                    <i class="bi bi-egg-fried section-icon"></i>
                    <h6 class="section-heading">Submitted Dishes</h6>
                  </div>
                  <div
                    v-if="!selectedUser.dishes?.length"
                    class="empty-state"
                    style="padding: 30px 0"
                  >
                    <div class="empty-state-icon">
                      <i class="bi bi-egg-fried"></i>
                    </div>
                    <h6>No dishes submitted</h6>
                    <p>The chef has not submitted any dishes yet.</p>
                  </div>
                  <div v-else class="dishes-grid">
                    <div
                      class="dish-card"
                      v-for="dish in selectedUser.dishes"
                      :key="dish.id"
                    >
                      <div class="dish-image-wrap">
                        <img
                          v-if="dish.image"
                          :src="dish.image"
                          :alt="dish.name"
                          class="dish-image"
                        />
                        <div v-else class="dish-image-placeholder">
                          <i class="bi bi-egg-fried"></i>
                        </div>
                        <span
                          class="dish-status-badge"
                          :class="getDishStatusClass(dish.status)"
                        >
                          {{ capitalize(dish.status) }}
                        </span>
                      </div>
                      <div class="dish-body">
                        <h6 class="dish-name">{{ dish.name }}</h6>
                        <p class="dish-desc">{{ dish.description }}</p>
                        <div class="dish-footer">
                          <span class="dish-price"
                            >${{ dish.price?.toFixed(2) }}</span
                          >
                          <div class="dish-actions">
                            <button
                              class="btn-action approve btn-xs"
                              @click="updateDishStatus(dish, 'approved')"
                              :disabled="dish.status === 'approved'"
                            >
                              <i class="bi bi-check-lg"></i> Approve
                            </button>
                            <button
                              class="btn-action reject btn-xs"
                              @click="updateDishStatus(dish, 'rejected')"
                              :disabled="dish.status === 'rejected'"
                            >
                              <i class="bi bi-x-lg"></i> Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </template>

              <!-- ─────────────────── DRIVER-SPECIFIC ──────────── -->
              <template v-if="selectedUser.accountType === 'driver'">
                <!-- Delivery Information -->
                <div class="details-section">
                  <div class="section-title-row">
                    <i class="bi bi-geo-alt-fill section-icon"></i>
                    <h6 class="section-heading">Delivery Information</h6>
                  </div>
                  <div class="info-grid">
                    <div class="info-item">
                      <span class="info-label">Delivery Region</span>
                      <span class="info-value">{{ selectedUser.region }}</span>
                    </div>
                  </div>
                </div>

                <!-- Vehicle Information -->
                <div class="details-section">
                  <div class="section-title-row">
                    <i class="bi bi-truck section-icon"></i>
                    <h6 class="section-heading">Vehicle Information</h6>
                  </div>
                  <div class="info-grid">
                    <div class="info-item">
                      <span class="info-label">Vehicle Type</span>
                      <span class="info-value">{{
                        selectedUser.vehicle?.type
                      }}</span>
                    </div>
                    <div class="info-item">
                      <span class="info-label">Vehicle Model</span>
                      <span class="info-value">{{
                        selectedUser.vehicle?.model
                      }}</span>
                    </div>
                    <div class="info-item">
                      <span class="info-label">License Number</span>
                      <span class="info-value license-plate">{{
                        selectedUser.vehicle?.licenseNumber
                      }}</span>
                    </div>
                  </div>
                </div>

                <!-- Driver Documents -->
                <div class="details-section">
                  <div class="section-title-row">
                    <i class="bi bi-file-earmark-check-fill section-icon"></i>
                    <h6 class="section-heading">Uploaded Documents</h6>
                  </div>
                  <div class="docs-grid">
                    <div
                      class="doc-card"
                      v-for="doc in driverDocuments"
                      :key="doc.key"
                    >
                      <div
                        class="doc-preview"
                        @click="
                          openImagePreview(selectedUser.documents?.[doc.key])
                        "
                      >
                        <img
                          v-if="selectedUser.documents?.[doc.key]"
                          :src="selectedUser.documents[doc.key]"
                          :alt="doc.label"
                        />
                        <div v-else class="doc-placeholder">
                          <i class="bi bi-image"></i>
                        </div>
                        <div class="doc-overlay">
                          <i class="bi bi-zoom-in"></i>
                        </div>
                      </div>
                      <span class="doc-label">{{ doc.label }}</span>
                    </div>
                  </div>
                </div>
              </template>
            </div>
            <!-- /details-body -->

            <!-- Modal Footer Actions -->
            <div class="details-footer">
              <button class="btn-ghost" @click="showDetailsModal = false">
                Close
              </button>
              <div class="footer-actions-right">
                <button
                  v-if="selectedUser.status === 'pending'"
                  class="btn-action approve"
                  @click="updateStatusFromModal('active')"
                >
                  <i class="bi bi-check-lg"></i> Approve Account
                </button>
                <button
                  v-if="selectedUser.status === 'pending'"
                  class="btn-action reject"
                  @click="openRejectDialogFromModal()"
                >
                  <i class="bi bi-x-lg"></i> Reject Account
                </button>
                <button
                  v-if="selectedUser.status === 'active'"
                  class="btn-action suspend"
                  @click="updateStatusFromModal('suspended')"
                >
                  <i class="bi bi-pause-fill"></i> Suspend Account
                </button>
                <button
                  v-if="selectedUser.status === 'suspended'"
                  class="btn-action reactivate"
                  @click="updateStatusFromModal('active')"
                >
                  <i class="bi bi-arrow-counterclockwise"></i> Reactivate
                </button>
                <button
                  v-if="selectedUser.status === 'rejected'"
                  class="btn-action approve"
                  @click="updateStatusFromModal('active')"
                >
                  <i class="bi bi-check-lg"></i> Approve Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- ═══════════════════════════════════════════════ IMAGE PREVIEW LIGHTBOX -->
    <teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="previewImageUrl"
          class="lightbox-backdrop"
          @click="previewImageUrl = null"
        >
          <div class="lightbox-inner">
            <button class="lightbox-close" @click="previewImageUrl = null">
              <i class="bi bi-x-lg"></i>
            </button>
            <img
              :src="previewImageUrl"
              class="lightbox-img"
              alt="Document preview"
            />
          </div>
        </div>
      </transition>
    </teleport>

    <!-- ═══════════════════════════════════════════════════ REJECT REASON MODAL -->
    <teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="showRejectModal"
          class="details-backdrop"
          @click.self="showRejectModal = false"
        >
          <div class="reject-modal">
            <div
              class="details-header"
              style="
                border-bottom: 1px solid var(--border);
                padding-bottom: 16px;
              "
            >
              <div class="details-header-left">
                <div
                  class="confirm-icon icon-danger"
                  style="
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.2rem;
                  "
                >
                  <i class="bi bi-x-circle-fill"></i>
                </div>
                <div>
                  <h5
                    style="
                      margin: 0;
                      font-family: var(--font-display);
                      font-size: 1.1rem;
                      color: var(--text-primary);
                    "
                  >
                    Reject Account
                  </h5>
                  <p
                    style="
                      margin: 0;
                      font-size: 0.8rem;
                      color: var(--text-muted);
                    "
                  >
                    {{ userToReject?.name }}
                  </p>
                </div>
              </div>
              <button class="modal-close-btn" @click="showRejectModal = false">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
            <div style="padding: 20px 24px">
              <p
                style="
                  font-size: 0.875rem;
                  color: var(--text-secondary);
                  margin-bottom: 14px;
                "
              >
                Please provide a rejection reason. This will be recorded and may
                be communicated to the user.
              </p>
              <div class="field-group">
                <label class="field-label"
                  >Rejection Reason
                  <span style="color: var(--danger)">*</span></label
                >
                <textarea
                  class="field-input field-textarea"
                  v-model="rejectionReason"
                  :class="{
                    'is-invalid': rejectSubmitted && !rejectionReason.trim(),
                  }"
                  rows="4"
                  placeholder="e.g. Incomplete documents, invalid ID, blurry photo..."
                ></textarea>
                <div
                  v-if="rejectSubmitted && !rejectionReason.trim()"
                  class="invalid-msg"
                >
                  Rejection reason is required.
                </div>
              </div>
            </div>
            <div
              style="
                padding: 16px 24px 20px;
                border-top: 1px solid var(--border);
                display: flex;
                gap: 10px;
                justify-content: flex-end;
              "
            >
              <button class="btn-ghost" @click="showRejectModal = false">
                Cancel
              </button>
              <button
                class="btn-action reject"
                style="padding: 9px 20px"
                @click="executeReject"
              >
                <i class="bi bi-x-lg"></i> Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- ════════════════════════════════════════════════════ DELETE CONFIRM -->
    <ConfirmDialog
      :visible="showDeleteConfirm"
      title="Delete Account"
      :message="`Permanently delete ${
        userToDelete ? userToDelete.name : 'this'
      }'s account? This action cannot be undone.`"
      type="danger"
      confirmText="Delete"
      confirmIcon="bi bi-trash"
      @confirm="executeDeleteUser"
      @cancel="showDeleteConfirm = false"
    />
  </div>
</template>

<script>
import axios from "axios";
import store from "@/store";
import ConfirmDialog from "@/components/ConfirmDialog.vue";

/* ── Placeholder images for mock data ── */
const DOC_IMG = "https://placehold.co/400x260/eae6df/a39d97?text=Document";
const DISH_IMG = [
  "https://placehold.co/320x200/fdf3e7/c8782a?text=Dish+Photo",
  "https://placehold.co/320x200/fef3c7/d97706?text=Dish+Photo",
  "https://placehold.co/320x200/dcfce7/16a34a?text=Dish+Photo",
];

export default {
  name: "ActivateChiefs",
  components: { ConfirmDialog },

  data() {
    return {
      /* ── UI state ── */
      searchQuery: "",
      filterStatus: "all",
      filterType: "all",
      loading: false,

      /* ── Details modal ── */
      showDetailsModal: false,
      selectedUser: null,
      previewImageUrl: null,
      activeMenu: null,
      /* ── Reject modal ── */
      showRejectModal: false,
      userToReject: null,
      rejectionReason: "",
      rejectSubmitted: false,
      rejectFromModal: false,

      /* ── Delete confirm ── */
      showDeleteConfirm: false,
      userToDelete: null,

      /* ── Document definitions ── */
      chefDocuments: [
        { key: "nationalIdFront", label: "National ID Front" },
        { key: "nationalIdBack", label: "National ID Back" },
      ],
      driverDocuments: [
        { key: "nationalIdFront", label: "National ID Front" },
        { key: "nationalIdBack", label: "National ID Back" },
        { key: "driverLicense", label: "Driver License" },
        { key: "vehicleRegistration", label: "Vehicle Registration" },
        { key: "vehiclePhoto", label: "Vehicle Photo" },
      ],

      /* ── API endpoint (real) ── */
      apiEndpoint: "https://misschief-developing-2.onrender.com/api/v1/users/",

      /* ── Mock dataset ── */
      users: [],
    };
  },

  mounted() {
    this.fetchUsers();
    document.addEventListener("click", this.closeActionMenu);
  },

  beforeUnmount() {
    document.removeEventListener("click", this.closeActionMenu);
  },

  computed: {
    filteredUsers() {
      return this.users.filter((u) => {
        const q = this.searchQuery.toLowerCase();
        const matchSearch =
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
        const matchStatus =
          this.filterStatus === "all" || u.status === this.filterStatus;
        const matchType =
          this.filterType === "all" || u.accountType === this.filterType;
        return matchSearch && matchStatus && matchType;
      });
    },
    pendingCount() {
      return this.users.filter((u) => u.status === "pending").length;
    },
    activeCount() {
      return this.users.filter((u) => u.status === "active").length;
    },
    suspendedCount() {
      return this.users.filter((u) => u.status === "suspended").length;
    },
    rejectedCount() {
      return this.users.filter((u) => u.status === "rejected").length;
    },
    chefCount() {
      return this.users.filter((u) => u.accountType === "chef").length;
    },
    driverCount() {
      return this.users.filter((u) => u.accountType === "driver").length;
    },

    statusTabs() {
      return [
        { value: "all", label: "All", count: this.users.length },
        { value: "pending", label: "Pending", count: this.pendingCount },
        { value: "active", label: "Approved", count: this.activeCount },
        { value: "suspended", label: "Suspended", count: this.suspendedCount },
        { value: "rejected", label: "Rejected", count: this.rejectedCount },
      ];
    },
    typeTabs() {
      return [
        {
          value: "all",
          label: "All Users",
          icon: "bi bi-people-fill",
          count: this.users.length,
        },
        {
          value: "chef",
          label: "Chefs",
          icon: "bi bi-person-workspace",
          count: this.chefCount,
        },
        {
          value: "driver",
          label: "Drivers",
          icon: "bi bi-truck",
          count: this.driverCount,
        },
      ];
    },
  },

  methods: {
    toggleActionMenu(id) {
      this.activeMenu = this.activeMenu === id ? null : id;
    },

    closeActionMenu() {
      this.activeMenu = null;
    },

    /* ══════ DATA ══════ */
    async fetchUsers() {
      this.loading = true;
      await new Promise((r) => setTimeout(r, 650));

      this.users = [
        /* ── Chefs ── */
        {
          id: 1,
          name: "Gordon Ramsay",
          email: "gordon@kitchen.com",
          phone: "+20 100 111 2233",
          accountType: "chef",
          status: "active",
          region: "Cairo",
          submittedAt: "2024-11-10",
          kitchen: {
            name: "Hell's Kitchen Cairo",
            cuisineType: "European / Fusion",
            description:
              "Award-winning multi-course dining experience focusing on fresh local ingredients and classical French techniques.",
          },
          documents: {
            nationalIdFront: DOC_IMG,
            nationalIdBack: DOC_IMG,
          },
          dishes: [
            {
              id: 11,
              name: "Beef Wellington",
              description:
                "Classic tenderloin wrapped in mushroom duxelles and golden pastry.",
              price: 34.99,
              status: "approved",
              image: DISH_IMG[0],
            },
            {
              id: 12,
              name: "Lobster Bisque",
              description:
                "Creamy, rich bisque with fresh lobster chunks and brandy cream.",
              price: 18.5,
              status: "pending",
              image: DISH_IMG[1],
            },
          ],
        },
        {
          id: 2,
          name: "burak özdemir",
          email: "burak@frenchcooking.com",
          phone: "+20 101 222 3344",
          accountType: "chef",
          status: "pending",
          region: "Alexandria",
          submittedAt: "2024-12-09",
          kitchen: {
            name: "La Maison Julia",
            cuisineType: "French",
            description:
              "Authentic French countryside cooking with handmade pastries and seasonal menus.",
          },
          documents: {
            nationalIdFront: DOC_IMG,
            nationalIdBack: DOC_IMG,
            personalPhoto: null,
          },
          dishes: [
            {
              id: 21,
              name: "Coq au Vin",
              description:
                "Braised chicken with mushrooms, onions, and red wine.",
              price: 22.0,
              status: "pending",
              image: DISH_IMG[2],
            },
            {
              id: 22,
              name: "Crème Brûlée",
              description:
                "Classic vanilla custard with a caramelised sugar crust.",
              price: 9.5,
              status: "pending",
              image: DISH_IMG[0],
            },
            {
              id: 23,
              name: "Beef Bourguignon",
              description: "Slow-cooked beef in burgundy with root vegetables.",
              price: 26.0,
              status: "rejected",
              image: DISH_IMG[1],
            },
          ],
        },
        {
          id: 3,
          name: "khaled flaflaw",
          email: "khaled@gmail.com",
          phone: "+20 102 333 4455",
          accountType: "chef",
          status: "suspended",
          region: "Giza",
          submittedAt: "2024-08-15",
          kitchen: {
            name: "Flavour Town Grill",
            cuisineType: "American BBQ",
            description:
              "Bold, saucy American comfort food with triple-threat toppings and crowd-pleasing portions.",
          },
          documents: {
            nationalIdFront: DOC_IMG,
            nationalIdBack: DOC_IMG,
            personalPhoto: DOC_IMG,
          },
          dishes: [
            {
              id: 31,
              name: "Triple D Burger",
              description:
                "Triple patty smash burger with secret sauce and jalapeños.",
              price: 15.99,
              status: "approved",
              image: DISH_IMG[2],
            },
          ],
        },
        {
          id: 4,
          name: "Abu Hamada ",
          email: "Hamada@gmail.com",
          phone: "+20 103 444 5566",
          accountType: "chef",
          status: "rejected",
          region: "Hurghada",
          submittedAt: "2024-10-01",
          kitchen: {
            name: "Nobu by the Sea",
            cuisineType: "Japanese / Peruvian Fusion",
            description:
              "Innovative Nikkei cuisine featuring fresh fish and hand-rolled sushi with South American flair.",
          },
          documents: {
            nationalIdFront: null,
            nationalIdBack: null,
            personalPhoto: null,
          },
          dishes: [],
        },
        /* ── Drivers ── */
        {
          id: 5,
          name: "Ahmed Hassan",
          email: "ahmed.hassan@mail.com",
          phone: "+20 100 555 6677",
          accountType: "driver",
          status: "pending",
          region: "Cairo – Nasr City",
          submittedAt: "2024-12-20",
          vehicle: {
            type: "Motorcycle",
            model: "Yamaha NMAX 155",
            licenseNumber: "أ ب ج 1234",
          },
          documents: {
            nationalIdFront: DOC_IMG,
            nationalIdBack: DOC_IMG,
            driverLicense: DOC_IMG,
            vehicleRegistration: DOC_IMG,
            vehiclePhoto:
              "https://placehold.co/400x260/dbeafe/2563eb?text=Vehicle+Photo",
          },
        },
        {
          id: 6,
          name: "Sara Youssef",
          email: "sara.y@mail.com",
          phone: "+20 101 666 7788",
          accountType: "driver",
          status: "active",
          region: "Giza – 6th October",
          submittedAt: "2024-11-05",
          vehicle: {
            type: "Car",
            model: "Toyota Corolla 2022",
            licenseNumber: "ص ق ر 5678",
          },
          documents: {
            nationalIdFront: DOC_IMG,
            nationalIdBack: DOC_IMG,
            driverLicense: DOC_IMG,
            vehicleRegistration: DOC_IMG,
            vehiclePhoto:
              "https://placehold.co/400x260/dcfce7/16a34a?text=Vehicle+Photo",
          },
        },
        {
          id: 7,
          name: "Omar Khalid",
          email: "omar.k@mail.com",
          phone: "+20 102 777 8899",
          accountType: "driver",
          status: "pending",
          region: "Alexandria – Smouha",
          submittedAt: "2024-12-28",
          vehicle: {
            type: "Bicycle",
            model: "Trek FX3",
            licenseNumber: "N/A",
          },
          documents: {
            nationalIdFront: DOC_IMG,
            nationalIdBack: null,
            driverLicense: null,
            vehicleRegistration: null,
            vehiclePhoto: null,
          },
        },
        {
          id: 8,
          name: "Rania Adel",
          email: "rania.adel@mail.com",
          phone: "+20 103 888 9900",
          accountType: "driver",
          status: "suspended",
          region: "Cairo – Maadi",
          submittedAt: "2024-09-12",
          vehicle: {
            type: "Motorcycle",
            model: "Honda CB150R",
            licenseNumber: "ف ر س 9012",
          },
          documents: {
            nationalIdFront: DOC_IMG,
            nationalIdBack: DOC_IMG,
            driverLicense: DOC_IMG,
            vehicleRegistration: DOC_IMG,
            vehiclePhoto:
              "https://placehold.co/400x260/fef3c7/d97706?text=Vehicle+Photo",
          },
        },
      ];

      this.loading = false;
    },

    /* ══════ STATUS MANAGEMENT ══════ */
    async updateStatus(id, newStatus) {
      const user = this.users.find((u) => u.id === id);
      if (!user) return;
      const oldStatus = user.status;
      user.status = newStatus;

      const label =
        {
          active: oldStatus === "suspended" ? "Reactivated" : "Approved",
          suspended: "Suspended",
          rejected: "Rejected",
        }[newStatus] || "Updated";
      const type =
        { active: "success", suspended: "warning", rejected: "error" }[
          newStatus
        ] || "success";

      store.showToast({
        type,
        title: `Account ${label}`,
        message: `${user.name} has been ${label.toLowerCase()} successfully.`,
      });

      try {
        await axios.patch(`${this.apiEndpoint}${id}/status`, {
          status: newStatus,
        });
      } catch {
        /* optimistic */
      }
    },

    updateStatusFromModal(newStatus) {
      if (!this.selectedUser) return;
      this.updateStatus(this.selectedUser.id, newStatus);
      // Keep modal open so admin can see updated badge
    },

    /* ══════ REJECT FLOW ══════ */
    openRejectDialog(user) {
      this.userToReject = user;
      this.rejectionReason = "";
      this.rejectSubmitted = false;
      this.rejectFromModal = false;
      this.showRejectModal = true;
    },
    openRejectDialogFromModal() {
      this.userToReject = this.selectedUser;
      this.rejectionReason = "";
      this.rejectSubmitted = false;
      this.rejectFromModal = true;
      this.showRejectModal = true;
    },
    async executeReject() {
      this.rejectSubmitted = true;
      if (!this.rejectionReason.trim()) return;

      const user = this.userToReject;
      this.showRejectModal = false;

      await this.updateStatus(user.id, "rejected");
      // Store reason in request data (real API call would include it)
      try {
        await axios.patch(`${this.apiEndpoint}${user.id}/status`, {
          status: "rejected",
          rejectionReason: this.rejectionReason.trim(),
        });
      } catch {
        /* optimistic already done */
      }
    },

    /* ══════ DELETE ══════ */
    confirmDeleteUser(user) {
      this.userToDelete = user;
      this.showDeleteConfirm = true;
    },
    async executeDeleteUser() {
      this.showDeleteConfirm = false;
      if (!this.userToDelete) return;
      const { name, id } = this.userToDelete;
      this.userToDelete = null;
      try {
        await axios.delete(`${this.apiEndpoint}${id}`);
        this.users = this.users.filter((u) => u.id !== id);
        if (this.selectedUser?.id === id) this.showDetailsModal = false;
        store.showToast({
          type: "success",
          title: "Account Deleted",
          message: `${name}'s account has been permanently deleted.`,
        });
      } catch {
        store.showToast({
          type: "error",
          title: "Delete Failed",
          message: "Could not delete the account. Please try again.",
        });
      }
    },

    /* ══════ DETAILS MODAL ══════ */
    openDetails(user) {
      this.selectedUser = user;
      this.showDetailsModal = true;
    },

    /* ══════ DISHES ══════ */
    updateDishStatus(dish, status) {
      dish.status = status;
      store.showToast({
        type: status === "approved" ? "success" : "error",
        title: `Dish ${capitalize(status)}`,
        message: `"${dish.name}" has been ${status}.`,
      });
    },

    /* ══════ IMAGE PREVIEW ══════ */
    openImagePreview(url) {
      if (url) this.previewImageUrl = url;
    },

    /* ══════ HELPERS ══════ */
    getInitials(name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();
    },
    formatDate(d) {
      return new Date(d).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
    capitalize(s) {
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
    },
    getStatusClass(s) {
      return (
        {
          active: "badge-active",
          pending: "badge-pending",
          suspended: "badge-suspended",
          rejected: "badge-rejected",
        }[s] || ""
      );
    },
    getStatusIcon(s) {
      return (
        {
          active: "bi bi-check-circle-fill",
          pending: "bi bi-clock-fill",
          suspended: "bi bi-slash-circle-fill",
          rejected: "bi bi-x-circle-fill",
        }[s] || "bi bi-question-circle"
      );
    },
    getDishStatusClass(s) {
      return (
        {
          approved: "dish-approved",
          pending: "dish-pending",
          rejected: "dish-rejected",
        }[s] || ""
      );
    },
  },
};

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}
</script>

<style scoped>
/* ══ Page ══════════════════════════════════════════════════════════════════ */
.activate-page {
  max-width: 1200px;
}

/* ══ Header stats ══════════════════════════════════════════════════════════ */
.header-stats {
  display: flex;
  align-items: center;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--r-xl);
  padding: 14px 20px;
  box-shadow: var(--shadow-sm);
}
.hstat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 18px;
}
.hstat-num {
  font-family: var(--font-display);
  font-size: 1.5rem;
  line-height: 1;
}
.hstat-label {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--text-muted);
  margin-top: 2px;
}
.hstat-divider {
  width: 1px;
  height: 36px;
  background: var(--border);
}
@media (max-width: 800px) {
  .header-stats {
    display: none;
  }
}

/* ══ Filter bar ════════════════════════════════════════════════════════════ */
.filter-card {
  margin-bottom: 16px;
}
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
.filter-divider {
  width: 1px;
  height: 28px;
  background: var(--border);
  flex-shrink: 0;
}
.filter-tabs {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.filter-tab {
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: var(--r-md);
  padding: 7px 12px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.18s;
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-body);
}
.filter-tab:hover {
  border-color: var(--brand);
  color: var(--brand);
  background: var(--brand-pale);
}
.filter-tab.active {
  background: linear-gradient(135deg, var(--brand), var(--brand-light));
  border-color: transparent;
  color: #fff;
  box-shadow: var(--shadow-brand);
}
.tab-count {
  background: rgba(255, 255, 255, 0.25);
  color: inherit;
  font-size: 0.65rem;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 99px;
}
.filter-tab:not(.active) .tab-count {
  background: var(--border);
  color: var(--text-muted);
}

/* ══ Account type badges ════════════════════════════════════════════════════ */
.badge-type-chef {
  background: #fdf3e7;
  color: var(--brand);
}
.badge-type-driver {
  background: #dbeafe;
  color: var(--info);
}

/* ══ Rejected badge ════════════════════════════════════════════════════════ */
.badge-rejected {
  background: var(--danger-bg);
  color: var(--danger);
}

/* ══ Table cells ═══════════════════════════════════════════════════════════ */
.profile-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}
.avatar-lg {
  width: 42px;
  height: 42px;
  font-size: 0.9375rem;
}
.profile-info {
  display: flex;
  flex-direction: column;
}
.profile-name {
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--text-primary);
}
.profile-email {
  font-size: 0.78rem;
  color: var(--text-muted);
}
.date-text {
  font-size: 0.875rem;
  color: var(--text-secondary);
}
.region-text {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

/* ══ Action buttons ════════════════════════════════════════════════════════ */
.action-cell {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
.action-menu {
  position: relative;
}

.menu-trigger {
  width: 36px;
  height: 36px;
  border-radius: 10px;
}
.action-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;

  width: 240px;

  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;

  overflow: hidden;

  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08), 0 6px 12px rgba(0, 0, 0, 0.04);

  z-index: 100;
}

.dropdown-item {
  width: 100%;

  border: none;
  background: transparent;

  display: flex;
  align-items: center;
  gap: 12px;

  padding: 12px 16px;

  font-size: 0.875rem;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;
}

.dropdown-item:hover {
  background: var(--bg);
}

.dropdown-item i {
  width: 18px;
  text-align: center;
}

.dropdown-item.success {
  color: var(--success);
}

.dropdown-item.warning {
  color: var(--warning);
}

.dropdown-item.info {
  color: var(--info);
}

.dropdown-item.danger {
  color: var(--danger);
}

.dropdown-divider {
  height: 1px;
  background: var(--border);
  margin: 4px 0;
}
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: all 0.18s ease;
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.btn-action {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 13px;
  border-radius: var(--r-sm);
  border: none;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.18s;
  font-family: var(--font-body);
}
.btn-action.view {
  background: var(--bg);
  color: var(--text-secondary);
  border: 1.5px solid var(--border);
}
.btn-action.view:hover {
  color: var(--brand);
  border-color: var(--brand);
  background: var(--brand-pale);
}
.btn-action.approve {
  background: var(--success-bg);
  color: var(--success);
}
.btn-action.approve:hover:not(:disabled) {
  background: var(--success);
  color: #fff;
}
.btn-action.reject {
  background: var(--danger-bg);
  color: var(--danger);
}
.btn-action.reject:hover:not(:disabled) {
  background: var(--danger);
  color: #fff;
}
.btn-action.suspend {
  background: var(--warning-bg);
  color: var(--warning);
}
.btn-action.suspend:hover {
  background: var(--warning);
  color: #fff;
}
.btn-action.reactivate {
  background: var(--info-bg);
  color: var(--info);
}
.btn-action.reactivate:hover {
  background: var(--info);
  color: #fff;
}
.btn-action:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.btn-xs {
  padding: 4px 10px;
  font-size: 0.72rem;
}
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
.btn-icon-sq.danger:hover {
  background: var(--danger-bg);
  color: var(--danger);
  border-color: var(--danger);
}

/* ══ Details Modal ═════════════════════════════════════════════════════════ */
.details-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(28, 25, 23, 0.52);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
  padding: 16px;
}
.details-modal {
  background: var(--bg-card);
  border: 1.5px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 24px 80px rgba(28, 25, 23, 0.2);
  width: 100%;
  max-width: 820px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Header */
.details-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  background: var(--bg);
}
.details-header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}
.avatar-xl {
  width: 52px !important;
  height: 52px !important;
  font-size: 1.1rem !important;
}
.details-name {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: var(--text-primary);
  margin: 0 0 6px;
}
.details-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.modal-close-btn {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-muted);
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s;
}
.modal-close-btn:hover {
  color: var(--danger);
  border-color: var(--danger);
  background: var(--danger-bg);
}

/* Body */
.details-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 24px 4px;
}
.details-section {
  padding: 20px 0;
  border-bottom: 1px solid var(--border);
}
.details-section:last-child {
  border-bottom: none;
}
.section-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}
.section-icon {
  color: var(--brand);
  font-size: 1rem;
}
.section-heading {
  font-size: 0.875rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Info grid */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.info-full {
  grid-column: 1 / -1;
}
.info-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.info-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--text-muted);
}
.info-value {
  font-size: 0.9rem;
  color: var(--text-primary);
  font-weight: 500;
}
.license-plate {
  font-family: monospace;
  letter-spacing: 2px;
  background: var(--brand-pale);
  color: var(--brand);
  padding: 3px 10px;
  border-radius: 6px;
  display: inline-block;
  font-weight: 700;
}

/* Documents grid */
.docs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
}
.doc-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.doc-preview {
  width: 100%;
  aspect-ratio: 4/3;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  background: var(--bg);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.doc-preview:hover {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px var(--brand-glow);
}
.doc-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.doc-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 1.6rem;
}
.doc-overlay {
  position: absolute;
  inset: 0;
  background: rgba(28, 25, 23, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.2rem;
  opacity: 0;
  transition: opacity 0.2s;
}
.doc-preview:hover .doc-overlay {
  opacity: 1;
}
.doc-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: center;
}

/* Dishes grid */
.dishes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 14px;
}
.dish-card {
  border: 1.5px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  background: var(--bg-card);
  transition: box-shadow 0.2s;
}
.dish-card:hover {
  box-shadow: 0 6px 20px rgba(28, 25, 23, 0.08);
}
.dish-image-wrap {
  position: relative;
}
.dish-image {
  width: 100%;
  height: 140px;
  object-fit: cover;
  display: block;
}
.dish-image-placeholder {
  height: 140px;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 2rem;
}
.dish-status-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 0.67rem;
  font-weight: 800;
  padding: 3px 9px;
  border-radius: 99px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.dish-approved {
  background: var(--success-bg);
  color: var(--success);
}
.dish-pending {
  background: var(--warning-bg);
  color: var(--warning);
}
.dish-rejected {
  background: var(--danger-bg);
  color: var(--danger);
}
.dish-body {
  padding: 12px;
}
.dish-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 4px;
}
.dish-desc {
  font-size: 0.78rem;
  color: var(--text-secondary);
  margin: 0 0 10px;
  line-height: 1.45;
}
.dish-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}
.dish-price {
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--brand);
}
.dish-actions {
  display: flex;
  gap: 5px;
}

/* Footer */
.details-footer {
  padding: 16px 24px 18px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  flex-shrink: 0;
  background: var(--bg);
}
.footer-actions-right {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* ══ Reject Modal ══════════════════════════════════════════════════════════ */
.reject-modal {
  background: var(--bg-card);
  border: 1.5px solid var(--border);
  border-radius: 18px;
  box-shadow: 0 24px 80px rgba(28, 25, 23, 0.2);
  width: 100%;
  max-width: 500px;
  overflow: hidden;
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
  min-height: 90px;
}
.is-invalid {
  border-color: var(--danger) !important;
}
.invalid-msg {
  font-size: 0.75rem;
  color: var(--danger);
}

/* ══ Lightbox ══════════════════════════════════════════════════════════════ */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
  cursor: zoom-out;
}
.lightbox-inner {
  position: relative;
  max-width: 860px;
  width: 100%;
}
.lightbox-img {
  width: 100%;
  border-radius: 12px;
  display: block;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}
.lightbox-close {
  position: absolute;
  top: -14px;
  right: -14px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fff;
  border: none;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
  transition: all 0.2s;
}
.lightbox-close:hover {
  background: var(--danger);
  color: #fff;
}

/* ══ Confirm icon (used inline) ════════════════════════════════════════════ */
.confirm-icon {
  flex-shrink: 0;
}
.icon-danger {
  background: var(--danger-bg);
  color: var(--danger);
}

/* ══ Row animation ═════════════════════════════════════════════════════════ */
.chief-row {
  transition: background 0.15s;
}

/* ══ Modal transitions ═════════════════════════════════════════════════════ */
.modal-fade-enter-active {
  transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}
.modal-fade-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-from .details-modal,
.modal-fade-enter-from .reject-modal {
  transform: scale(0.96) translateY(16px);
}
.modal-fade-leave-to .details-modal,
.modal-fade-leave-to .reject-modal {
  transform: scale(0.97);
}

/* ══ Responsive ════════════════════════════════════════════════════════════ */
@media (max-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
  .docs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .dishes-grid {
    grid-template-columns: 1fr;
  }
  .action-cell {
    justify-content: flex-start;
  }
  .details-modal {
    max-height: 95vh;
    border-radius: 16px;
  }
}
</style>
