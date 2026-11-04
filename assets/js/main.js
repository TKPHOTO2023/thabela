/* Thabela Inc. Attorneys — site interactions */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var body = document.body;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("primary-menu");
  var toTop = document.querySelector(".to-top");

  /* Sticky header shadow + back-to-top */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 12);
    if (toTop) toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Mobile navigation */
  function setMenu(open) {
    body.classList.toggle("nav-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
    if (open && header) {
      var r = header.getBoundingClientRect();
      document.documentElement.style.setProperty("--menu-top", r.bottom + "px");
    }
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(!body.classList.contains("nav-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 980) setMenu(false); });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Hide broken remote images gracefully (navy background shows instead) */
  document.querySelectorAll("img").forEach(function (img) {
    function fail() { img.classList.add("img-failed"); }
    if (img.complete && img.naturalWidth === 0 && img.src) fail();
    img.addEventListener("error", fail);
  });

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Contact form: validates, then opens the visitor's email client with the enquiry */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var status = document.getElementById("form-status");
    /* Preselect the matter type when arriving from a service page (?matter=labour) */
    var pre = new URLSearchParams(window.location.search).get("matter");
    var sel = document.getElementById("matter");
    if (pre && sel && sel.querySelector('option[value="' + pre.replace(/[^a-z]/g, "") + '"]')) sel.value = pre;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var field = input.closest(".field") || input.parentElement;
        var valid = input.type === "checkbox" ? input.checked : input.checkValidity() && input.value.trim() !== "";
        if (field) field.classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) {
        var first = form.querySelector(".invalid input, .invalid select, .invalid textarea");
        if (first) first.focus();
        return;
      }
      var d = new FormData(form);
      var subject = "Website enquiry: " + (d.get("matter") || "General") + " — " + d.get("name");
      var lines = [
        "Name: " + d.get("name"),
        "Email: " + d.get("email"),
        "Phone: " + (d.get("phone") || "—"),
        "Organisation: " + (d.get("organisation") || "—"),
        "Matter type: " + (d.get("matter") || "—"),
        "",
        d.get("message")
      ];
      var href = "mailto:thabela@inc-law.co.za?cc=thabelapc@icloud.com&subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      if (status) {
        status.textContent = "Thank you. Your email app should now open with your enquiry ready to send. If it doesn't, please email thabela@inc-law.co.za or call 072 623 0705.";
        status.classList.add("show");
      }
    });
    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field && field.classList.contains("invalid")) {
        var v = e.target.type === "checkbox" ? e.target.checked : e.target.checkValidity();
        if (v) field.classList.remove("invalid");
      }
    });
  }
})();
