/* ============================================================================
   Nizk — page behaviour
   ----------------------------------------------------------------------------
   Three jobs: fill the text from content.js, run the mobile menu, validate the
   signup form. No external requests and no tracking of any kind.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- helpers ---------- */
  function get(path, source) {
    return path.split(".").reduce(function (obj, key) {
      if (obj === null || obj === undefined) return undefined;
      return obj[key];
    }, source);
  }

  /* ---------- 1) fill the content ---------- */
  function renderContent() {
    if (typeof CONTENT === "undefined") {
      console.warn("content.js is not loaded: the page text was not filled in.");
      return;
    }

    var year = String(new Date().getFullYear());

    document.querySelectorAll("[data-c]").forEach(function (el) {
      var path = el.getAttribute("data-c");
      var value = get(path, CONTENT);
      if (value === undefined || value === null) return;
      value = String(value).replace("{year}", year);

      var attr = el.getAttribute("data-c-attr");
      if (attr) {
        el.setAttribute(attr, value);
      } else if (el.tagName === "META") {
        el.setAttribute("content", value);
      } else if (value.indexOf("\n") !== -1) {
        // a new line in content.js is a line break on the page
        el.textContent = "";
        value.split("\n").forEach(function (part, i) {
          if (i) el.appendChild(document.createElement("br"));
          el.appendChild(document.createTextNode(part));
        });
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-href]").forEach(function (el) {
      var value = get(el.getAttribute("data-href"), CONTENT);
      if (value) el.setAttribute("href", value);
    });

    if (CONTENT.meta && CONTENT.meta.title) {
      document.title = CONTENT.meta.title;
    }

    // Logo: if an image is set, swap it in for the drawn letter mark
    var logo = CONTENT.brand && CONTENT.brand.logo;
    if (logo) {
      document.querySelectorAll(".brand-mark").forEach(function (mark) {
        var img = document.createElement("img");
        img.src = logo;
        img.alt = "";
        mark.textContent = "";
        mark.appendChild(img);
      });
    }
  }

  /* ---------- 2) mobile menu ---------- */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var label = CONTENT && CONTENT.nav
        ? (open ? CONTENT.nav.closeMenuLabel || "Close menu" : CONTENT.nav.menuLabel || "Open menu")
        : "Menu";
      toggle.setAttribute("aria-label", label);
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && nav.classList.contains("is-open")) setOpen(false);
    });
  }

  /* ---------- 3) the signup form ---------- */
  function initForm() {
    var form = document.getElementById("signupForm");
    var success = document.getElementById("formSuccess");
    var resetBtn = document.getElementById("formReset");
    if (!form || !success) return;

    var fields = {
      name: {
        input: document.getElementById("f-name"),
        error: document.getElementById("err-name"),
        test: function (v) { return v.trim().length >= 2; }
      },
      email: {
        input: document.getElementById("f-email"),
        error: document.getElementById("err-email"),
        test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }
      }
    };

    var attempted = false;

    function validate(key) {
      var field = fields[key];
      if (!field || !field.input) return true;
      var ok = field.test(field.input.value);
      field.input.classList.toggle("is-invalid", !ok);
      field.input.setAttribute("aria-invalid", ok ? "false" : "true");
      if (field.error) field.error.hidden = ok;
      return ok;
    }

    function validateAll() {
      var firstBad = null;
      Object.keys(fields).forEach(function (key) {
        if (!validate(key) && !firstBad) firstBad = fields[key].input;
      });
      return firstBad;
    }

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field.input) return;
      var handler = function () {
        if (attempted) validate(key);
      };
      field.input.addEventListener("input", handler);
      field.input.addEventListener("blur", handler);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      attempted = true;

      var firstBad = validateAll();
      if (firstBad) {
        firstBad.focus({ preventScroll: true });
        firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      // Nothing is sent to a server: the success message is local only.
      var name = fields.name.input.value.trim();
      var contact = fields.email.input.value.trim();
      var body = document.querySelector("#formSuccess p");
      if (body && CONTENT && CONTENT.signup) {
        body.textContent = CONTENT.signup.successBody
          .replace("{name}", name)
          .replace("{contact}", contact);
      }

      form.hidden = true;
      success.hidden = false;
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        attempted = false;
        Object.keys(fields).forEach(function (key) {
          var field = fields[key];
          if (!field.input) return;
          field.input.classList.remove("is-invalid");
          field.input.setAttribute("aria-invalid", "false");
          if (field.error) field.error.hidden = true;
        });
        success.hidden = true;
        form.hidden = false;
        fields.name.input.focus();
      });
    }
  }

  /* ---------- run ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderContent();
    initNav();
    initForm();
  });
})();
