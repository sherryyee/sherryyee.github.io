(function () {
  var STORAGE_KEY = "site-lang";

  function getSavedLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var queryLang = params.get("lang");
      if (queryLang === "en" || queryLang === "zh") {
        return queryLang;
      }
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "zh") {
        return stored;
      }
    } catch (e) {
      /* Ignore storage/URL errors in restricted browser modes */
    }
    var current = document.documentElement.getAttribute("data-lang");
    return current === "en" ? "en" : "zh";
  }

  function applyLang(lang, persist) {
    var normalized = lang === "en" ? "en" : "zh";
    document.documentElement.setAttribute("data-lang", normalized);
    document.documentElement.setAttribute("lang", normalized === "en" ? "en" : "zh-CN");

    if (document.body) {
      var titleZh = document.body.getAttribute("data-title-zh");
      var titleEn = document.body.getAttribute("data-title-en");
      if (normalized === "en" && titleEn) {
        document.title = titleEn;
      } else if (normalized === "zh" && titleZh) {
        document.title = titleZh;
      }
    }

    var btn = document.getElementById("lang-toggle-btn");
    if (btn) {
      btn.setAttribute("aria-pressed", normalized === "en" ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        normalized === "en" ? "切换到中文" : "Switch to English"
      );
      btn.setAttribute(
        "title",
        normalized === "en" ? "切换到中文" : "Switch to English"
      );
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, normalized);
      } catch (e) {
        /* Ignore storage errors */
      }
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", normalized);
          window.history.replaceState({}, "", url.toString());
        }
      } catch (e) {
        /* Ignore history API errors */
      }
    }

    /* Let greedy-navigation recalculate link widths after text changes */
    try {
      window.dispatchEvent(new Event("resize"));
    } catch (e) {
      /* Ignore older browsers */
    }
  }

  function toggleLang(event) {
    if (event) {
      event.preventDefault();
    }
    var current = document.documentElement.getAttribute("data-lang");
    var next = current === "en" ? "zh" : "en";
    applyLang(next, true);
  }

  function init() {
    applyLang(getSavedLang(), false);

    var btn = document.getElementById("lang-toggle-btn");
    if (btn) {
      btn.addEventListener("click", toggleLang);
      btn.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          toggleLang(event);
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
