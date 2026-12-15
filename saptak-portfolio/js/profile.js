(function () {
  "use strict";
  const defaultProfile = {
    name: "Saptak Pyne",
    title: "Software Developer",
    description: "I build digital experiences, explore technology and transform creative ideas into practical software.",
    biography: "I'm Saptak Pyne, a developer passionate about technology, software development and digital innovation. I enjoy experimenting with new ideas, developing websites, exploring software engineering and creating useful digital experiences.",
    image: "assets/images/WhatsApp%20Image%202026-12-14%20at%209.29.56%20PM.jpeg",
    portraitStyle: "circular",
    portraitPosition: "50% 35%",
    accent: "#A78BFA",
    typography: "grotesk",
    theme: "dark",
    template: "dark-developer",
    layout: "balanced",
    skills: [
      "HTML5", "CSS3", "JavaScript", "TypeScript", "Bootstrap", "Tailwind CSS", "Sass", "Git", "GitHub",
      "Python", "Java", "C", "C++", "Node.js", "npm", "Figma", "SQL", "MySQL", "Linux",
      "Docker", "GitHub Actions", "REST APIs", "JSON", "Responsive Web Design", "UI/UX Design",
      "Accessibility", "Web Performance", "Software Development", "Luau"
    ],
    projects: [
      { title: "Aether Studio", description: "A bold editorial landing page for a fictional creative agency.", technologies: "HTML, CSS, Responsive Design", status: "Frontend concept", image: "", link: "project-demos/aether-studio.html", source: "" },
      { title: "Nova Finance", description: "A polished fintech landing page with clear product highlights.", technologies: "HTML, CSS, JavaScript", status: "Frontend concept", image: "", link: "project-demos/nova-finance.html", source: "" },
      { title: "Arcadia Homes", description: "A refined property discovery website with searchable listings.", technologies: "HTML, CSS, JavaScript", status: "Frontend prototype", image: "", link: "project-demos/arcadia-homes.html", source: "" },
      { title: "Pulse Fitness", description: "An energetic wellness website with training plans and programs.", technologies: "HTML, CSS, Responsive Design", status: "Frontend concept", image: "", link: "project-demos/pulse-fitness.html", source: "" },
      { title: "Frame & Form", description: "A minimal interior design portfolio with an editorial gallery.", technologies: "HTML, CSS, CSS Grid", status: "Frontend concept", image: "", link: "project-demos/frame-and-form.html", source: "" }
    ],
    timeline: [
      "Discovering technology", "Learning web development", "Creating personal projects", "Exploring software engineering", "Building practical frontend experiences", "Developing original applications", "Future ambitions"
    ],
    social: { email: "", linkedin: "", github: "", instagram: "", youtube: "" }
  };

  function loadProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem("saptakPortfolioProfile") || "null");
      if (!saved) return structuredClone(defaultProfile);
      const migratedImage = saved.profileImageMigrated ? saved.image : defaultProfile.image;
      const savedSkills = saved.skillCatalogVersion === 1 && Array.isArray(saved.skills)
        ? saved.skills
        : defaultProfile.skills;
      const skills = savedSkills.filter((skill) => !["Roblox Studio", "VS Code"].includes(skill));
      const savedProjects = saved.projectsCatalogVersion === 1 && Array.isArray(saved.projects)
        ? saved.projects
        : defaultProfile.projects;
      const timeline = (Array.isArray(saved.timeline) ? saved.timeline : defaultProfile.timeline)
        .map((entry) => entry === "Building SPX Studio" ? "Building practical frontend experiences" : entry);
      return {
        ...structuredClone(defaultProfile), ...saved,
        image: migratedImage,
        profileImageMigrated: true,
        skills,
        projects: savedProjects,
        timeline,
        social: { ...defaultProfile.social, ...(saved.social || {}) }
      };
    } catch (_) {
      return structuredClone(defaultProfile);
    }
  }

  window.SaptakProfile = { defaultProfile, loadProfile };
})();
