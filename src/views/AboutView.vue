<template>
  <div class="about-page">
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-eyebrow">About</div>
        <h1 class="page-title">Miss Chef Platform</h1>
        <p class="page-subtitle">
          Your complete management hub for culinary professionals.
        </p>
      </div>
    </div>

    <!-- Hero Card -->
    <div class="hero-card pcard">
      <div class="hero-content">
        <div class="hero-logo">
          <img src="../assets/photo_2025-12-10_12-11-53.jpg" alt="Miss Chef" />
        </div>
        <div class="hero-text">
          <h2 class="hero-title">Miss Chef Admin Panel</h2>
          <p class="hero-desc">
            A powerful, professional management platform designed to seamlessly
            connect culinary professionals with customers. Manage your delivery
            zones, food categories, and chef network all from one central hub.
          </p>
          <div class="hero-version">
            <span class="version-badge">v1.0.0</span>
            <span class="version-date">December 2024</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Grid -->
    <div class="features-grid">
      <div class="feature-card pcard" v-for="f in features" :key="f.title">
        <div
          class="feature-icon"
          :style="{ background: f.iconBg, color: f.iconColor }"
        >
          <i :class="f.icon"></i>
        </div>
        <h6 class="feature-title">{{ f.title }}</h6>
        <p class="feature-desc">{{ f.desc }}</p>
      </div>
    </div>

    <!-- Tech Stack -->
    <div class="pcard">
      <div class="pcard-header">
        <h5>Technology Stack</h5>
      </div>
      <div class="pcard-body">
        <div class="tech-grid">
          <div class="tech-item" v-for="t in techStack" :key="t.name">
            <div class="tech-dot" :style="{ background: t.color }"></div>
            <div class="tech-info">
              <span class="tech-name">{{ t.name }}</span>
              <span class="tech-role">{{ t.role }}</span>
            </div>
            <span class="tech-version">{{ t.version }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- API Info -->
    <div class="pcard" style="margin-top: 20px">
      <div class="pcard-header">
        <h5>API Configuration</h5>
      </div>
      <div class="pcard-body">
        <div class="api-info">
          <div class="api-row">
            <span class="api-label">Base URL</span>
            <code class="api-value"
              >https://misschief-developing-2.onrender.com/api/v1/</code
            >
          </div>
          <div class="api-row">
            <span class="api-label">Endpoints</span>
            <div class="endpoint-list">
              <span class="endpoint-pill" v-for="ep in endpoints" :key="ep">{{
                ep
              }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Team Section -->
    <div class="pcard" style="margin-top: 20px">
      <div class="pcard-header">
        <h5>Development Team</h5>
      </div>
      <div class="pcard-body">
        <div class="team-grid">
          <div class="team-member" v-for="m in team" :key="m.name">
            <div class="team-avatar" :style="{ background: m.color }">
              <i :class="m.icon"></i>
            </div>
            <div class="team-info">
              <span class="team-name">{{ m.name }}</span>
              <span class="team-role">{{ m.role }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer note -->
    <div class="about-footer">
      <p>
        Built with ❤️ for the Miss Chef culinary platform. All rights reserved.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "AboutView",
  data() {
    return {
      features: [
        {
          title: "Zone Management",
          desc: "Define and manage delivery zones with interactive map polygon drawing.",
          icon: "bi bi-map-fill",
          iconBg: "rgba(200,120,42,0.1)",
          iconColor: "var(--brand)",
        },
        {
          title: "Category System",
          desc: "Organize your culinary offerings with hierarchical categories and subcategories.",
          icon: "bi bi-tags-fill",
          iconBg: "rgba(37,99,235,0.1)",
          iconColor: "var(--info)",
        },
        {
          title: "Chef Management",
          desc: "Review, approve, and manage chef registrations and account status.",
          icon: "bi bi-people-fill",
          iconBg: "rgba(22,163,74,0.1)",
          iconColor: "var(--success)",
        },
        {
          title: "Real-time Dashboard",
          desc: "Monitor platform activity and key metrics from a single overview dashboard.",
          icon: "bi bi-grid-1x2-fill",
          iconBg: "rgba(217,119,6,0.1)",
          iconColor: "var(--warning)",
        },
        {
          title: "Responsive Design",
          desc: "Fully responsive layout that works perfectly on desktop, tablet, and mobile.",
          icon: "bi bi-phone-fill",
          iconBg: "rgba(124,58,237,0.1)",
          iconColor: "#7C3AED",
        },
        {
          title: "Secure API",
          desc: "All data is managed through a secure, versioned REST API with full CRUD support.",
          icon: "bi bi-shield-check",
          iconBg: "rgba(8,145,178,0.1)",
          iconColor: "#0891B2",
        },
      ],
      techStack: [
        {
          name: "Vue 3",
          role: "Frontend Framework",
          version: "3.2.x",
          color: "#41B883",
        },
        {
          name: "Vue Router 4",
          role: "Client-side Routing",
          version: "4.0.x",
          color: "#35495E",
        },
        {
          name: "Bootstrap 5",
          role: "UI Toolkit",
          version: "5.3.x",
          color: "#7952B3",
        },
        {
          name: "Axios",
          role: "HTTP Client",
          version: "1.x",
          color: "#2563EB",
        },
        {
          name: "Leaflet",
          role: "Interactive Maps",
          version: "1.9.x",
          color: "#2AAD27",
        },
        {
          name: "Leaflet Draw",
          role: "Map Drawing Tools",
          version: "1.0.x",
          color: "#3388FF",
        },
        {
          name: "Chart.js",
          role: "Data Visualization",
          version: "4.x",
          color: "#FF6384",
        },
      ],
      endpoints: ["/az/", "/categories/", "/subcategories/", "/users/"],
      team: [
        {
          name: "Development Team",
          role: "Full-stack Engineering",
          icon: "bi bi-code-slash",
          color: "rgba(200,120,42,0.12)",
        },
        {
          name: "UI / UX Design",
          role: "Interface & Experience",
          icon: "bi bi-palette-fill",
          color: "rgba(124,58,237,0.1)",
        },
        {
          name: "Backend Team",
          role: "API & Infrastructure",
          icon: "bi bi-server",
          color: "rgba(37,99,235,0.1)",
        },
        {
          name: "QA & Testing",
          role: "Quality Assurance",
          icon: "bi bi-bug-fill",
          color: "rgba(22,163,74,0.1)",
        },
      ],
    };
  },
};
</script>

<style scoped>
.about-page {
  max-width: 960px;
}

/* Hero */
.hero-card {
  margin-bottom: 20px;
}
.hero-content {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 8px;
}
.hero-logo {
  width: 80px;
  height: 80px;
  border-radius: var(--r-lg);
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0 4px 20px rgba(200, 120, 42, 0.2);
}
.hero-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--text-primary);
  margin-bottom: 8px;
}
.hero-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 14px;
}
.hero-version {
  display: flex;
  align-items: center;
  gap: 10px;
}
.version-badge {
  background: var(--brand-pale);
  color: var(--brand);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 99px;
}
.version-date {
  font-size: 0.8rem;
  color: var(--text-muted);
}
@media (max-width: 600px) {
  .hero-content {
    flex-direction: column;
    gap: 16px;
  }
}

