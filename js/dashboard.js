(function () {
  "use strict";
  let profile = SaptakProfile.loadProfile();
  let liveTimer;
  function collectProfile() {
    document.querySelectorAll("[data-field]").forEach((node) => profile[node.dataset.field] = node.value);
    document.querySelectorAll("[data-social]").forEach((node) => profile.social[node.dataset.social] = node.value);
  }
  function hydrate() {
    document.querySelectorAll("[data-field]").forEach((node) => node.value = profile[node.dataset.field] || "");
    document.querySelectorAll("[data-social]").forEach((node) => node.value = profile.social[node.dataset.social] || "");
    document.querySelectorAll("[data-design]").forEach((node) => node.value = profile[node.dataset.design] || node.value);
    renderImagePreview();
    renderSkills();
    renderProjects();
    renderTimeline();
  }
  function renderImagePreview() {
    const preview = document.getElementById("imagePreview");
    preview.style.setProperty("--portrait-position", profile.portraitPosition);
    preview.innerHTML = profile.image ? `<img src="${TemplateEngine.escapeAttr(profile.image)}" alt="Profile preview">` : '<span style="color:var(--muted)">No image</span>';
  }
  function renderSkills() {
    document.getElementById("skillList").innerHTML = profile.skills.map((skill,index) =>
      `<div class="data-item"><span>${TemplateEngine.escapeHtml(skill)}</span><div><button type="button" data-edit-skill="${index}" aria-label="Edit ${TemplateEngine.escapeHtml(skill)}"><i data-lucide="pencil"></i></button><button type="button" data-remove-skill="${index}" aria-label="Remove ${TemplateEngine.escapeHtml(skill)}"><i data-lucide="trash-2"></i></button></div></div>`).join("");
  }
  function renderProjects() {
    document.getElementById("projectEditor").innerHTML = profile.projects.map((project,index) => `
      <div class="data-item"><div><strong>${TemplateEngine.escapeHtml(project.title)}</strong><br><span>${TemplateEngine.escapeHtml(project.status)}</span></div><div><button type="button" data-edit-project="${index}" aria-label="Edit project"><i data-lucide="pencil"></i></button><button type="button" data-delete-project="${index}" aria-label="Delete project"><i data-lucide="trash-2"></i></button></div></div>`).join("");
  }
  function renderTimeline() {
    document.getElementById("timelineList").innerHTML = profile.timeline.map((item,index) =>
      `<div class="data-item"><span>${TemplateEngine.escapeHtml(item)}</span><div><button type="button" data-edit-timeline="${index}" aria-label="Edit timeline entry"><i data-lucide="pencil"></i></button><button type="button" data-remove-timeline="${index}" aria-label="Remove timeline entry"><i data-lucide="trash-2"></i></button></div></div>`).join("");
  }
  function updateLivePreview() {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => {
      collectProfile();
      document.querySelectorAll("[data-design]").forEach((node) => profile[node.dataset.design] = node.value);
      const frame = document.getElementById("livePreview");
      frame.srcdoc = buildPreview(profile);
    },180);
  }
  function buildPreview(p) {
    const cards = p.projects.map((project,index) => `<article style="border:1px solid rgba(255,255,255,.1);padding:18px;border-radius:12px;background:rgba(255,255,255,.04)"><small>${TemplateEngine.escapeHtml(project.status)}</small><h3>${TemplateEngine.escapeHtml(project.title)}</h3><p>${TemplateEngine.escapeHtml(project.description)}</p></article>`).join("");
    const portrait = p.image ? `<img src="${TemplateEngine.escapeAttr(p.image)}" alt="${TemplateEngine.escapeHtml(p.name)}" style="width:100%;height:100%;object-fit:cover;object-position:${p.portraitPosition}">` : `<div style="display:grid;place-items:center;height:100%;color:#9ca3af">Profile photograph placeholder</div>`;
    return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="css/global.css"><link rel="stylesheet" href="css/templates.css"></head><body data-template="${p.template}" data-theme="${p.theme}" style="--accent:${p.accent};min-height:100vh"><main style="padding:8vw 6vw"><section style="display:grid;grid-template-columns:1.1fr .9fr;gap:4vw;align-items:center;min-height:420px"><div><small style="color:var(--accent)">HELLO, I'M</small><h1 style="font-size:clamp(3rem,7vw,7rem);margin:.2em 0">${TemplateEngine.escapeHtml(p.name).toUpperCase()}</h1><b style="color:var(--accent)">${TemplateEngine.escapeHtml(p.title).toUpperCase()}</b><p>${TemplateEngine.escapeHtml(p.description)}</p></div><div style="height:420px;border:1px solid rgba(167,139,250,.35);overflow:hidden">${portrait}</div></section><section style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:40px">${cards}</section></main></body></html>`;
  }
  document.querySelectorAll(".dashboard-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".dashboard-tab,.dashboard-pane").forEach((node) => node.classList.remove("active"));
    tab.classList.add("active"); document.querySelector(`[data-pane="${tab.dataset.tab}"]`).classList.add("active");
  }));
  document.querySelectorAll("input,textarea,select").forEach((node) => node.addEventListener("input", updateLivePreview));
  document.getElementById("imageUpload").addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!["image/jpeg","image/png","image/webp"].includes(file.type)) return showToast("Please select a JPG, PNG or WebP image.");
    if (file.size > 8 * 1024 * 1024) return showToast("Image must be smaller than 8 MB.");
    const reader = new FileReader();
    reader.onload = () => { profile.image = reader.result; renderImagePreview(); updateLivePreview(); };
    reader.readAsDataURL(file);
  });
  document.getElementById("removeImage").addEventListener("click", () => { profile.image = ""; renderImagePreview(); updateLivePreview(); });
  document.getElementById("addSkill").addEventListener("click", () => {
    const input = document.getElementById("skillInput");
    const skill = input.value.trim();
    if (!skill) return;
    profile.skills.push(skill); input.value = ""; renderSkills(); updateLivePreview();
  });
  document.getElementById("skillList").addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-skill]");
    const remove = event.target.closest("[data-remove-skill]");
    if (remove) {
      profile.skills.splice(Number(remove.dataset.removeSkill),1); renderSkills(); updateLivePreview();
    }
    if (edit) {
      const index = Number(edit.dataset.editSkill);
      const next = prompt("Edit skill", profile.skills[index]);
      if (next && next.trim()) { profile.skills[index] = next.trim(); renderSkills(); updateLivePreview(); }
    }
  });
  document.getElementById("addTimeline").addEventListener("click", () => {
    const input = document.getElementById("timelineInput");
    const entry = input.value.trim();
    if (!entry) return;
    profile.timeline.push(entry); input.value = ""; renderTimeline(); updateLivePreview();
  });
  document.getElementById("timelineList").addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-timeline]");
    const remove = event.target.closest("[data-remove-timeline]");
    if (remove) {
      profile.timeline.splice(Number(remove.dataset.removeTimeline),1);
      renderTimeline(); updateLivePreview();
    }
    if (edit) {
      const index = Number(edit.dataset.editTimeline);
      const next = prompt("Edit timeline entry", profile.timeline[index]);
      if (next && next.trim()) { profile.timeline[index] = next.trim(); renderTimeline(); updateLivePreview(); }
    }
  });
  document.getElementById("addProject").addEventListener("click", () => {
    profile.projects.push({title:"Untitled Project",description:"Add a clear description of this project.",technologies:"Technology list",status:"Prototype",image:"",link:"",source:""});
    renderProjects(); updateLivePreview();
  });
  document.getElementById("projectEditor").addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-project]");
    const remove = event.target.closest("[data-delete-project]");
    if (remove) { profile.projects.splice(Number(remove.dataset.deleteProject),1);renderProjects();updateLivePreview(); }
    if (edit) openProjectEditor(Number(edit.dataset.editProject));
  });
  function openProjectEditor(index) {
    const project = profile.projects[index];
    const holder = document.getElementById("projectEditor");
    holder.innerHTML = `<div class="form-grid">
      ${field("projectTitle","Title",project.title)}${field("projectStatus","Status",project.status)}
      ${field("projectDescription","Description",project.description,true)}${field("projectTechnologies","Technologies",project.technologies)}
      ${field("projectLink","Project URL",project.link)}${field("projectSource","Source URL",project.source)}
      <div class="field full"><label>Project image</label><input type="file" id="projectImage" accept="image/jpeg,image/png,image/webp"><button type="button" id="cancelProject" class="button button-secondary mt-3">Back to project list</button></div>
    </div>`;
    ["projectTitle","projectStatus","projectDescription","projectTechnologies","projectLink","projectSource"].forEach((id) => document.getElementById(id).addEventListener("input",(event) => {
      const key = {projectTitle:"title",projectStatus:"status",projectDescription:"description",projectTechnologies:"technologies",projectLink:"link",projectSource:"source"}[id];
      project[key] = event.target.value; updateLivePreview();
    }));
    document.getElementById("projectImage").addEventListener("change",(event) => {
      const file=event.target.files[0]; if(!file)return;
      if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>8*1024*1024)return showToast("Use a JPG, PNG or WebP under 8 MB.");
      const reader=new FileReader();reader.onload=()=>{project.image=reader.result;updateLivePreview();};reader.readAsDataURL(file);
    });
    document.getElementById("cancelProject").addEventListener("click",renderProjects);
  }
  function field(id,label,value,textarea=false) {
    return `<div class="field ${textarea?"full":""}"><label for="${id}">${label}</label>${textarea?`<textarea id="${id}">${TemplateEngine.escapeHtml(value)}</textarea>`:`<input id="${id}" value="${TemplateEngine.escapeHtml(value)}">`}</div>`;
  }
  document.querySelectorAll("[data-device]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-device]").forEach((node)=>node.classList.remove("active"));button.classList.add("active");
    const frame=document.getElementById("livePreview");frame.style.width=button.dataset.device==="mobile"?"390px":"100%";frame.style.margin=button.dataset.device==="mobile"?"0 auto":"0";
  }));
  document.getElementById("saveChanges").addEventListener("click", () => { collectProfile();document.querySelectorAll("[data-design]").forEach((node)=>profile[node.dataset.design]=node.value);profile.skillCatalogVersion=1;profile.projectsCatalogVersion=1;localStorage.setItem("saptakPortfolioProfile",JSON.stringify(profile));showToast("Changes saved locally."); });
  document.getElementById("resetChanges").addEventListener("click", () => { if(!confirm("Reset all local portfolio customisations?"))return;localStorage.removeItem("saptakPortfolioProfile");profile=SaptakProfile.loadProfile();hydrate();updateLivePreview();showToast("Customisation reset."); });
  document.getElementById("previewWebsite").addEventListener("click", () => { collectProfile();sessionStorage.setItem("saptakLivePreviewProfile",JSON.stringify(profile));window.open("index.html","_blank","noopener"); });
  function showToast(message) { const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600); }
  hydrate();updateLivePreview();
  if (window.lucide) lucide.createIcons();
})();
