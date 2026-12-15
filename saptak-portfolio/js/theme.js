(function () {
  "use strict";
  function setTheme(theme) {
    document.body.dataset.theme = theme;
    document.documentElement.dataset.bsTheme = theme;
  }
  window.ThemeManager = {setTheme};
})();