/* Features */
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}
@media (max-width: 900px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 550px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}

.feature-card {
  padding: 20px;
}
.feature-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  margin-bottom: 12px;
}
.feature-title {
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 6px;
}
.feature-desc {
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0;
}

/* Tech grid */
.tech-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tech-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: var(--bg);
  border-radius: var(--r-md);
  border: 1px solid var(--border);
}
.tech-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
.tech-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.tech-name {
  font-size: 0.875rem;
  font-weight: 600;
}
.tech-role {
  font-size: 0.75rem;
  color: var(--text-muted);
}
.tech-version {
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--border);
  color: var(--text-muted);
  padding: 3px 9px;
  border-radius: 99px;
}

/* API */
.api-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.api-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.api-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--text-muted);
  width: 90px;
  flex-shrink: 0;
  padding-top: 2px;
}
.api-value {
  font-family: "Courier New", monospace;
  font-size: 0.8rem;
  background: var(--bg);
  padding: 6px 12px;
  border-radius: var(--r-sm);
  border: 1px solid var(--border);
  color: var(--brand);
}
.endpoint-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.endpoint-pill {
  font-family: "Courier New", monospace;
  font-size: 0.78rem;
  background: var(--brand-pale);
  color: var(--brand);
  padding: 4px 11px;
  border-radius: 99px;
  font-weight: 600;
}

/* Team */
.team-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.team-member {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  background: var(--bg);
  border-radius: var(--r-md);
  border: 1px solid var(--border);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.team-member:hover {
  border-color: var(--brand-light);
  box-shadow: var(--shadow-sm);
}
.team-avatar {
  width: 42px;
  height: 42px;
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: var(--text-primary);
  flex-shrink: 0;
}
.team-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.team-name {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-primary);
}
.team-role {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-top: 2px;
}
@media (max-width: 600px) {
  .team-grid {
    grid-template-columns: 1fr;
  }
}

/* Footer */
.about-footer {
  text-align: center;
  padding: 28px 0 8px;
  font-size: 0.8125rem;
  color: var(--text-muted);
}
</style>
