/* Bilingual switching: English by default, Korean on demand.
   Every translated node carries data-en / data-ko. The choice is kept in localStorage. */
(function () {
  var KEY = "seokmin-site-lang";
  var DEFAULT = "en";

  function read() {
    try {
      var saved = localStorage.getItem(KEY);
      return saved === "ko" ? "ko" : DEFAULT;
    } catch (e) {
      return DEFAULT;
    }
  }

  function apply(lang) {
    var html = document.documentElement;
    html.setAttribute("lang", lang === "ko" ? "ko" : "en");

    var nodes = document.querySelectorAll("[data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var value = nodes[i].getAttribute("data-" + lang);
      if (value !== null && value !== "") {
        nodes[i].textContent = value;
      }
    }

    var title = html.getAttribute("data-title-" + lang);
    if (title) {
      document.title = title;
    }

    var switches = document.querySelectorAll("[data-set-lang]");
    for (var j = 0; j < switches.length; j++) {
      var active = switches[j].getAttribute("data-set-lang") === lang;
      switches[j].className = active ? "on" : "";
      switches[j].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function set(lang) {
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {
      /* private mode: switching still works for this page */
    }
    apply(lang);
  }

  document.addEventListener("click", function (e) {
    var target = e.target && e.target.closest ? e.target.closest("[data-set-lang]") : null;
    if (!target) return;
    e.preventDefault();
    set(target.getAttribute("data-set-lang"));
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { apply(read()); });
  } else {
    apply(read());
  }

  window.seokminSetLang = set;
})();
