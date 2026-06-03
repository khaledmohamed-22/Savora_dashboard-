/**
 * membershipService.js
 * Mock Axios-style API layer for Membership Plans.
 * Replace the mock functions with real axios calls when the backend is ready.
 */

// import axios from "axios";

// // When the real API is live, change this base URL:
// const BASE_URL = "/api/v1/membership";

/* ─── Mock data store ──────────────────────────────────────────────── */

let _plans = [
  {
    id: 1,
    name: "Silver",
    tier: "silver",
    monthlyPrice: 9.99,
    annualPrice: 99.99,
    description: "Perfect for individuals starting out on the platform.",
    status: "active",
    features: [
      "Basic Access",
      "Limited Orders (up to 10/month)",
      "Basic Analytics",
      "Email Support",
      "Standard Profile Badge",
    ],
  },
  {
    id: 2,
    name: "Gold",
    tier: "gold",
    monthlyPrice: 24.99,
    annualPrice: 249.99,
    description:
      "For growing businesses that need advanced tools and insights.",
    status: "active",
    features: [
      "Everything in Silver",
      "Priority Listings",
      "Advanced Analytics",
      "Faster Withdrawals",
      "Priority Support",
    ],
  },
  {
    id: 3,
    name: "Platinum",
    tier: "platinum",
    monthlyPrice: 49.99,
    annualPrice: 499.99,
    description:
      "Enterprise-grade features with dedicated support for top earners.",
    status: "active",
    features: [
      "Everything in Gold",
      "Featured Placement",
      "Unlimited Orders",
      "Premium Insights Dashboard",
      "Dedicated Account Manager",
      "VIP Support (24/7)",
    ],
  },
];

let _subscribers = Array.from({ length: 32 }, (_, i) => {
  const plans = ["Silver", "Gold", "Platinum"];
  const statuses = ["Paid", "Paid", "Paid", "Pending", "Overdue"];
  const plan = plans[i % 3];
  const start = new Date(2024, (i * 3) % 12, (i % 28) + 1);
  const expiry = new Date(start);
  expiry.setFullYear(expiry.getFullYear() + 1);
  const names = [
    "Ahmed Hassan",
    "Layla Ibrahim",
    "Omar Khalid",
    "Sara Youssef",
    "Khaled Mansour",
    "Nour El-Din",
    "Fatma Mostafa",
    "Tariq Saleh",
    "Rana Ashraf",
    "Youssef Adel",
    "Mona Gamal",
    "Amr Fathy",
    "Hana Walid",
    "Karim Nasser",
    "Dina Samir",
    "Sherif Hossam",
    "Yasmin Reda",
    "Mahmoud Ali",
    "Randa Ibrahim",
    "Samy Tawfik",
    "Noha Magdy",
    "Hossam Fouad",
    "Lobna Kamel",
    "Wael Abdou",
    "Samira Zaki",
    "Bassem Nagy",
    "Irene Fawzy",
    "Ziad Hamdy",
    "Mariam Sobhy",
    "Essam Lotfy",
    "Ghada Ramzy",
    "Tamer Ezzat",
  ];
  return {
    id: i + 1,
    name: names[i],
    email: `${names[i].toLowerCase().replace(" ", ".")}@example.com`,
    plan,
    startDate: start.toISOString().split("T")[0],
    expiryDate: expiry.toISOString().split("T")[0],
    paymentStatus: statuses[i % statuses.length],
  };
});

let _stats = {
  totalSubscribers: _subscribers.length,
  silverMembers: _subscribers.filter((s) => s.plan === "Silver").length,
  goldMembers: _subscribers.filter((s) => s.plan === "Gold").length,
  platinumMembers: _subscribers.filter((s) => s.plan === "Platinum").length,
  monthlyRevenue: 4312.5,
  annualRevenue: 43125.0,
};

const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms));

/* ─── Public API ────────────────────────────────────────────────────── */

export const membershipService = {
  /** GET /membership/plans */
  async getPlans() {
    await delay(600);
    return { data: JSON.parse(JSON.stringify(_plans)) };
  },

  /** PUT /membership/plans/:id */
  async updatePlan(id, payload) {
    await delay(700);
    const idx = _plans.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Plan not found");
    _plans[idx] = { ..._plans[idx], ...payload };
    return { data: { ..._plans[idx] } };
  },

  /** GET /membership/stats */
  async getStats() {
    await delay(400);
    return { data: { ..._stats } };
  },

  /** GET /membership/subscribers */
  async getSubscribers() {
    await delay(600);
    return { data: JSON.parse(JSON.stringify(_subscribers)) };
  },

  /** GET /membership/subscribers/:id */
  async getSubscriber(id) {
    await delay(300);
    const sub = _subscribers.find((s) => s.id === id);
    if (!sub) throw new Error("Subscriber not found");
    return { data: { ...sub } };
  },

  /** PUT /membership/subscribers/:id/upgrade */
  async upgradeSubscriber(id, newPlan) {
    await delay(500);
    const idx = _subscribers.findIndex((s) => s.id === id);
    if (idx === -1) throw new Error("Subscriber not found");
    _subscribers[idx].plan = newPlan;
    return { data: { ..._subscribers[idx] } };
  },

  /** PUT /membership/subscribers/:id/downgrade */
  async downgradeSubscriber(id, newPlan) {
    await delay(500);
    const idx = _subscribers.findIndex((s) => s.id === id);
    if (idx === -1) throw new Error("Subscriber not found");
    _subscribers[idx].plan = newPlan;
    return { data: { ..._subscribers[idx] } };
  },

  /** DELETE /membership/subscribers/:id */
  async cancelSubscription(id) {
    await delay(500);
    const idx = _subscribers.findIndex((s) => s.id === id);
    if (idx === -1) throw new Error("Subscriber not found");
    _subscribers.splice(idx, 1);
    return { data: { success: true } };
  },
};

export default membershipService;
