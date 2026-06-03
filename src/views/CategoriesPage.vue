<template>
  <div class="categories-page">
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">Content</div>
        <h1 class="page-title">Food Categories</h1>
        <p class="page-subtitle">
          Organize your menu structure with top-level food categories.
        </p>
      </div>
    </div>

    <!-- Add / Edit Category Card -->
    <div class="pcard form-card">
      <div class="pcard-header">
        <div style="display: flex; align-items: center; gap: 10px">
          <span class="card-heading-icon">
            <i
              :class="
                editingId ? 'bi bi-pencil-fill' : 'bi bi-plus-circle-fill'
              "
            ></i>
          </span>
          <h5>{{ editingId ? "Edit Category" : "Add New Category" }}</h5>
        </div>
        <button
          v-if="editingId"
          class="btn-ghost cancel-btn"
          @click="cancelEdit"
        >
          <i class="bi bi-x-lg"></i> Cancel
        </button>
      </div>
      <div class="pcard-body">
        <div class="add-row">
          <div class="form-field" style="flex: 1">
            <label class="field-label">Category Name</label>
            <div class="field-icon-wrap">
              <i class="field-icon bi bi-tag"></i>
              <input
                class="field-input"
                type="text"
                v-model="form.name"
                placeholder="e.g., Appetizers, Desserts, Main Course"
                @keyup.enter="editingId ? updateCategory() : addCategory()"
              />
            </div>
          </div>
          <button
            v-if="editingId"
            class="btn-brand add-btn"
            @click="updateCategory"
            :disabled="!form.name.trim()"
          >
            <i class="bi bi-check-lg"></i> Update
          </button>
          <button
            v-else
            class="btn-brand add-btn"
            @click="addCategory"
            :disabled="!form.name.trim()"
          >
            <i class="bi bi-plus-lg"></i> Add Category
          </button>
        </div>
      </div>
    </div>

    <!-- Categories Table -->
    <div class="pcard">
      <div class="pcard-header">
        <h5>
          All Categories
          <span class="count-badge">{{ categories.length }}</span>
        </h5>
        <div class="search-field" v-if="categories.length > 0">
          <i class="bi bi-search search-ico-sm"></i>
          <input
            type="text"
            v-model="searchQ"
            placeholder="Filter..."
            class="search-inp-sm"
          />
        </div>
      </div>
      <div class="pcard-body no-pad">
        <!-- Loading -->
        <div v-if="loading" class="loading-rows" style="padding: 16px">
          <div v-for="n in 4" :key="n" class="loading-row">
            <div class="skeleton" style="height: 13px; width: 40px"></div>
            <div
              class="skeleton"
              style="height: 13px; width: 200px; flex: 1"
            ></div>
            <div class="skeleton" style="height: 28px; width: 32px"></div>
          </div>
        </div>
        <!-- Empty -->
        <div v-else-if="!filteredCategories.length" class="empty-state">
          <div class="empty-state-icon"><i class="bi bi-tags"></i></div>
          <h6>
            {{
              categories.length === 0 ? "No categories yet" : "No results found"
            }}
          </h6>
          <p>
            {{
              categories.length === 0
                ? "Add your first category using the form above."
                : "Try a different search term."
            }}
          </p>
        </div>
        <!-- Table -->
        <div v-else class="table-responsive">
          <table class="premium-table">
            <thead>
              <tr>
                <th style="width: 80px">ID</th>
                <th>Category Name</th>
                <th
                  style="width: 140px; text-align: right; padding-right: 20px"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="cat in filteredCategories"
                :key="cat.id"
                :class="{ 'editing-row': editingId === cat.id }"
              >
                <td>
                  <span class="id-badge">#{{ cat.id }}</span>
                </td>
                <td>
                  <div class="cat-row">
                    <span class="cat-dot"></span>
                    <span class="cat-name">{{ cat.name }}</span>
                  </div>
                </td>
                <td>
                  <div class="table-actions">
                    <button
                      class="btn-icon-sq edit"
                      @click="startEdit(cat)"
                      title="Edit"
                    >
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button
                      class="btn-icon-sq danger"
                      @click="confirmDelete(cat)"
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
      </div>
    </div>

    <!-- Confirm Dialog -->
    <ConfirmDialog
      :visible="confirmVisible"
      title="Delete Category"
      :message="`Are you sure you want to delete '${
        confirmTarget?.name || ''
      }'? This action cannot be undone.`"
      confirmLabel="Delete"
      confirmType="danger"
      @confirm="executeDelete"
      @cancel="confirmVisible = false"
    />
  </div>
