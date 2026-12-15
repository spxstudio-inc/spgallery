(function () {
  "use strict";
  const templates = [
    {id:"dark-developer",name:"Dark Developer",description:"Cinematic graphite presentation with a large portrait and purple developer accents.",mini:"dark-mini"},
    {id:"minimal-professional",name:"Minimal Professional",description:"Clean, light corporate structure with editorial typography and generous whitespace.",mini:"light-mini"},
    {id:"creative-developer",name:"Creative Developer",description:"Asymmetric, energetic layouts with bold type and experimental project compositions.",mini:"creative-mini"},
    {id:"futuristic-tech",name:"Futuristic Technology",description:"Technical interface details, violet lighting and a precise dark system aesthetic.",mini:"futuristic-mini"},
    {id:"editorial-portfolio",name:"Editorial Portfolio",description:"Magazine-inspired hierarchy, expressive headlines and elegant portrait presentation.",mini:"editorial-mini"},
    {id:"premium-studio",name:"Premium Studio",description:"Agency-grade software studio layout with strong project-led visual identity.",mini:"studio-mini"}
  ];
  const profile = SaptakProfile.loadProfile();
  const gallery = document.getElementById("templateGallery");
  gallery.innerHTML = templates.map((template) => `
    <article class="template-card ${profile.template === template.id ? "selected" : ""}" data-template-id="${template.id}">
      <span class="selected-badge">SELECTED</span>
      <div class="template-preview desktop-preview ${template.mini}">
        <div class="preview-mini"><h3>SP</h3><div class="mini-image"></div></div>
      </div>
      <div class="template-info"><h3>${template.name}</h3><p>${template.description}</p>
      <div class="template-actions"><button type="button" data-preview="${template.id}"><i data-lucide="eye"></i> Preview</button><button type="button" class="select-template" data-select="${template.id}">Select Template</button></div></div>
    </article>`).join("");

  gallery.addEventListener("click", (event) => {
    const preview = event.target.closest("[data-preview]");
    const select = event.target.closest("[data-select]");
    if (preview) openPreview(preview.dataset.preview);
    if (select) {
      const next = SaptakProfile.loadProfile();
      next.template = select.dataset.select;
      localStorage.setItem("saptakPortfolioProfile", JSON.stringify(next));
      location.reload();
    }
  });
  const modal = document.getElementById("previewModal");
  const frame = document.getElementById("previewFrame");
  function openPreview(id) {
    const template = templates.find((item) => item.id === id);
    document.getElementById("previewTitle").textContent = template.name + " Preview";
    frame.src = `templates/${id}/index.html`;
    modal.classList.add("open");
  }
  document.querySelector("[data-preview-close]").addEventListener("click", () => modal.classList.remove("open"));
  document.querySelector("[data-preview-mobile]").addEventListener("click", () => {
    frame.classList.add("preview-device");
    frame.classList.add("mobile");
  });
  document.querySelector("[data-preview-desktop]").addEventListener("click", () => frame.classList.remove("mobile"));
  modal.addEventListener("click", (event) => { if (event.target === modal) modal.classList.remove("open"); });
  if (window.lucide) lucide.createIcons();
})();
