const colorScheme = matchMedia("(prefers-color-scheme: dark)");

function setTheme(mode, persist = true) {
  const resolved = mode === "system"
    ? (colorScheme.matches ? "dark" : "light")
    : mode;

  document.documentElement.dataset.docsTheme = mode;
  document.documentElement.dataset.bsTheme = resolved;

  document.querySelectorAll("[data-theme-value]").forEach((button) => {
    const active = button.dataset.themeValue === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });

  if (persist) {
    localStorage.setItem("velods-docs-theme", mode);
  }
}

document.querySelectorAll("[data-theme-value]").forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.themeValue));
});

colorScheme.addEventListener("change", () => {
  if (document.documentElement.dataset.docsTheme === "system") {
    setTheme("system", false);
  }
});

setTheme(document.documentElement.dataset.docsTheme || "system", false);

if (window.PagefindUI) {
  document.querySelectorAll(".docs-search").forEach((element) => {
    new PagefindUI({
      element,
      showSubResults: true,
      resetStyles: false,
      placeholder: "Search the manual"
    });
  });
}

const toc = document.querySelector("#page-toc");
const headings = [...document.querySelectorAll(".docs-main h2, .docs-main h3")];

if (toc && headings.length) {
  headings.forEach((heading) => {
    if (!heading.id) {
      heading.id = heading.textContent
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }

    const link = document.createElement("a");
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent;
    if (heading.tagName === "H3") {
      link.className = "ms-2";
    }
    toc.append(link);
  });
} else if (toc) {
  toc.closest(".docs-on-this-page")?.remove();
}
