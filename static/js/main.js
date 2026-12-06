// Mobile menu
(function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }
  // Close language menu when clicking elsewhere
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.lang[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });
})();

// Open / closed status in shop time (America/Vancouver)
(function () {
  var els = document.querySelectorAll(".status[data-hours]");
  if (!els.length) return;
  function update() {
    els.forEach(function (el) {
      var hours = JSON.parse(el.dataset.hours);
      var labels = JSON.parse(el.dataset.labels);
      var parts = {};
      new Intl.DateTimeFormat("en-US", { timeZone: el.dataset.tz, weekday: "short", hour: "numeric", minute: "numeric", hour12: false })
        .formatToParts(new Date())
        .forEach(function (p) { parts[p.type] = p.value; });
      var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
      var now = (parseInt(parts.hour, 10) % 24) + parseInt(parts.minute, 10) / 60;
      var h = hours[day];
      var state = "closed";
      if (h) {
        if (now >= h[0] && now < h[1]) state = now >= h[1] - 1 ? "closing" : "open";
        else if (now >= h[0] - 1 && now < h[0]) state = "soon";
      }
      el.className = "status is-" + (state === "closing" ? "soon" : state);
      el.querySelector(".status-text").textContent = labels[state];
    });
  }
  update();
  setInterval(update, 60000);
})();

// Copy WeChat ID
document.querySelectorAll("button.copy[data-copy]").forEach(function (b) {
  b.addEventListener("click", function () {
    var txt = b.dataset.copy, orig = b.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(
      function () { b.textContent = b.dataset.done; setTimeout(function () { b.textContent = orig; }, 1600); },
      function () { window.prompt("WeChat ID", txt); }
    );
  });
});

// Hide promotions past their end date (in case the site wasn't rebuilt)
(function () {
  var today = new Date().toISOString().slice(0, 10);
  document.querySelectorAll(".promo[data-until]").forEach(function (p) {
    if (p.dataset.until && p.dataset.until < today) p.remove();
  });
})();

// "Copy ID & open WeChat": there is no public link that opens a follow/add page
// from an outside browser, so copy the ID, then launch WeChat for the user to paste.
document.querySelectorAll("a.btn-wechat[data-copy]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    e.preventDefault();
    var hint = a.parentNode.querySelector(".wechat-hint");
    function go() {
      if (hint) hint.hidden = false;
      setTimeout(function () { window.location.href = "weixin://"; }, 350);
    }
    if (navigator.clipboard) navigator.clipboard.writeText(a.dataset.copy).then(go, go);
    else go();
  });
});

// Motion: scroll reveal, card spotlight, header shadow
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  document.querySelectorAll(".tcard").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  if (reduce || !("IntersectionObserver" in window)) return;
  var targets = document.querySelectorAll(
    ".section-head, .tcard, .why-item, .story > *, .about-text > *, .about-mark, .card, .cta-grid > *, .promo, .empty, .note, .map"
  );
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  targets.forEach(function (el) {
    // stagger siblings in the same grid
    var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
    el.style.setProperty("--d", Math.min(sibs, 5) * 0.08 + "s");
    el.classList.add("reveal");
    io.observe(el);
  });
})();
