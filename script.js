(function () {
  "use strict";

  const data = window.PROFILE_DATA;
  if (!data) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch (_) {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      showToast(successMsg);
    }
  }

  // Availability & identity fields
  const availabilityEl = $("#availabilityText");
  if (availabilityEl && data.identity.availability) {
    availabilityEl.textContent = data.identity.availability;
  }

  const yearNow = $("#yearNow");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());

  // Metrics strip
  const metricsGrid = $("#metricsGrid");
  if (metricsGrid) {
    metricsGrid.innerHTML = data.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-note">${escapeHtml(m.note)}</div>
        </div>`
      )
      .join("");
  }

  // Positioning Pillar Tabs
  const pillarTabs = $("#pillarTabs");
  const pillarPanel = $("#pillarPanel");

  function renderPillar(pillarId) {
    const pillar = data.pillars.find((p) => p.id === pillarId) || data.pillars[0];
    if (!pillar || !pillarPanel) return;

    $$(".pillar-tab", pillarTabs).forEach((btn) => {
      const active = btn.dataset.pillar === pillar.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    pillarPanel.innerHTML = `
      <p class="pillar-panel-eyebrow">${escapeHtml(pillar.eyebrow)}</p>
      <h3>${escapeHtml(pillar.title)}</h3>
      <p>${escapeHtml(pillar.summary)}</p>
      <ul class="pillar-list">
        ${pillar.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
      <div class="tag-row">
        ${pillar.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
    `;
  }

  if (pillarTabs) {
    pillarTabs.innerHTML = data.pillars
      .map(
        (p, idx) => `
        <button
          class="pillar-tab ${idx === 0 ? "is-active" : ""}"
          type="button"
          role="tab"
          aria-selected="${idx === 0 ? "true" : "false"}"
          data-pillar="${escapeHtml(p.id)}"
        >
          <span class="pillar-tab-eyebrow">${escapeHtml(p.eyebrow)}</span>
          <span class="pillar-tab-label">${escapeHtml(p.label)}</span>
        </button>`
      )
      .join("");

    pillarTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".pillar-tab");
      if (!btn) return;
      renderPillar(btn.dataset.pillar);
    });

    renderPillar(data.pillars[0].id);
  }

  // Bespoke Project Card Visual Thumbnails (zero external images needed)
  function projectVisualMarkup(project) {
    const topBar = `
      <div class="visual-top">
        <span class="visual-index">CASE ${escapeHtml(project.index)}</span>
        <span class="visual-pill">${escapeHtml(project.featuredBadge)}</span>
      </div>`;

    if (project.visualType === "swachh") {
      return `
        <div class="project-visual project-visual--swachh">
          ${topBar}
          <div class="mini-board" aria-hidden="true">
            <div class="mini-card">
              <strong><span class="mini-dot amber"></span>Reported</strong>
              Photo + location tagged
            </div>
            <div class="mini-card">
              <strong><span class="mini-dot sky"></span>Assigned</strong>
              Worker route queued
            </div>
            <div class="mini-card">
              <strong><span class="mini-dot green"></span>Resolved</strong>
              Live status updated
            </div>
          </div>
        </div>`;
    }

    if (project.visualType === "forecast") {
      return `
        <div class="project-visual project-visual--forecast">
          ${topBar}
          <svg class="forecast-svg" viewBox="0 0 360 120" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="fcArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#93abff" stop-opacity="0.42"/>
                <stop offset="100%" stop-color="#93abff" stop-opacity="0.02"/>
              </linearGradient>
            </defs>
            <g stroke="rgba(255,255,255,0.12)" stroke-width="1">
              <line x1="0" y1="24" x2="360" y2="24"/>
              <line x1="0" y1="56" x2="360" y2="56"/>
              <line x1="0" y1="88" x2="360" y2="88"/>
              <line x1="230" y1="8" x2="230" y2="108" stroke-dasharray="4 4" stroke="rgba(234,179,74,0.65)"/>
            </g>
            <path d="M8 94 C44 88, 60 66, 92 70 C124 74, 146 46, 178 52 C202 56, 214 40, 230 38 L230 108 L8 108 Z" fill="url(#fcArea)"/>
            <path d="M8 94 C44 88, 60 66, 92 70 C124 74, 146 46, 178 52 C202 56, 214 40, 230 38" stroke="#c7d5ff" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M230 38 C262 32, 290 22, 352 16" stroke="#eab34a" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round"/>
            <circle cx="230" cy="38" r="4.5" fill="#eab34a"/>
            <circle cx="352" cy="16" r="4" fill="#eab34a"/>
            <text x="12" y="16" fill="rgba(255,255,255,0.72)" font-family="JetBrains Mono, monospace" font-size="9">330K+ ROWS · ENSEMBLE</text>
            <text x="238" y="102" fill="#eab34a" font-family="JetBrains Mono, monospace" font-size="9">XGBOOST FORECAST</text>
          </svg>
        </div>`;
    }

    if (project.visualType === "renteasy") {
      return `
        <div class="project-visual project-visual--renteasy">
          ${topBar}
          <div class="renteasy-ui" aria-hidden="true">
            <div class="rent-panel">
              <div class="rent-row"><span class="rent-k">Auth</span><span class="rent-v">JWT + RBAC</span></div>
              <div class="rent-row"><span class="rent-k">Listings</span><span class="rent-v">CRUD + Media</span></div>
              <div class="rent-row"><span class="rent-k">Bookings</span><span class="rent-v">Verified API</span></div>
            </div>
            <div class="rent-panel">
              <div class="rent-row"><span class="rent-k">Roles</span><span class="rent-v">Owner / Tenant</span></div>
              <div class="rent-row"><span class="rent-k">DB</span><span class="rent-v">MongoDB</span></div>
              <div class="rent-row"><span class="rent-k">QA</span><span class="rent-v">Postman</span></div>
            </div>
          </div>
        </div>`;
    }

    return `
      <div class="project-visual project-visual--erp">
        ${topBar}
        <div class="erp-flow" aria-hidden="true">
          <div class="erp-node">PR<small>Req.</small></div>
          <span class="erp-arrow">→</span>
          <div class="erp-node">PO<small>Order</small></div>
          <span class="erp-arrow">→</span>
          <div class="erp-node">GR<small>Receipt</small></div>
          <span class="erp-arrow">→</span>
          <div class="erp-node">MRP<small>Plan</small></div>
          <span class="erp-arrow">→</span>
          <div class="erp-node">PP<small>Prod.</small></div>
        </div>
      </div>`;
  }

  // Render Projects
  const projectsGrid = $("#projectsGrid");
  let activeFilter = "all";

  function renderProjects(filter = "all") {
    activeFilter = filter;
    if (!projectsGrid) return;

    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = list
      .map(
        (p) => `
        <button class="project-card" type="button" data-project-id="${escapeHtml(p.id)}" aria-label="View case study for ${escapeHtml(p.title)}">
          ${projectVisualMarkup(p)}
          <div class="project-body">
            <div class="project-kicker">
              <span>${escapeHtml(p.categoryLabel)}</span>
              <span>${escapeHtml(p.year)}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="project-subtitle">${escapeHtml(p.subtitle)}</p>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <div class="project-footer">
              <div class="tag-row">
                ${p.tech
                  .slice(0, 3)
                  .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
                  .join("")}
              </div>
              <span class="project-cta">Case study →</span>
            </div>
          </div>
        </button>`
      )
      .join("");
  }

  renderProjects("all");

  const projectFilters = $("#projectFilters");
  if (projectFilters) {
    projectFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", projectFilters).forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      renderProjects(btn.dataset.filter);
    });
  }

  // Case-Study Modal
  const modal = $("#projectModal");
  const modalContent = $("#modalContent");
  const modalCloseBtn = $("#modalCloseBtn");
  let lastTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project || !modal || !modalContent) return;

    lastTrigger = triggerEl || document.activeElement;

    const actionButtons = [];
    if (project.liveUrl) {
      actionButtons.push(
        `<a class="btn btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>`
      );
    }
    if (project.repoUrl) {
      actionButtons.push(
        `<a class="btn btn-secondary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View Source Code ↗</a>`
      );
    }
    actionButtons.push(
      `<button class="btn ${actionButtons.length ? "btn-secondary" : "btn-primary"}" type="button" id="modalDiscussBtn">Ask Poojitha About This Project</button>`
    );

    modalContent.innerHTML = `
      <p class="modal-eyebrow">${escapeHtml(project.categoryLabel)} · Case ${escapeHtml(project.index)}</p>
      <h2 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h2>
      <p class="modal-subtitle">${escapeHtml(project.subtitle)}</p>

      <div class="modal-meta-row">
        <div><strong>Role</strong>${escapeHtml(project.role)}</div>
        <div><strong>Context</strong>${escapeHtml(project.year)}</div>
        <div><strong>Highlight</strong>${escapeHtml(project.featuredBadge)}</div>
      </div>

      <div class="modal-section">
        <h4>Problem &amp; Goal</h4>
        <p>${escapeHtml(project.problem)}</p>
      </div>

      <div class="modal-section">
        <h4>Engineering &amp; Approach</h4>
        <ul>${project.approach.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>

      <div class="modal-section">
        <h4>Outcomes &amp; Recognition</h4>
        <ul>${project.impact.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>

      <div class="modal-section">
        <h4>Stack &amp; Methods</h4>
        <div class="tag-row">
          ${project.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-actions">${actionButtons.join("")}</div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();

    const discussBtn = $("#modalDiscussBtn");
    if (discussBtn) {
      discussBtn.addEventListener("click", () => {
        closeModal();
        const topicField = $("#contactForm select[name='topic']");
        const msgField = $("#contactForm textarea[name='message']");
        if (topicField) topicField.value = "Project Collaboration";
        if (msgField) {
          msgField.value = `Hi Poojitha, I saw your "${project.title}" project on your portfolio and would love to connect about it.`;
        }
        $("#contact")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus?.();
  }

  projectsGrid?.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    openProjectModal(card.dataset.projectId, card);
  });

  modalCloseBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Render Experience Timeline
  const timelineEl = $("#experienceTimeline");
  if (timelineEl) {
    timelineEl.innerHTML = data.experience
      .map(
        (exp) => `
        <article class="timeline-item reveal">
          <div class="timeline-meta">
            <span class="timeline-period">${escapeHtml(exp.period)}</span>
            <span class="timeline-tag">${escapeHtml(exp.tag)}</span>
          </div>
          <div class="timeline-content">
            <h3>${escapeHtml(exp.role)}</h3>
            <p class="timeline-company">${escapeHtml(exp.company)}</p>
            <ul class="timeline-bullets">
              ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        </article>`
      )
      .join("");
  }

  // Render Certifications
  const certsGrid = $("#certsGrid");
  if (certsGrid) {
    certsGrid.innerHTML = data.certifications
      .map(
        (c) => `
        <article class="cert-card cert-card--${escapeHtml(c.theme)} reveal">
          <div class="cert-top">
            <span class="cert-vendor">${escapeHtml(c.vendor)}</span>
            <span class="cert-seal">✓ Verified 2026</span>
          </div>
          <h3>${escapeHtml(c.title)}</h3>
          <p class="cert-summary">${escapeHtml(c.summary)}</p>
          <p class="cert-meta-dates">Issued ${escapeHtml(c.issued)} · ${escapeHtml(c.expires)}</p>
          <div class="cert-id-box">
            <div class="cert-id-top">
              <span>${escapeHtml(c.credentialLabel)}</span>
              <button class="cert-copy-btn" type="button" data-copy-id="${escapeHtml(c.credentialId)}">Copy ID</button>
            </div>
            <code class="cert-id-value">${escapeHtml(c.credentialId)}</code>
          </div>
          <div class="cert-actions">
            <a class="cert-btn cert-btn-primary" href="${escapeHtml(c.pdfUrl)}" target="_blank" rel="noopener noreferrer">View Certificate PDF ↗</a>
            ${
              c.verifyUrl
                ? `<a class="cert-btn" href="${escapeHtml(c.verifyUrl)}" target="_blank" rel="noopener noreferrer">Credly Badge ↗</a>`
                : ""
            }
          </div>
        </article>`
      )
      .join("");

    certsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".cert-copy-btn");
      if (!btn) return;
      copyText(btn.dataset.copyId, "Credential ID copied to clipboard");
    });
  }

  // Render Skills Bento
  const skillsBento = $("#skillsBento");
  if (skillsBento) {
    skillsBento.innerHTML = data.skillGroups
      .map(
        (g) => `
        <article class="skill-card reveal">
          <p class="skill-code">${escapeHtml(g.code)} / CAPABILITY</p>
          <h3>${escapeHtml(g.title)}</h3>
          <div class="tag-row">
            ${g.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  // Contact & Social Links
  const emailLink = $("#emailLink");
  if (emailLink) {
    emailLink.href = `mailto:${data.identity.email}`;
    emailLink.textContent = data.identity.email;
  }

  const copyEmailBtn = $("#copyEmailBtn");
  copyEmailBtn?.addEventListener("click", () => {
    copyText(data.identity.email, `Copied ${data.identity.email}`);
  });

  const phoneRow = $("#phoneRow");
  if (phoneRow && data.identity.showPhone && data.identity.phone) {
    phoneRow.hidden = false;
    phoneRow.textContent = `Phone: ${data.identity.phone}`;
  }

  const socialRow = $("#socialRow");
  if (socialRow) {
    const items = [
      { label: "LinkedIn", url: data.identity.links.linkedin, hint: "Add LinkedIn URL in profile-data.js" },
      { label: "GitHub", url: data.identity.links.github, hint: "Add GitHub URL in profile-data.js" },
      { label: "SAP Credly Badge", url: data.identity.links.credly, hint: "" }
    ];

    socialRow.innerHTML = items
      .map((s) =>
        s.url
          ? `<a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`
          : `<button class="social-pill is-placeholder" type="button" data-missing="${escapeHtml(s.hint)}">${escapeHtml(s.label)}</button>`
      )
      .join("");

    socialRow.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-missing]");
      if (btn) showToast(btn.dataset.missing);
    });
  }

  $("#printProfileBtn")?.addEventListener("click", () => window.print());

  // Quick Note Form -> pre-filled mailto
  const contactForm = $("#contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const topic = String(formData.get("topic") || "Hello").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = `[Portfolio] ${topic} — from ${name}`;
    const body = `Hi Poojitha,\n\n${message}\n\nBest regards,\n${name}`;
    const mailto = `mailto:${encodeURIComponent(data.identity.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    showToast("Opening your email app with your draft…");
  });

  // Theme Toggle
  const themeToggle = $("#themeToggle");
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("pg-theme", next);
    } catch (_) {}
  });

  // Mobile Menu
  const menuToggle = $("#menuToggle");
  const primaryNav = $("#primaryNav");
  function setMenuOpen(open) {
    primaryNav?.classList.toggle("is-open", open);
    menuToggle?.classList.toggle("is-open", open);
    menuToggle?.setAttribute("aria-expanded", open ? "true" : "false");
  }
  menuToggle?.addEventListener("click", () => {
    setMenuOpen(!primaryNav?.classList.contains("is-open"));
  });
  primaryNav?.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenuOpen(false);
  });

  // Header scroll state + scroll progress bar
  const header = $("#siteHeader");
  const progressBar = $("#scrollProgress");
  function handleScroll() {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && max > 0) {
      progressBar.style.width = `${Math.min(100, (y / max) * 100)}%`;
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Active Nav Indicator
  const navLinks = $$(".primary-nav a[href^='#']").filter(
    (a) => a.getAttribute("href") !== "#contact"
  );
  const trackedSections = navLinks
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  // Reveal on scroll
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
