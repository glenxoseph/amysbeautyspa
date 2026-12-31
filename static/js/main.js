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

// Open / closed status in shop time (America/Vancouver).
// "Closing soon" and "Closed now" also say when the shop next opens, e.g.
// "即将打烊 · 明日10点继续营业" or "即将打烊 · 周一（12月8日）10点继续营业".
(function () {
  var els = document.querySelectorAll(".status[data-hours]");
  if (!els.length) return;
  function fill(tpl, v) { return tpl.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ""; }); }
  function update() {
    els.forEach(function (el) {
      var weekly = JSON.parse(el.dataset.hours);
      var holidays = JSON.parse(el.dataset.holidays || "[]");
      var L = JSON.parse(el.dataset.labels);
      var parts = {};
      new Intl.DateTimeFormat("en-US", { timeZone: el.dataset.tz, year: "numeric", month: "numeric", day: "numeric", weekday: "short", hour: "numeric", minute: "numeric", hour12: false })
        .formatToParts(new Date())
        .forEach(function (p) { parts[p.type] = p.value; });
      var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
      var now = (parseInt(parts.hour, 10) % 24) + parseInt(parts.minute, 10) / 60;
      // hours for the shop-local day `k` days from today: null on Thursdays and statutory holidays
      var hoursOn = function (k) {
        var iso = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day + k)).toISOString().slice(0, 10);
        return holidays.indexOf(iso) >= 0 ? null : weekly[(day + k) % 7];
      };
      var h = hoursOn(0);
      var holidayToday = !h && weekly[day];
      var state = "closed";
      if (h) {
        if (now >= h[0] && now < h[1]) state = now >= h[1] - 1 ? "closing" : "open";
        else if (now >= h[0] - 1 && now < h[0]) state = "soon";
      }

      var text = holidayToday && L.holiday ? L.holiday : L[state];
      if ((state === "closing" || state === "closed") && L.reopen) {
        // next opening: later today (before opening time) or the next day with hours
        var k = h && now < h[0] ? 0 : 1;
        while (k < 14 && !hoursOn(k)) k++;
        var next = hoursOn(k);
        if (next) {
          var d = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day + k, 12));
          var when = k === 1 ? L.tomorrow : fill(L.dated, {
            weekday: /^[A-Za-z]/.test(L.days[0]) ? d.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }) : L.days[(day + k) % 7],
            month: d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
            m: d.getUTCMonth() + 1, day: d.getUTCDate()
          });
          var oh = Math.floor(next[0]), om = Math.round((next[0] - oh) * 60);
          var time = fill(L.hour, { h: oh + (om ? ":" + String(om).padStart(2, "0") : ""), h12: ((oh + 11) % 12 + 1) + (om ? ":" + String(om).padStart(2, "0") : ""), ampm: oh < 12 ? "AM" : "PM" });
          text += " · " + fill(k === 0 ? L.opensToday : L.reopen, { when: when, time: time });
        }
      }
      el.className = "status is-" + (state === "closing" ? "soon" : state);
      el.querySelector(".status-text").textContent = text;
    });
  }
  update();
  setInterval(update, 60000);
})();

// Hide promotions past their end date (in case the site wasn't rebuilt)
(function () {
  var today = new Date().toISOString().slice(0, 10);
  document.querySelectorAll(".promo[data-until]").forEach(function (p) {
    if (p.dataset.until && p.dataset.until < today) p.remove();
  });
})();

