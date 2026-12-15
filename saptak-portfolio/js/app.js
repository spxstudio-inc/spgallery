(function () {
  "use strict";
  let profile = window.SaptakProfile.loadProfile();
  try {
    const liveProfile = JSON.parse(sessionStorage.getItem("saptakLivePreviewProfile") || "null");
    if (liveProfile) profile = {...profile, ...liveProfile};
  } catch (_) {}
  window.TemplateEngine.applyTemplate(profile);
  const header = document.getElementById("siteHeader");
  if (header && !header.querySelector(".nav-shell")) {
    header.innerHTML = `<nav class="nav-shell container" aria-label="Primary navigation"><a class="brand" href="index.html"><span>SP</span><b> SAPTAK PYNE</b></a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="navMenu" aria-label="Open navigation"><i data-lucide="menu"></i></button><div class="nav-menu" id="navMenu"><a href="index.html">Home</a><a href="about.html">About</a><a href="projects.html">Projects</a><a href="skills.html">Skills</a><a href="journey.html">Journey</a><a href="journal.html">Journal</a><a href="templates.html">Templates</a><a href="contact.html">Contact</a><a class="nav-cta" href="dashboard.html">Customise</a></div></nav>`;
  }
  document.querySelectorAll("[data-current-year]").forEach((node) => node.textContent = new Date().getFullYear());
  const footer = document.querySelector(".site-footer");
  if (footer && !footer.querySelector(".footer-grid")) {
    footer.innerHTML = `<div class="container footer-grid"><div><a class="brand" href="index.html"><span>SP</span><b> SAPTAK PYNE</b></a><p>Software Developer | Technology Creator</p></div><div class="social-links" data-social-links></div><p class="copyright">© ${new Date().getFullYear()} Saptak Pyne. All rights reserved.</p></div>`;
  }
  const footerName = document.querySelectorAll(".footer-grid p");
  footerName.forEach((p) => { if (p.textContent.includes("Software Developer")) p.textContent = profile.title + " | Technology Creator"; });
  window.TemplateEngine.applyTemplate(profile);

  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  if (toggle && menu) toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a[href]").forEach((a) => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
  window.addEventListener("scroll", () => document.getElementById("siteHeader")?.classList.toggle("scrolled", scrollY > 20), {passive:true});

  const loader = document.querySelector(".page-loader");
  if (loader) window.addEventListener("load", () => setTimeout(() => loader.classList.add("loaded"), 250));
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), {threshold:.12});
  document.querySelectorAll(".section > *, .project-card, .template-card").forEach((node) => {
    node.classList.add("reveal"); observer.observe(node);
  });
  if (window.lucide) lucide.createIcons();
})();
