(function () {
  "use strict";
  const button = document.getElementById("exportWebsite");
  if (!button) return;
  button.addEventListener("click", exportWebsite);

  async function exportWebsite() {
    if (!window.JSZip) return showExportToast("ZIP library is still loading. Please try again.");
    const profile = SaptakProfile.loadProfile();
    collectUnsavedProfile(profile);
    const zip = new JSZip();
    const css = await fetchText("css/global.css");
    const components = await fetchText("css/components.css");
    const responsive = await fetchText("css/responsive.css");
    const templates = await fetchText("css/templates.css");
    zip.file("css/style.css", css + "\n" + components);
    zip.file("css/responsive.css", responsive);
    zip.file("css/templates.css", templates);
    zip.file("js/app.js", await fetchText("js/app.js"));
    zip.file("js/theme.js", await fetchText("js/theme.js"));
    zip.file("js/template-engine.js", await fetchText("js/template-engine.js"));
    zip.file("js/profile.js", exportedProfileScript(profile));
    zip.file("assets/images/.gitkeep", "");
    const exportedImage = await addProfileImage(zip, profile.image);
    if (exportedImage) profile.image = exportedImage;
    zip.file("assets/icons/favicon.svg", await fetchText("assets/icons/favicon.svg"));
    zip.file("project-demos/demo.css", await fetchText("project-demos/demo.css"));
    zip.file("project-demos/demo.js", await fetchText("project-demos/demo.js"));
    for (const demo of ["aether-studio","nova-finance","arcadia-homes","pulse-fitness","frame-and-form"]) {
      zip.file(`project-demos/${demo}.html`, await fetchText(`project-demos/${demo}.html`));
    }
    zip.file("robots.txt", "User-agent: *\nAllow: /\n");
    zip.file("index.html", buildExportPage(profile,"home"));
    zip.file("about.html", buildExportPage(profile,"about"));
    zip.file("projects.html", buildExportPage(profile,"projects"));
    zip.file("contact.html", buildExportPage(profile,"contact"));

    const blob = await zip.generateAsync({type:"blob"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "saptak-pyne-portfolio.zip";
    document.body.appendChild(link);link.click();link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href),1000);
    showExportToast("Website ZIP export created.");
  }
  function collectUnsavedProfile(profile) {
    document.querySelectorAll("[data-field]").forEach((node)=>profile[node.dataset.field]=node.value);
    document.querySelectorAll("[data-social]").forEach((node)=>profile.social[node.dataset.social]=node.value);
    document.querySelectorAll("[data-design]").forEach((node)=>profile[node.dataset.design]=node.value);
  }
  async function fetchText(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error("Unable to load " + path);
    return response.text();
  }
  async function addProfileImage(zip, image) {
    if (!image) return "";
    if (image.startsWith("data:image/")) {
      const [header, data] = image.split(",");
      const mime = header.match(/data:(image\/[^;]+)/)?.[1] || "image/jpeg";
      const extension = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
      const path = `assets/images/profile.${extension}`;
      zip.file(path, data, {base64:true});
      return path;
    }
    const response = await fetch(image);
    if (!response.ok) throw new Error("Unable to load the profile image.");
    const path = "assets/images/profile-image.jpeg";
    zip.file(path, await response.blob());
    return path;
  }
  function exportedProfileScript(profile) {
    return `(function(){window.SaptakProfile={loadProfile:function(){return ${JSON.stringify(profile)};},defaultProfile:${JSON.stringify(profile)}};})();`;
  }
  function escapeHtml(value) { return String(value||"").replace(/[&<>"']/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[char]); }
  function escapeAttr(value) { return escapeHtml(value).replace(/`/g,"&#96;"); }
  function head(title,description) {
    return `<!doctype html><html lang="en" data-bs-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}"><link rel="icon" href="assets/icons/favicon.svg"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="css/style.css"><link rel="stylesheet" href="css/responsive.css"><link rel="stylesheet" href="css/templates.css"><script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js" defer><\/script></head>`;
  }
  function nav(active) {
    return `<header class="site-header" id="siteHeader"><nav class="nav-shell container" aria-label="Primary navigation"><a class="brand" href="index.html"><span>SP</span><b> SAPTAK PYNE</b></a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="navMenu" aria-label="Open navigation"><i data-lucide="menu"></i></button><div class="nav-menu" id="navMenu"><a href="index.html" ${active==="home"?'class="active"':""}>Home</a><a href="about.html" ${active==="about"?'class="active"':""}>About</a><a href="projects.html" ${active==="projects"?'class="active"':""}>Projects</a><a href="contact.html" ${active==="contact"?'class="active"':""}>Contact</a></div></nav></header>`;
  }
  function buildExportPage(profile,page) {
    let main="";
    if(page==="home") {
      main=`<main><section class="hero section"><div class="hero-grid container"><div class="hero-copy"><p class="eyebrow">HELLO, I'M</p><h1 data-profile="name">${escapeHtml(profile.name).toUpperCase()}</h1><p class="hero-title">${escapeHtml(profile.title).toUpperCase()}</p><p class="hero-lead">${escapeHtml(profile.description)}</p><div class="hero-actions"><a class="button button-primary" href="projects.html">Explore My Work</a><a class="button button-secondary" href="about.html">About Me</a></div></div><div class="hero-visual"><div class="portrait-frame portrait-${escapeHtml(profile.portraitStyle)}">${profile.image?`<img src="${escapeAttr(profile.image)}" alt="${escapeHtml(profile.name)}">`:'<div class="portrait-placeholder"><span>Profile photograph placeholder</span></div>'}</div></div></div></section><section class="impact-section section"><div class="container impact-grid"><h2>Great products come from experimentation, persistence and execution.</h2><div class="impact-mantra"><span>BUILD.</span><span>CREATE.</span><span>INNOVATE.</span></div></div></section></main>`;
    } else if(page==="about") {
      main=`<main><section class="page-hero section"><div class="container"><p class="eyebrow">ABOUT ME</p><h1>Curiosity, craft and continuous learning.</h1></div></section><section class="section"><div class="container about-layout"><div class="portrait-frame portrait-rounded">${profile.image?`<img src="${escapeAttr(profile.image)}" alt="${escapeHtml(profile.name)}">`:'<div class="portrait-placeholder"><span>Profile photograph placeholder</span></div>'}</div><div><p class="lead">${escapeHtml(profile.biography)}</p><h2>Development philosophy</h2><p>Learn by building, keep systems understandable, iterate carefully and let curiosity guide practical experimentation.</p></div></div></section></main>`;
    } else if(page==="projects") {
      main=`<main><section class="page-hero section"><div class="container"><p class="eyebrow">SELECTED WORK</p><h1>Projects, experiments and original applications.</h1></div></section><section class="section"><div class="container"><div class="project-grid">${profile.projects.map((project,index)=>`<article class="project-card"><div class="project-thumb">${project.image?`<img src="${escapeAttr(project.image)}" alt="${escapeHtml(project.title)}">`:""}</div><div class="project-body"><div class="project-meta"><span>Project ${String(index+1).padStart(2,"0")}</span><span>${escapeHtml(project.status)}</span></div><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p><p><small>${escapeHtml(project.technologies)}</small></p>${project.link?`<a class="text-link" href="${escapeAttr(project.link)}" target="_blank" rel="noopener">View Project</a>`:""}</div></article>`).join("")}</div></div></section></main>`;
    } else {
      const s=profile.social||{};
      main=`<main><section class="contact-section section"><div class="container contact-grid"><div><p class="eyebrow">LET'S CONNECT</p><h1>Have an interesting idea, project or opportunity? Let's connect.</h1></div><div class="contact-links">${s.email?`<a href="mailto:${escapeAttr(s.email)}">Email</a>`:""}${s.linkedin?`<a href="${escapeAttr(s.linkedin)}">LinkedIn</a>`:""}${s.github?`<a href="${escapeAttr(s.github)}">GitHub</a>`:""}${s.instagram?`<a href="${escapeAttr(s.instagram)}">Instagram</a>`:""}${s.youtube?`<a href="${escapeAttr(s.youtube)}">YouTube</a>`:""}</div></div></section></main>`;
    }
    return head((page==="home"?profile.name+" | Software Developer":page+" | "+profile.name),profile.description)+`<body data-template="${profile.template}" data-theme="${profile.theme}">${nav(page)}${main}<footer class="site-footer"><div class="container footer-grid"><div><a class="brand"><span>SP</span><b> ${escapeHtml(profile.name).toUpperCase()}</b></a><p>${escapeHtml(profile.title)} | Technology Creator</p></div></div></footer><script src="js/profile.js"><\/script><script src="js/template-engine.js"><\/script><script src="js/theme.js"><\/script><script src="js/app.js"><\/script></body></html>`;
  }
  function showExportToast(message) {
    const toast=document.getElementById("toast");
    if(!toast)return;
    toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600);
  }
})();
