/* Ahoy visual business guide — small, dependency-free enhancements. */

(function () {
  "use strict";

  // Highlight the section currently in view.
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".section-nav a[href^='#']")
  );
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  var navBar = document.querySelector(".section-nav");

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
        if (navBar && navBar.scrollWidth > navBar.clientWidth) {
          var target =
            link.offsetLeft - navBar.clientWidth / 2 + link.offsetWidth / 2;
          navBar.scrollTo({
            left: Math.max(0, target),
            behavior: "smooth"
          });
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSection() {
    if (!sections.length) return;
    var marker = 150;
    var current = sections[0].id;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) {
        current = section.id;
      }
    });
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    ) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }

  var scrollScheduled = false;
  window.addEventListener(
    "scroll",
    function () {
      if (scrollScheduled) return;
      scrollScheduled = true;
      window.requestAnimationFrame(function () {
        scrollScheduled = false;
        updateActiveSection();
      });
    },
    { passive: true }
  );
  updateActiveSection();

  // Back-to-top button.
  var backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    function updateBackToTop() {
      backToTop.classList.toggle("visible", window.scrollY > 700);
    }
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
      var brand = document.querySelector(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  // Accessible scenario tabs.
  var tablists = document.querySelectorAll("[data-tabs]");
  tablists.forEach(function (tablist) {
    var tabs = Array.prototype.slice.call(
      tablist.querySelectorAll('[role="tab"]')
    );
    var panels = tabs
      .map(function (tab) {
        return document.getElementById(tab.getAttribute("aria-controls"));
      })
      .filter(Boolean);

    function activate(index) {
      tabs.forEach(function (tab, i) {
        var selected = i === index;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        if (panels[i]) panels[i].hidden = !selected;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(index);
      });
      tab.addEventListener("keydown", function (event) {
        var next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(next);
        tabs[next].focus();
      });
    });

    activate(0);
  });

  // Mark that JavaScript is available for progressive enhancement.
  document.documentElement.classList.add("js");
})();
