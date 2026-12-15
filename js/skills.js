(function () {
  "use strict";
  const iconMap = {
    "HTML5": "devicon-html5-plain",
    "CSS3": "devicon-css3-plain",
    "JavaScript": "devicon-javascript-plain",
    "TypeScript": "devicon-typescript-plain",
    "Bootstrap": "devicon-bootstrap-plain",
    "Tailwind CSS": "devicon-tailwindcss-original",
    "Sass": "devicon-sass-original",
    "Git": "devicon-git-plain",
    "GitHub": "devicon-github-original",
    "Python": "devicon-python-plain",
    "Java": "devicon-java-plain",
    "C": "devicon-c-plain",
    "C++": "devicon-cplusplus-plain",
    "Node.js": "devicon-nodejs-plain",
    "npm": "devicon-npm-original-wordmark",
    "Figma": "devicon-figma-plain",
    "SQL": "devicon-azuresqldatabase-plain",
    "MySQL": "devicon-mysql-original",
    "Linux": "devicon-linux-plain",
    "Docker": "devicon-docker-plain",
    "GitHub Actions": "devicon-githubactions-plain",
    "Luau": "devicon-lua-plain"
  };
  const fallbackIcons = {
    "REST APIs": "braces",
    "JSON": "braces",
    "Responsive Web Design": "monitor-smartphone",
    "UI/UX Design": "panels-top-left",
    "Accessibility": "accessibility",
    "Web Performance": "gauge",
    "Software Development": "code-2"
  };
  const profile = SaptakProfile.loadProfile();
  const grid = document.getElementById("skillGrid");
  grid.className = "interest-grid skill-grid";
  grid.replaceChildren(...profile.skills.map((skill) => {
    const card = document.createElement("article");
    card.className = "skill-card";
    const logo = document.createElement("span");
    logo.className = "skill-logo";
    const devicon = iconMap[skill];
    if (devicon) {
      const icon = document.createElement("i");
      icon.className = devicon + " colored";
      icon.setAttribute("aria-hidden", "true");
      logo.appendChild(icon);
    } else {
      const icon = document.createElement("i");
      icon.dataset.lucide = fallbackIcons[skill] || "sparkles";
      icon.setAttribute("aria-hidden", "true");
      logo.appendChild(icon);
    }
    const heading = document.createElement("h3");
    heading.textContent = skill;
    card.append(logo, heading);
    return card;
  }));
  if (window.lucide) window.lucide.createIcons();
})();
