(function () {
  "use strict";
  const revealItems = document.querySelectorAll(".demo-section > *, .demo-card");
  revealItems.forEach((item) => item.classList.add("demo-reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {threshold: 0.12});
  revealItems.forEach((item) => observer.observe(item));

  const art = document.querySelector(".demo-art");
  if (art && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    art.addEventListener("pointermove", (event) => {
      const bounds = art.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      art.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
    });
    art.addEventListener("pointerleave", () => {
      art.style.transform = "";
    });
  }
})();