// Motion: scroll reveal, card spotlight, header shadow
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 01: tilt cards toward the cursor (mouse only)
  var finePointer = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer && !reduce) {
    // Big stacked cards tilt less than the small grid cards.
    document.querySelectorAll(".tcard, .scard-in").forEach(function (c) {
      var big = c.classList.contains("scard-in"), ry = big ? 6 : 12, rx = big ? 5 : 10, lift = big ? 0 : -6;
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.classList.add("tilting");
        c.style.transform = "perspective(" + (big ? 1600 : 900) + "px) rotateY(" + ((x - .5) * ry).toFixed(2) + "deg) rotateX(" + ((.5 - y) * rx).toFixed(2) + "deg) translateY(" + lift + "px)";
        c.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        c.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      });
      c.addEventListener("pointerleave", function () { c.classList.remove("tilting"); c.style.transform = ""; });
    });
  }

  // 15: earlier stacked cards shrink and dim as the next one slides over
  var scards = document.querySelectorAll(".scard");
  if (scards.length && !reduce) {
    var ticking = false;
    var stackUpdate = function () {
      ticking = false;
      scards.forEach(function (c, i) {
        var next = scards[i + 1];
        if (!next) return;
        var a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
        var p = Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height));
        c.style.transform = p ? "scale(" + (1 - p * .05).toFixed(4) + ")" : "";
        c.style.filter = p ? "brightness(" + (1 - p * .1).toFixed(3) + ")" : "";
      });
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(stackUpdate); } }, { passive: true });
    stackUpdate();
  }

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

// 10: gold dust in the hero (paused when off screen)
(function () {
  var cv = document.querySelector(".hero-dust");
  if (!cv || !cv.getContext) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var box = cv.parentNode, cx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
  var W = 0, H = 0, P = [], mouse = { x: -999, y: -999 }, running = false, raf = 0;
  function size() {
    W = box.clientWidth; H = box.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(80, W * H / 14000));
    while (P.length < n) P.push(make(Math.random() * H));
    P.length = n;
  }
  function make(y) { return { x: Math.random() * W, y: y, r: Math.random() * 1.7 + .4, v: Math.random() * .22 + .06, p: Math.random() * 6.28, dx: 0, dy: 0 }; }
  function frame(t) {
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < P.length; i++) {
      var q = P[i];
      q.y -= q.v; q.x += Math.sin(t / 2600 + q.p) * .14;
      var ddx = q.x - mouse.x, ddy = q.y - mouse.y, d = Math.sqrt(ddx * ddx + ddy * ddy);
      if (d < 100 && d > 0) { q.dx += ddx / d * .5; q.dy += ddy / d * .5; }
      q.dx *= .92; q.dy *= .92; q.x += q.dx; q.y += q.dy;
      if (q.y < -6) { P[i] = make(H + 6); continue; }
      var a = .32 + Math.sin(t / 700 + q.p) * .28;
      cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.2832);
      cx.fillStyle = "rgba(179,154,112," + a.toFixed(3) + ")";
      cx.shadowColor = "rgba(214,186,130,.9)"; cx.shadowBlur = 6; cx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
  function stop() { running = false; cancelAnimationFrame(raf); }
  size();
  window.addEventListener("resize", size);
  box.addEventListener("pointermove", function (e) { var r = box.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  box.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(box);
  else start();
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
})();

// Hero logo intro: damped-spring pop, then a coin flip that overshoots and settles (after the
// original site's canvas intro). Click the logo to spin it again.
(function () {
  var mark = document.querySelector(".hero-mark"), coin = mark && mark.querySelector(".coin");
  if (!coin) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !coin.animate) { mark.classList.add("ready"); return; }

  // Underdamped spring from 0 to 1: zeta = damping ratio, f = frequency in Hz.
  function spring(zeta, f) {
    var w = 2 * Math.PI * f, wd = w * Math.sqrt(1 - zeta * zeta);
    return function (t) { return 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + (zeta * w / wd) * Math.sin(wd * t)); };
  }
  function frames(fn, dur, make) {
    var out = [], n = 60;
    for (var i = 0; i <= n; i++) out.push(make(i === n ? 1 : fn((i / n) * dur)));
    return out;
  }

  mark.classList.add("ready");
  var pop = spring(0.42, 1.3);
  mark.animate(frames(pop, 1.4, function (x) { return { transform: "scale(" + (0.2 + 0.8 * x).toFixed(4) + ")", opacity: Math.min(1, x * 3).toFixed(3) }; }),
    { duration: 1400, easing: "linear", fill: "backwards" });

  var flip = spring(0.28, 1.05);
  var angle = 180, busy = false;
  function spin(from, to, delay, done) {
    busy = true;
    var a = coin.animate(frames(flip, 2.1, function (x) { return { transform: "rotateY(" + (from + (to - from) * x).toFixed(2) + "deg)" }; }),
      { duration: 2100, delay: delay, easing: "linear", fill: "backwards" });
    a.onfinish = function () { busy = false; if (done) done(); };
  }
  spin(0, 180, 450);
  coin.addEventListener("click", function () { if (!busy) spin(angle, angle + 360, 0); });
})();

