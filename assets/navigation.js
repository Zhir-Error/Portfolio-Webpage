const map = document.getElementById("map");
const mobile = window.matchMedia("(max-width: 680px)");

function markDestination() {
  for (const link of document.querySelectorAll("nav a")) {
    if (link.hash === location.hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

if (typeof map.hidePopover === "function") {
  map.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    map.hidePopover();
    const section = document.getElementById(link.hash.slice(1));
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  });
  mobile.addEventListener("change", () => map.hidePopover());
  document.documentElement.classList.add("has-map");
}

window.addEventListener("hashchange", markDestination);
markDestination();
