(function () {
  "use strict";
  function applyTemplate(profile) {
    const templates = ["dark-developer","minimal-professional","creative-developer","futuristic-tech","editorial-portfolio","premium-studio"];
    const template = templates.includes(profile.template) ? profile.template : "dark-developer";
    document.body.dataset.template = template;
    document.documentElement.dataset.template = template;
    document.documentElement.dataset.bsTheme = profile.theme === "light" ? "light" : "dark";
    document.body.dataset.theme = profile.theme || "dark";
    document.documentElement.style.setProperty("--accent", profile.accent || "#A78BFA");
    document.documentElement.style.setProperty("--portrait-position", profile.portraitPosition || "50% 35%");
    if (profile.typography === "inter") document.documentElement.style.setProperty("--heading","Inter, sans-serif");
    if (profile.typography === "mono") document.documentElement.style.setProperty("--heading","JetBrains Mono, monospace");
    if (profile.typography === "grotesk") document.documentElement.style.setProperty("--heading","Space Grotesk, sans-serif");

    const link = document.querySelector('link[href="css/templates.css"]');
    if (!link) {
      const sheet = document.createElement("link");
      sheet.rel = "stylesheet"; sheet.href = "css/templates.css";
      document.head.appendChild(sheet);
    }

    document.querySelectorAll("[data-profile]").forEach((node) => {
      const key = node.dataset.profile;
      if (key === "name") node.textContent = profile.name.toUpperCase();
      if (key === "title") node.textContent = profile.title.toUpperCase();
      if (key === "description") node.textContent = profile.description;
      if (key === "biography") node.textContent = profile.biography;
    });

    document.querySelectorAll("[data-profile-portrait]").forEach((frame) => {
      frame.className = "portrait-frame portrait-" + (profile.portraitStyle || "circular");
      const old = frame.querySelector("img");
      if (profile.image) {
        if (!old) {
          const img = document.createElement("img");
          img.alt = profile.name;
          frame.innerHTML = "";
          frame.appendChild(img);
        }
        frame.querySelector("img").src = profile.image;
      } else if (old) {
        frame.innerHTML = '<div class="portrait-placeholder"><i data-lucide="user-round"></i><span>Profile photograph</span></div>';
      }
    });

    const grid = document.querySelector("[data-project-grid]");
    if (grid) {
      grid.innerHTML = profile.projects.map((project, index) => `
        <article class="project-card reveal">
          <div class="project-thumb">${project.image ? `<img src="${project.image}" alt="${escapeHtml(project.title)}">` : `<i data-lucide="${index % 2 ? "boxes" : "terminal"}"></i>`}</div>
          <div class="project-body">
            <div class="project-meta"><span>Project ${String(index + 1).padStart(2,"0")}</span><span>${escapeHtml(project.status)}</span></div>
            <h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p>
            <p><small>${escapeHtml(project.technologies)}</small></p>
            <div class="project-actions">
              ${project.link ? `<a class="text-link" href="${escapeAttr(project.link)}" target="_blank" rel="noopener">View Project <i data-lucide="arrow-up-right"></i></a>` : `<span class="text-link">Concept / Prototype</span>`}
              ${project.source ? `<a class="text-link" href="${escapeAttr(project.source)}" target="_blank" rel="noopener">Source <i data-lucide="github"></i></a>` : ""}
            </div>
          </div>
        </article>`).join("");
    }

    const social = profile.social || {};
    document.querySelectorAll("[data-social-links]").forEach((holder) => {
      holder.innerHTML = socialRow(social,"github","github") + socialRow(social,"linkedin","linkedin") + socialRow(social,"instagram","instagram") + socialRow(social,"youtube","youtube");
    });
    document.querySelectorAll("[data-contact-links]").forEach((holder) => {
      const links = [
        ["Email",social.email ? "mailto:"+social.email : "mailto:", "mail"],
        ["LinkedIn",social.linkedin || "#","linkedin"],
        ["GitHub",social.github || "#","github"],
        ["Instagram",social.instagram || "#","instagram"],
        ["YouTube",social.youtube || "#","youtube"]
      ];
      holder.innerHTML = links.map(([label,href,icon]) => `<a href="${escapeAttr(href)}" ${href !== "#" ? 'target="_blank" rel="noopener"' : ""}>${label}<i data-lucide="${icon}"></i></a>`).join("");
    });
  }
  function socialRow(social, key, icon) {
    if (!social[key]) return "";
    return `<a href="${escapeAttr(social[key])}" target="_blank" rel="noopener" aria-label="${key}"><i data-lucide="${icon}"></i></a>`;
  }
  function escapeHtml(value) { const div=document.createElement("div");div.textContent=String(value||"");return div.innerHTML; }
  function escapeAttr(value) { return escapeHtml(value).replace(/"/g,"&quot;"); }
  window.TemplateEngine = {applyTemplate, escapeHtml, escapeAttr};
})();
