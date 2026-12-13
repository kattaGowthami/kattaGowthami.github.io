/* Renders the portfolio from window.PORTFOLIO (data.js). You normally don't need to edit this file. */
(function () {
  const P = window.PORTFOLIO;
  if (!P) {
    document.body.textContent = "data.js is missing or has a syntax error (check quotes and commas).";
    return;
  }

  // ------------------------------------------------------------------ helpers
  /** Create an element safely (text is never parsed as HTML). */
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") node.className = v;
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === false) continue;
      node.append(child instanceof Node ? child : text(String(child)));
    }
    return node;
  }

  const isPlaceholder = (s) => typeof s === "string" && /\[[^\]]+\]/.test(s);
  const filled = (s) => typeof s === "string" && s.trim() !== "" && !/^\[.*\]$/.test(s.trim());

  /** Text node, or a highlighted span if it still contains a [placeholder]. */
  function text(s) {
    if (!isPlaceholder(s)) return document.createTextNode(s);
    const span = document.createElement("span");
    span.className = "placeholder";
    span.title = "Placeholder: edit this in data.js";
    span.textContent = s;
    return span;
  }

  function safeUrl(url) {
    if (!filled(url) || isPlaceholder(url)) return null;
    return /^(https?:|mailto:|assets\/|\.\/|#)/i.test(url) ? url : null;
  }

  function link(label, url, cls) {
    const href = safeUrl(url);
    if (!href) return null;
    const external = /^https?:/i.test(href);
    return el("a", { href, class: cls, target: external ? "_blank" : null, rel: external ? "noopener" : null }, label);
  }

  function section(id, title, ...content) {
    const s = document.getElementById(id);
    s.hidden = false;
    s.append(el("h2", { class: "section-title" }, title), ...content);
    navItems.push([id, title]);
  }

  const navItems = [];
  const has = (list) => Array.isArray(list) && list.length > 0;

  // ------------------------------------------------------------------ hero
  document.title = `${P.name} · ${P.title}`;
  document.getElementById("nav-name").textContent = P.name;

  const L = P.links || {};
  const email = filled(L.email) && !isPlaceholder(L.email) ? `mailto:${L.email}` : null;

  document.getElementById("hero").append(
    el("div", { class: "hero-text" },
      P.openToWork ? el("span", { class: "badge" }, "● Open to opportunities") : null,
      el("h1", {}, "Hi, I'm ", el("span", { class: "accent" }, text(P.name))),
      el("p", { class: "hero-title" }, text(P.title)),
      el("p", { class: "hero-tagline" }, text(P.tagline)),
      P.location ? el("p", { class: "muted" }, "📍 ", text(P.location)) : null,
      el("div", { class: "hero-actions" },
        link("View projects", "#projects", "btn primary"),
        link("Download resume", P.resume, "btn"),
        link("GitHub", L.github, "btn ghost"),
        link("LinkedIn", L.linkedin, "btn ghost"),
        email ? el("a", { href: email, class: "btn ghost" }, "Email") : null,
      ),
    ),
    P.photo ? el("img", { class: "avatar", src: P.photo, alt: `Photo of ${P.name}`, width: 220, height: 220 }) : null,
  );

  // ------------------------------------------------------------------ about
  if (has(P.about)) {
    section("about", "About me",
      el("div", { class: "about" },
        el("div", {}, P.about.map((p) => el("p", {}, text(p)))),
        has(P.highlights)
          ? el("div", { class: "stats" }, P.highlights.map((h) =>
              el("div", { class: "stat" }, el("div", { class: "stat-value" }, text(h.value)),
                el("div", { class: "stat-label" }, text(h.label)))))
          : null,
      ),
    );
  }

  // ------------------------------------------------------------------ skills
  if (has(P.skills)) {
    section("skills", "Skills",
      el("div", { class: "skills" }, P.skills.map((g) =>
        el("div", { class: "card skill-group" },
          el("h3", {}, text(g.group)),
          el("ul", { class: "chips" }, (g.items || []).map((s) => el("li", { class: "chip" }, text(s))))))),
    );
  }

  // ------------------------------------------------------------------ projects
  if (has(P.projects)) {
    const sorted = [...P.projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    section("projects", "Projects",
      el("div", { class: "projects" }, sorted.map((p) => {
        const links = p.links || {};
        return el("article", { class: `card project ${p.featured ? "featured" : ""}` },
          p.image ? el("img", { class: "project-img", src: p.image, alt: `Screenshot of ${p.name}`, loading: "lazy" }) : null,
          el("div", { class: "project-body" },
            p.featured ? el("span", { class: "badge small" }, "★ Featured") : null,
            el("h3", {}, text(p.name)),
            el("p", {}, text(p.description)),
            el("ul", { class: "chips" }, (p.tech || []).map((t) => el("li", { class: "chip small" }, text(t)))),
            el("div", { class: "project-links" },
              link("Code ↗", links.code, "text-link"),
              link("Docs ↗", links.docs, "text-link"),
              link("Live demo ↗", links.demo, "text-link"),
            ),
          ),
        );
      })),
    );
  }

  // ------------------------------------------------------------------ experience
  if (has(P.experience)) {
    section("experience", "Experience",
      el("ol", { class: "timeline" }, P.experience.map((x) =>
        el("li", {},
          el("div", { class: "timeline-head" },
            el("h3", {}, text(x.role), el("span", { class: "muted" }, " · ", text(x.company))),
            el("span", { class: "period" }, text(x.period))),
          has(x.points) ? el("ul", {}, x.points.map((pt) => el("li", {}, text(pt)))) : null))),
    );
  }

  // ------------------------------------------------------------------ education
  if (has(P.education)) {
    section("education", "Education",
      el("div", { class: "edu" }, P.education.map((e) =>
        el("div", { class: "card" },
          el("div", { class: "timeline-head" }, el("h3", {}, text(e.degree)), el("span", { class: "period" }, text(e.period))),
          el("p", { class: "muted" }, text(e.school)),
          e.detail ? el("p", {}, text(e.detail)) : null))),
    );
  }

  // ------------------------------------------------------------------ certifications
  if (has(P.certifications)) {
    section("certifications", "Certifications",
      el("ul", { class: "certs" }, P.certifications.map((c) =>
        el("li", { class: "card cert" },
          el("div", {}, el("strong", {}, text(c.name)), el("div", { class: "muted" }, text(c.issuer), " · ", text(c.year))),
          link("View ↗", c.link, "text-link")))),
    );
  }

  // ------------------------------------------------------------------ contact
  const contactLinks = [
    email ? el("a", { href: email, class: "btn primary" }, `✉ ${L.email}`) : null,
    link("LinkedIn", L.linkedin, "btn"),
    link("GitHub", L.github, "btn"),
    link("LeetCode", L.leetcode, "btn"),
    link("Kaggle", L.kaggle, "btn"),
    link("Medium", L.medium, "btn"),
  ].filter(Boolean);
  if (contactLinks.length || isPlaceholder(L.email)) {
    section("contact", "Contact",
      el("p", { class: "contact-text" }, "I'm happy to talk about roles, projects or collaborations."),
      isPlaceholder(L.email) ? el("p", {}, text(`Email: ${L.email}`)) : null,
      el("div", { class: "hero-actions" }, contactLinks),
    );
  }

  // ------------------------------------------------------------------ nav + footer
  const navList = document.getElementById("nav-links");
  for (const [id, title] of navItems) {
    navList.append(el("li", {}, el("a", { href: `#${id}` }, title)));
  }
  document.getElementById("footer").append(
    el("span", {}, `© ${new Date().getFullYear()} `, text(P.name)),
    P.footerNote ? el("span", { class: "muted" }, P.footerNote) : null,
  );

  // ------------------------------------------------------------------ theme toggle
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  // ------------------------------------------------------------------ highlight current section in the nav
  const links = [...navList.querySelectorAll("a")];
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  navItems.forEach(([id]) => observer.observe(document.getElementById(id)));
})();
