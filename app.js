(function () {
  var themeKey = "site-theme";
  var fontKey = "site-font-size";
  var themes = ["white", "dark", "pink"];

  function getThemeIndex(theme) {
    var i = themes.indexOf(theme);
    return i < 0 ? 1 : i;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  function applyFont(size) {
    document.body.style.setProperty("--font-scale", size === "small" ? "0.94" : size === "large" ? "1.08" : "1");
  }

  function updateProgress() {
    var bar = document.getElementById("progress-bar");
    if (!bar) return;
    var root = document.documentElement;
    var max = root.scrollHeight - root.clientHeight;
    var pct = max > 0 ? (root.scrollTop / max) * 100 : 0;
    bar.style.width = pct + "%";
  }

  function setupReveal() {
    var nodes = document.querySelectorAll(".hero, .card, .article, .tldr, .timeline-node, .toc");
    nodes.forEach(function (node) {
      node.classList.add("reveal");
    });
    var ob = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) entry.target.classList.add("in");
        });
      },
      { threshold: 0.1 }
    );
    nodes.forEach(function (node) {
      ob.observe(node);
    });
  }

  function setupToc() {
    var toc = document.getElementById("toc-list");
    var content = document.getElementById("article-content");
    if (!toc || !content) return;
    var headings = content.querySelectorAll("section h2");
    toc.innerHTML = "";
    headings.forEach(function (h, i) {
      if (!h.id) h.id = "section-" + (i + 1);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      toc.appendChild(li);
    });
    var links = toc.querySelectorAll("a");
    var ob = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-42% 0px -50% 0px" }
    );
    headings.forEach(function (h) {
      ob.observe(h);
    });
  }

  function setupSettings(savedTheme, savedFont) {
    var settings = document.getElementById("settings");
    var gear = document.getElementById("settings-gear");
    var slider = document.getElementById("theme-slider");
    var marks = [document.getElementById("mark-0"), document.getElementById("mark-1"), document.getElementById("mark-2")];
    var value = document.getElementById("theme-value");
    var fontSelect = document.getElementById("font-size-select");

    function renderTheme(theme) {
      var i = getThemeIndex(theme);
      if (slider) slider.value = String(i);
      if (value) value.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
      marks.forEach(function (mark, idx) {
        if (!mark) return;
        mark.classList.toggle("active", idx === i);
      });
    }

    renderTheme(savedTheme);
    if (fontSelect) fontSelect.value = savedFont;

    if (gear && settings) {
      gear.addEventListener("click", function () {
        settings.classList.toggle("open");
      });
      document.addEventListener("click", function (e) {
        if (!settings.contains(e.target)) settings.classList.remove("open");
      });
    }

    if (slider) {
      slider.addEventListener("input", function () {
        var theme = themes[Number(slider.value)] || "dark";
        localStorage.setItem(themeKey, theme);
        applyTheme(theme);
        renderTheme(theme);
      });
    }

    if (fontSelect) {
      fontSelect.addEventListener("change", function () {
        localStorage.setItem(fontKey, fontSelect.value);
        applyFont(fontSelect.value);
      });
    }
  }

  function setupTLDR() {
    document.querySelectorAll("[data-tldr-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-tldr-toggle");
        var target = document.getElementById(id);
        if (!target) return;
        target.classList.toggle("hidden");
        btn.textContent = target.classList.contains("hidden") ? "Show TL;DR" : "Hide TL;DR";
      });
    });
  }

  function setupTimeline() {
    document.querySelectorAll(".timeline-node").forEach(function (node) {
      node.addEventListener("click", function () {
        node.classList.toggle("open");
      });
      node.setAttribute("tabindex", "0");
      node.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          node.classList.toggle("open");
        }
      });
    });
  }

  function loadStats() {
    var targets = document.querySelectorAll("[data-stat]");
    if (!targets.length) return;
    fetch("stats.json")
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        targets.forEach(function (el) {
          var key = el.getAttribute("data-stat");
          if (data[key]) el.textContent = data[key];
        });
      })
      .catch(function () {});
  }

  function loadGlossary() {
    var list = document.getElementById("glossary-list");
    var search = document.getElementById("glossary-search");
    if (!list || !search) return;
    fetch("glossary.json")
      .then(function (r) {
        return r.json();
      })
      .then(function (items) {
        function render(q) {
          list.innerHTML = "";
          items
            .filter(function (it) {
              return (
                it.term.toLowerCase().indexOf(q) > -1 ||
                it.definition.toLowerCase().indexOf(q) > -1
              );
            })
            .forEach(function (it) {
              var card = document.createElement("article");
              card.className = "card";
              card.style.padding = "0.9rem";
              card.innerHTML = "<h3>" + it.term + "</h3><p>" + it.definition + "</p>";
              list.appendChild(card);
            });
        }
        render("");
        search.addEventListener("input", function () {
          render(search.value.trim().toLowerCase());
        });
      })
      .catch(function () {});
  }

  var savedTheme = localStorage.getItem(themeKey) || "dark";
  applyTheme(savedTheme);

  window.addEventListener("DOMContentLoaded", function () {
    var savedFont = localStorage.getItem(fontKey) || "normal";
    applyFont(savedFont);
    setupSettings(savedTheme, savedFont);
    setupTLDR();
    setupTimeline();
    setupToc();
    setupReveal();
    loadStats();
    loadGlossary();
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  });
})();