// WeChat QR: open a large version in a dialog (click, Esc or the × closes it)
(function () {
  var dlg;
  function open(src, closeLabel, alt) {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "qr-dialog";
      dlg.innerHTML = '<img alt=""><button type="button" class="qr-close">×</button>';
      dlg.addEventListener("click", function () { dlg.close(); });
      document.body.appendChild(dlg);
    }
    var img = dlg.querySelector("img");
    img.src = src; img.alt = alt || "";
    dlg.querySelector(".qr-close").setAttribute("aria-label", closeLabel || "Close");
    if (dlg.showModal) dlg.showModal(); else window.open(src, "_blank");
  }
  document.querySelectorAll("[data-qr]").forEach(function (b) {
    b.addEventListener("click", function () {
      var im = b.querySelector("img") || (b.closest(".wechat") && b.closest(".wechat").querySelector("img.qr"));
      open(b.dataset.qr, b.dataset.close, im && im.alt);
    });
  });
})();

// Booking form: posts the request to the SMS sender (worker/), which texts it to the shop's phone.
(function () {
  var form = document.querySelector(".book-form"), done = document.querySelector(".book-done");
  if (!form || !done) return;
  var ui = JSON.parse(form.dataset.ui), el = form.elements;
  var btn = form.querySelector("button[type=submit]"), btnText = btn.textContent;
  btn.disabled = false;

  // /book/?for=<id> preselects a promotion or treatment
  var want = new URLSearchParams(location.search).get("for");
  if (want && Array.prototype.some.call(el.treatment.options, function (o) { return o.value === want; })) el.treatment.value = want;

  function checked(name) {
    return Array.prototype.map.call(form.querySelectorAll("input[name=" + name + "]:checked"), function (i) { return i.value; });
  }
  function val(name) { return el[name].value.trim(); }
  function validate() {
    var e = {}, phone = val("phone"), digits = phone.replace(/\D/g, "").length;
    if (!val("first")) e.first = ui.required;
    if (!val("last")) e.last = ui.required;
    if (!phone) e.phone = ui.required;
    else if (digits < 7 || digits > 15) e.phone = ui.badPhone;
    if (!val("treatment")) e.treatment = ui.required;
    if (!checked("days").length) e.days = ui.pick;
    if (!checked("times").length) e.times = ui.pick;
    ["first", "last", "phone", "treatment", "days", "times"].forEach(function (k) {
      var p = document.getElementById("err-" + k), f = document.getElementById("f-" + k);
      p.textContent = e[k] || ""; p.hidden = !e[k];
      if (f) f.setAttribute("aria-invalid", String(!!e[k]));
    });
    return e;
  }
  var tried = false;
  form.addEventListener("input", function () { if (tried) validate(); });

  function show(title, text) {
    done.textContent = "";
    var h = document.createElement("h2"), p = document.createElement("p");
    h.textContent = title; p.textContent = text.replace("{phone}", form.dataset.phoneDisplay);
    done.appendChild(h); done.appendChild(p);
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ block: "center" });
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (btn.disabled) return;
    tried = true;
    var bad = Object.keys(validate())[0];
    if (bad) { (document.getElementById("f-" + bad) || form.querySelector("input[name=" + bad + "]")).focus(); return; }
    var d = {
      first: val("first"), last: val("last"), phone: val("phone"),
      treatment: el.treatment.selectedOptions[0].dataset.label, days: checked("days"), times: checked("times"),
      message: val("message"), website: el.website.value
    };
    btn.disabled = true; btn.textContent = ui.sending; done.hidden = true;
    var send = form.dataset.endpoint ? fetch(form.dataset.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }) : Promise.reject(new Error("bookingEndpoint is not set"));
    send.then(function (r) { if (!r.ok) throw new Error(r.status); form.hidden = true; show(ui.sentTitle, ui.sentText); })
      .catch(function () { show(ui.failTitle, ui.failText); })
      .then(function () { btn.disabled = false; btn.textContent = btnText; });
  });
})();
