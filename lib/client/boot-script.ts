import {
  BRANDING_DEFAULT_COLOR_1,
  BRANDING_DEFAULT_COLOR_2,
  BRANDING_STORAGE_KEY,
  STORE_MAP,
} from "./store-map";

function embed(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

// Runs before React hydrates: applies the saved/system theme and any
// URL-based store branding (colors) straight to <html>. This avoids both the
// unbranded flash and the hydration mismatch of mutating the DOM later.
export function buildBootScript() {
  return `(function () {
  try {
    var theme = localStorage.getItem("theme");
    if (theme !== "dark" && theme !== "light") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
  try {
    var KEY = ${embed(BRANDING_STORAGE_KEY)};
    var MAP = ${embed(STORE_MAP)};
    var params = new URLSearchParams(window.location.search);
    var slug = params.get("store");
    var saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) {}
    var known = slug ? MAP[slug] || null : null;
    var brand = null;
    if (slug) {
      brand = {
        slug: slug,
        client: params.get("client") || (known && known.client) || "",
        name: params.get("name") || (known && known.name) || slug,
        type: params.get("type") || (known && known.type) || "fashion",
        color1: params.get("c1") || (known && known.color1) || ${embed(BRANDING_DEFAULT_COLOR_1)},
        color2: params.get("c2") || (known && known.color2) || ${embed(BRANDING_DEFAULT_COLOR_2)}
      };
      try { sessionStorage.setItem(KEY, JSON.stringify(brand)); } catch (e) {}
    } else if (saved) {
      brand = saved;
    }
    if (!brand) return;
    var root = document.documentElement;
    root.setAttribute("data-branded", "true");
    root.style.setProperty("--color-ink", brand.color1);
    root.style.setProperty("--color-canvas", brand.color2);
  } catch (e) {}
})();`;
}
