import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AvailabilityPage from "@/views/AvailabilityPage.vue";
import CategoriesPage from "@/views/CategoriesPage.vue";
import SubcategoriesPage from "@/views/Subcategories page.vue";
import UserActiavtionCenter from "@/views/UserActiavtionCenter.vue";
import UsersPage from "@/views/UsersPage.vue";
import AnalyticsPage from "@/views/AnalyticsPage.vue";
import ReportsPage from "@/views/ReportsPage.vue";
import MembershipPlans from "@/views/MembershipPlans.vue"; // ← NEW

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/availability",
    name: "availability",
    component: AvailabilityPage,
  },
  {
    path: "/Categories",
    name: "Categories",
    component: CategoriesPage,
  },
  {
    path: "/Subcategories",
    name: "Subcategories",
    component: SubcategoriesPage,
  },
  {
    path: "/Activate",
    name: "Activate",
    component: UserActiavtionCenter,
  },
  {
    path: "/users",
    name: "Users",
    component: UsersPage,
  },
  {
    path: "/analytics",
    name: "Analytics",
    component: AnalyticsPage,
  },
  {
    path: "/reports",
    name: "Reports",
    component: ReportsPage,
  },
  // ─── NEW ───────────────────────────────────────────────────────────
  {
    path: "/membership-plans",
    name: "MembershipPlans",
    component: MembershipPlans,
  },
  // ──────────────────────────────────────────────────────────────────
  {
    path: "/about",
    name: "about",
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/AboutView.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