</template>

<script>
import axios from "axios";
import store from "@/store";
import ConfirmDialog from "@/components/ConfirmDialog.vue";

export default {
  name: "CategoriesPage",
  components: { ConfirmDialog },
  data() {
    return {
      form: { name: "" },
      categories: [],
      searchQ: "",
      loading: false,
      editingId: null,
      confirmVisible: false,
      confirmTarget: null,
      apiEndpoint:
        "https://misschief-developing-2.onrender.com/api/v1/categories/",
    };
  },
  mounted() {
    this.fetchCategories();
  },
  computed: {
    filteredCategories() {
      if (!this.searchQ.trim()) return this.categories;
      const q = this.searchQ.toLowerCase();
      return this.categories.filter((c) => c.name.toLowerCase().includes(q));
    },
  },
  methods: {
    async fetchCategories() {
      this.loading = true;
      try {
        const res = await axios.get(this.apiEndpoint);
        this.categories = res.data;
      } catch {
        this.categories = [];
      } finally {
        this.loading = false;
      }
    },
    async addCategory() {
      if (!this.form.name.trim()) return;
      try {
        await axios.post(this.apiEndpoint, { name: this.form.name });
        store.showToast({
          type: "success",
          title: "Category Added",
          message: `"${this.form.name}" has been added successfully.`,
        });
        this.form.name = "";
        this.fetchCategories();
      } catch {
        store.showToast({
          type: "error",
          title: "Error",
          message: "Failed to add category.",
        });
      }
    },
    startEdit(cat) {
      this.editingId = cat.id;
      this.form.name = cat.name;
    },
    cancelEdit() {
      this.editingId = null;
      this.form.name = "";
    },
    async updateCategory() {
      if (!this.form.name.trim() || !this.editingId) return;
      try {
        await axios.put(`${this.apiEndpoint}${this.editingId}`, {
          name: this.form.name,
        });
        store.showToast({
          type: "success",
          title: "Category Updated",
          message: `Category has been updated to "${this.form.name}".`,
        });
        this.editingId = null;
        this.form.name = "";
        this.fetchCategories();
      } catch {
        store.showToast({
          type: "error",
          title: "Error",
          message: "Failed to update category.",
        });
      }
    },
    confirmDelete(cat) {
      this.confirmTarget = cat;
      this.confirmVisible = true;
    },
    async executeDelete() {
      this.confirmVisible = false;
      if (!this.confirmTarget) return;
      const target = this.confirmTarget;
      this.confirmTarget = null;
      try {
        await axios.delete(`${this.apiEndpoint}${target.id}`);
        store.showToast({
          type: "success",
          title: "Category Deleted",
          message: `"${target.name}" has been deleted.`,
        });
        if (this.editingId === target.id) {
          this.cancelEdit();
        }
        this.fetchCategories();
      } catch {
        store.showToast({
          type: "error",
          title: "Error",
          message: "Failed to delete category.",
        });
      }
    },
  },
};
</script>

<style scoped>
.categories-page {
  max-width: 860px;
}
.form-card {
  margin-bottom: 20px;
}
.card-heading-icon {
  width: 32px;
  height: 32px;
  background: var(--brand-pale);
  color: var(--brand);
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}
.add-row {
  display: flex;
  align-items: flex-end;
  gap: 14px;
}
.add-btn {
  height: 46px;
  padding: 0 20px;
  align-self: flex-end;
  margin-top: 24px;
  white-space: nowrap;
}
.cancel-btn {
  font-size: 0.85rem;
  gap: 4px;
}
@media (max-width: 600px) {
  .add-row {
    flex-direction: column;
  }
  .add-btn {
    width: 100%;
    margin-top: 8px;
    justify-content: center;
  }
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
.search-field {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: var(--r-md);
  padding: 7px 12px;
}
.search-ico-sm {
  color: var(--text-muted);
  font-size: 0.8rem;
}
.search-inp-sm {
  border: none;
  background: none;
  outline: none;
  font-size: 0.8rem;
  color: var(--text-primary);
  width: 120px;
  font-family: var(--font-body);
}
.search-inp-sm::placeholder {
  color: var(--text-muted);
}

.id-badge {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
}
.cat-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cat-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brand), var(--brand-light));
  flex-shrink: 0;
}
.cat-name {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-primary);
}
.table-actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}
.editing-row {
  background: var(--brand-pale) !important;
}

.loading-rows {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.loading-row {
  display: flex;
  align-items: center;
  gap: 16px;
}
</style>
