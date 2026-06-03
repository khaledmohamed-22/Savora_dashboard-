<template>
  <div class="subcategories-page">
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">Content</div>
        <h1 class="page-title">Subcategories</h1>
        <p class="page-subtitle">
          Add subcategories under existing categories to refine your menu.
        </p>
      </div>
    </div>

    <!-- Add / Edit Form Card -->
    <div class="pcard form-card">
      <div class="pcard-header">
        <div style="display: flex; align-items: center; gap: 10px">
          <span class="card-heading-icon">
            <i
              :class="editingId ? 'bi bi-pencil-fill' : 'bi bi-diagram-3-fill'"
            ></i>
          </span>
          <h5>{{ editingId ? "Edit Subcategory" : "Add New Subcategory" }}</h5>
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
          <div class="form-field" style="flex: 1; min-width: 180px">
            <label class="field-label">Parent Category</label>
            <div class="field-icon-wrap">
              <i class="field-icon bi bi-folder2-open"></i>
              <select class="field-select" v-model="form.categoryId">
                <option value="" disabled>Select category</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                  {{ cat.name }}
                </option>
              </select>
            </div>
          </div>
          <div class="form-field" style="flex: 1.6; min-width: 200px">
            <label class="field-label">Subcategory Name</label>
            <div class="field-icon-wrap">
              <i class="field-icon bi bi-tag-fill"></i>
              <input
                class="field-input"
                type="text"
                v-model="form.name"
                placeholder="e.g., Spicy Wings, Vegan Options"
                @keyup.enter="
                  editingId ? updateSubcategory() : addSubcategory()
                "
              />
            </div>
          </div>
          <button
            v-if="editingId"
            class="btn-brand add-btn"
            @click="updateSubcategory"
            :disabled="!form.name.trim() || !form.categoryId"
          >
            <i class="bi bi-check-lg"></i> Update
          </button>
          <button
            v-else
            class="btn-brand add-btn"
            @click="addSubcategory"
            :disabled="!form.name.trim() || !form.categoryId"
          >
            <i class="bi bi-plus-lg"></i> Add
          </button>
        </div>
      </div>
    </div>

    <!-- Subcategories Table -->
    <div class="pcard">
      <div class="pcard-header">
        <h5>
          All Subcategories
          <span class="count-badge">{{ subcategories.length }}</span>
        </h5>
        <div class="header-filters" v-if="categories.length">
          <select class="filter-select" v-model="filterCatId">
            <option value="">All Categories</option>
            <option v-for="c in categories" :key="c.id" :value="c.id">
              {{ c.name }}
            </option>
          </select>
          <div class="search-field">
            <i class="bi bi-search search-ico-sm"></i>
            <input
              type="text"
              v-model="searchQ"
              placeholder="Search..."
              class="search-inp-sm"
            />
          </div>
        </div>
      </div>
      <div class="pcard-body no-pad">
        <!-- Loading -->
        <div v-if="loading" class="loading-rows" style="padding: 16px">
          <div v-for="n in 4" :key="n" class="loading-row">
            <div class="skeleton" style="height: 13px; width: 40px"></div>
            <div
              class="skeleton"
              style="height: 22px; width: 100px; border-radius: 99px"
            ></div>
            <div class="skeleton" style="height: 13px; flex: 1"></div>
            <div class="skeleton" style="height: 28px; width: 32px"></div>
          </div>
        </div>
        <!-- Empty -->
        <div v-else-if="!filteredSubs.length" class="empty-state">
          <div class="empty-state-icon"><i class="bi bi-diagram-3"></i></div>
          <h6>
            {{
              subcategories.length === 0
                ? "No subcategories yet"
                : "No results found"
            }}
          </h6>
          <p>
            {{
              subcategories.length === 0
                ? "Add subcategories to organize your menu items."
                : "Try adjusting your filters."
            }}
          </p>
        </div>
        <!-- Table -->
        <div v-else class="table-responsive">
          <table class="premium-table">
            <thead>
              <tr>
                <th style="width: 72px">ID</th>
                <th>Parent Category</th>
                <th>Subcategory Name</th>
                <th
                  style="width: 120px; text-align: right; padding-right: 20px"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="sub in filteredSubs"
                :key="sub.id"
                :class="{ 'editing-row': editingId === sub.id }"
              >
                <td>
                  <span class="id-badge">#{{ sub.id }}</span>
                </td>
                <td>
                  <span class="badge-pill badge-category">
                    <i class="bi bi-folder2"></i>
                    {{ getCategoryName(sub.categoryId) }}
                  </span>
                </td>
                <td>
                  <div class="sub-row">
                    <span class="sub-dot"></span>
                    <span class="sub-name">{{ sub.name }}</span>
                  </div>
                </td>
                <td>
                  <div class="table-actions">
                    <button
                      class="btn-icon-sq edit"
                      @click="startEdit(sub)"
                      title="Edit"
                    >
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button
                      class="btn-icon-sq danger"
                      @click="confirmDelete(sub)"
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
      title="Delete Subcategory"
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
  name: "SubcategoriesPage",
  components: { ConfirmDialog },
  data() {
    return {
      form: { name: "", categoryId: "" },
      categories: [],
      subcategories: [],
      searchQ: "",
      filterCatId: "",
      loading: false,
      editingId: null,
      confirmVisible: false,
      confirmTarget: null,
      apiCategories:
        "https://misschief-developing-2.onrender.com/api/v1/categories/",
      apiSubcategories:
        "https://misschief-developing-2.onrender.com/api/v1/subcategories/",
    };
  },
  mounted() {
    this.fetchCategories();
    this.fetchSubcategories();
  },
  computed: {
    filteredSubs() {
      return this.subcategories.filter((s) => {
        const matchSearch =
          !this.searchQ ||
          s.name.toLowerCase().includes(this.searchQ.toLowerCase());
        const matchCat = !this.filterCatId || s.categoryId == this.filterCatId;
        return matchSearch && matchCat;
      });
    },
  },
  methods: {
    async fetchCategories() {
      try {
        const res = await axios.get(this.apiCategories);
        this.categories = res.data;
      } catch {
        /**/
      }
    },
    async fetchSubcategories() {
      this.loading = true;
      try {
        const res = await axios.get(this.apiSubcategories);
        this.subcategories = res.data;
      } catch {
        this.subcategories = [];
      } finally {
        this.loading = false;
      }
    },
    async addSubcategory() {
      if (!this.form.name.trim() || !this.form.categoryId) return;
      try {
        await axios.post(this.apiSubcategories, {
          name: this.form.name,
          categoryId: this.form.categoryId,
        });
        store.showToast({
          type: "success",
          title: "Subcategory Added",
          message: `"${this.form.name}" has been added successfully.`,
        });
        this.form.name = "";
        this.form.categoryId = "";
        this.fetchSubcategories();
      } catch {
        store.showToast({
          type: "error",
          title: "Error",
          message: "Failed to add subcategory.",
        });
      }
    },
    startEdit(sub) {
      this.editingId = sub.id;
      this.form.name = sub.name;
      this.form.categoryId = sub.categoryId;
    },
    cancelEdit() {
      this.editingId = null;
      this.form.name = "";
      this.form.categoryId = "";
    },
    async updateSubcategory() {
      if (!this.form.name.trim() || !this.form.categoryId || !this.editingId)
        return;
      try {
        await axios.put(`${this.apiSubcategories}${this.editingId}`, {
          name: this.form.name,
          categoryId: this.form.categoryId,
        });
        store.showToast({
          type: "success",
          title: "Subcategory Updated",
          message: `Subcategory has been updated to "${this.form.name}".`,
        });
        this.editingId = null;
        this.form.name = "";
        this.form.categoryId = "";
        this.fetchSubcategories();
      } catch {
        store.showToast({
          type: "error",
          title: "Error",
          message: "Failed to update subcategory.",
        });
      }
    },
    confirmDelete(sub) {
      this.confirmTarget = sub;
      this.confirmVisible = true;
    },
    async executeDelete() {
      this.confirmVisible = false;
      if (!this.confirmTarget) return;
      const target = this.confirmTarget;
      this.confirmTarget = null;
      try {
        await axios.delete(`${this.apiSubcategories}${target.id}`);
        store.showToast({
          type: "success",
          title: "Subcategory Deleted",
          message: `"${target.name}" has been deleted.`,
        });
        if (this.editingId === target.id) {
          this.cancelEdit();
        }
        this.fetchSubcategories();
      } catch {
        store.showToast({
          type: "error",
          title: "Error",
          message: "Failed to delete subcategory.",
        });
      }
    },
    getCategoryName(id) {
      const cat = this.categories.find((c) => c.id == id);
      return cat ? cat.name : "Unknown";
    },
  },
};
</script>

<style scoped>
.subcategories-page {
  max-width: 960px;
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
  flex-wrap: wrap;
}
.add-btn {
  height: 46px;
  padding: 0 20px;
  align-self: flex-end;
  margin-top: 24px;
}
.cancel-btn {
  font-size: 0.85rem;
  gap: 4px;
}
@media (max-width: 700px) {
  .add-btn {
    width: 100%;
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
.header-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.filter-select {
  border: 1.5px solid var(--border);
  background: var(--bg);
  border-radius: var(--r-md);
  padding: 7px 12px;
  font-size: 0.8rem;
  color: var(--text-primary);
  font-family: var(--font-body);
  outline: none;
  cursor: pointer;
}
.filter-select:focus {
  border-color: var(--brand);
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
  width: 110px;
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
.sub-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.sub-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand-light);
  flex-shrink: 0;
}
.sub-name {
  font-weight: 600;
  font-size: 0.9rem;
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
