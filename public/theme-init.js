(function () {
  try {
    var theme = localStorage.getItem("kamea-theme");
    var dark =
      theme === "dark" ||
      ((theme === "system" || !theme) &&
        matchMedia("(prefers-color-scheme: dark)").matches);

    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  } catch (_error) {}
})();
