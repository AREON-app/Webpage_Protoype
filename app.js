/* AREON site behaviour: signup form, video, feature dial, audience dome, and scroll animations (GSAP, bundled in assets/vendor). */
(function () {
  // Languages (i18n.js): translate the page before anything is measured or animated
  if (window.AREON_I18N) AREON_I18N.apply();
  var t = window.AREON_I18N ? AREON_I18N.t : function (s) { return s; };
  // Every page opens at the top (unless a link points to a section like #signup)
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (x) {}
  var toTop = function () { if (!location.hash) window.scrollTo(0, 0); };
  toTop();
  window.addEventListener("load", function () { toTop(); setTimeout(toTop, 60); });
  window.addEventListener("pageshow", toTop);
  // Preview copies (a local file, localhost, or a Claude preview) cannot save sign-ups; the live website can.
  var PREVIEW = location.protocol === "file:" || /^(localhost|127\.|0\.0\.0\.0)|claude|anthropic/.test(location.hostname);
  var SURVEY_URL = "https://forms.cloud.microsoft/e/cVs30w2R4T";
  // Lucky's film, kept with the site. To use Vimeo or YouTube instead, clear VIDEO_FILE and paste the embed link in VIDEO_URL.
  var VIDEO_FILE = "assets/lucky-film.mp4";
  var VIDEO_URL = "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- signup ---------- */
  var form = $("#signup-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $("#form-error"), email = form.email.value.trim(), msg = "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = t("Please check your email address.");
      else if (!form.role.value) msg = t("Please choose what describes you best.");
      else if (!form.consent.checked) msg = t("Please tick the box so we can email you when the first demo is ready.");
      err.textContent = msg;
      if (msg) return;
      var body = new URLSearchParams(new FormData(form)).toString();
      var btn = form.querySelector('button[type="submit"]');
      var done = function (saved) {
        btn.disabled = false;
        // On the live website a failed submission is never shown as a success
        if (!saved && !PREVIEW) { err.textContent = t("Sorry, that didn't go through. Please try again, or write to hello@areon.app."); return; }
        form.hidden = true;
        $("#thanks-email").textContent = email;
        $("#preview-note").hidden = saved;
        $("#thanks").classList.add("on");
        $("#thanks h3").focus();
      };
      // send.php emails the sign-up to hello@areon.app (PHP hosting such as Infomaniak).
      // In a preview there is no PHP: the request fails and the thank-you says it was not saved.
      btn.disabled = true;
      try {
        fetch("send.php", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" }, body: body })
          .then(function (r) { return r.text().then(function (txt) { try { return JSON.parse(txt.slice(txt.indexOf("{"))); } catch (x) { return { ok: false, error: "HTTP " + r.status + ", not JSON: " + txt.slice(0, 200) }; } }); })
          .then(function (d) { if (!(d && d.ok)) console.warn("AREON sign-up failed:", d && d.error); done(!!(d && d.ok)); })
          .catch(function (e) { console.warn("AREON sign-up failed:", e); done(false); });
      } catch (x) { done(false); }
    });
  }
  var survey = $("#survey-link");
  if (survey) survey.href = SURVEY_URL;
  var copy = $("#copy-link");
  if (copy) copy.addEventListener("click", function () {
    var url = location.href.split("#")[0];
    try { navigator.clipboard.writeText(url).then(function () { copy.textContent = t("Link copied"); }, function () { copy.textContent = url; }); }
    catch (x) { copy.textContent = url; }
  });

  /* ---------- video ---------- */
  var play = $("#play");
  if (play) play.addEventListener("click", function () {
    if (VIDEO_FILE) {
      var v = document.createElement("video");
      v.src = VIDEO_FILE; v.controls = true; v.autoplay = true; v.playsInline = true;
      v.setAttribute("playsinline", ""); v.title = t("Meet Lucky");
      $("#video").appendChild(v);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      return;
    }
    if (!VIDEO_URL) { $("#video-soon").textContent = t("Lucky's film is coming very soon"); return; }
    var f = document.createElement("iframe");
    f.src = VIDEO_URL + (VIDEO_URL.indexOf("?") > -1 ? "&" : "?") + "autoplay=1";
    f.allow = "autoplay; fullscreen; picture-in-picture"; f.title = t("Meet Lucky");
    $("#video").appendChild(f);
  });

  /* ---------- feature dial (scroll-driven) ---------- */
  var dial = $("#dial"), dialIndex = -1;
  function setFeature(i) {
    if (i === dialIndex) return;
    dialIndex = i;
    $$(".dial-stage img").forEach(function (el, k) { el.classList.toggle("on", k === i); });
    $$(".dial-texts > div").forEach(function (el, k) { el.classList.toggle("on", k === i); });
    $$(".wheel-arm span").forEach(function (el, k) { el.classList.toggle("on", k === i); });
    $$(".dial-dots i").forEach(function (el, k) { el.classList.toggle("on", k === i); });
  }

  /* ---------- the care your horse deserves (scroll-driven) ---------- */
  var care = $("#care"), careST = null, roleIndex = -1;
  function setRole(i) {
    if (i === roleIndex) return;
    roleIndex = i;
    $$(".role-line button").forEach(function (el, k) { el.classList.toggle("on", k === i); if (k === i) el.setAttribute("aria-current", "true"); else el.removeAttribute("aria-current"); });
    $$(".role-quotes .vp").forEach(function (el, k) { el.classList.toggle("on", k === i); });
  }
  if (care) $$(".role-line button").forEach(function (b, k) {
    b.addEventListener("click", function () {
      if (careST) window.scrollTo({ top: careST.start + ((k + 0.5) / 3) * (careST.end - careST.start), behavior: "smooth" });
      else setRole(k);
    });
  });
  // The horseshoe sits just inside the cream dome and rolls along its lower edge.
  // Geometry comes from layout (offset*), so animations or the pin never skew it.
  function placeRoller(p) {
    var r = $("#roller"), dome = $(".h-care-dome"); if (!r || !dome || !care) return;
    var W = care.clientWidth, w = r.offsetWidth, h = r.offsetHeight || w * 1.16;
    var rx = dome.offsetWidth / 2, ry = dome.offsetHeight / 2, cx = dome.offsetLeft, cy = dome.offsetTop + ry;
    var clamp = function (v) { return Math.max(-1, Math.min(1, v)); };
    var t0 = Math.acos(clamp((W * 0.12 - cx) / rx)), t1 = Math.acos(clamp((W * 0.88 - cx) / rx));
    var t = t0 + (t1 - t0) * p;
    var x = cx + rx * Math.cos(t), y = cy + ry * Math.sin(t);
    var nx = Math.cos(t) / rx, ny = Math.sin(t) / ry, nl = Math.hypot(nx, ny) || 1;
    var off = h / 2 + 3;
    x -= nx / nl * off; y -= ny / nl * off;
    r.style.transform = "translate(" + (x - w / 2).toFixed(1) + "px," + (y - h / 2).toFixed(1) + "px) rotate(" + (p * 540).toFixed(1) + "deg)";
  }

  /* ---------- journey: outline Lucky walks along the timeline ---------- */
  var jHorse = $("#jhorse"), jTrack = $("#jtrack"), jWalker = null;
  if (jHorse && window.AreonWalker) {
    jWalker = window.AreonWalker.create(jHorse);
    var reduceJ = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceJ && !window.gsap) {
      // phones: Lucky walks on the spot next to "We are here"
      var visible = true, t0 = null;
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(jHorse);
      var loop = function (ts) { if (t0 === null) t0 = ts; if (visible) jWalker.set(((ts - t0) / 1100) % 1); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }

  /* ---------- fixed button ---------- */
  // The fixed button hides where it would cover something: hero, intro title, signup, footer
  var cta = $(".fixed-cta");
  var avoid = $$(".h-hero, .page-top, .journey, #intro, #dial, #how, #care, #signup, .foot");
  if (cta && avoid.length && "IntersectionObserver" in window) {
    var seen = new Map();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
      var any = false; seen.forEach(function (v) { if (v) any = true; });
      cta.classList.toggle("show", !any);
    }, { threshold: 0.12 });
    avoid.forEach(function (el) { io.observe(el); });
  }

  /* ---------- scroll animations ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = !reduce && window.gsap && window.ScrollTrigger;
  if (dial) setFeature(0);
  if (care) { setRole(0); placeRoller(0); window.addEventListener("resize", function () { if (!careST) placeRoller(0); }); }
  if (!motion) { document.documentElement.classList.add("no-motion"); return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });   // phone toolbars showing/hiding don't re-measure everything
  ScrollTrigger.clearScrollMemory("manual");
  var vh = function () { return window.innerHeight; };
  // Re-measure once the fonts and pictures have settled
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });

  // Hero entrance
  if ($(".h-hero")) {
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(".h-hero h1 > span", { x: -90, opacity: 0, duration: 0.85, stagger: 0.09 })
      .from(".h-hero-sun", { scale: 0.7, opacity: 0, duration: 1 }, "<")
      .from(".h-hero-lucky", { y: 140, opacity: 0, duration: 1.05, ease: "back.out(1.3)" }, "<0.1")
      .from(".h-hero-tag, .h-hero-cta, .h-hero .shoe", { opacity: 0, y: 16, duration: 0.6, stagger: 0.06 }, "-=0.55");
  }
  gsap.from(".page-top h1, .page-top .lede, .page-top .window, .j-head", { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" });

  // The problem statement rises with the bales
  if ($(".h-intro")) gsap.from(".h-intro .intro-text", { y: 60, ease: "none", scrollTrigger: { trigger: "#intro", start: "top bottom", end: "top 30%", scrub: true } });
  else gsap.from(".intro-text, .about-dot", { y: 80, ease: "none", scrollTrigger: { trigger: "#intro", start: "top bottom", end: "top 25%", scrub: true } });

  // Every hay bale rolls a little while it passes the screen
  $$(".bale").forEach(function (b, i) {
    gsap.fromTo(b, { rotate: 0 }, { rotate: (i % 2 ? -1 : 1) * 140, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // The hero horseshoe falls behind Lucky, comes out below him and lands above "What Areon does"
  var faller = $(".faller"), s3 = $(".h-hero .s3"), drop = $(".h-dial .drop"), mainEl = $("main"), luckyImg = $(".h-hero-lucky"), heroEl = $(".h-hero");
  if (faller && s3 && drop && luckyImg) {
    var target = function () { return drop.offsetParent ? drop : $(".h-dial-title"); };   // the drop is hidden on phones
    var at = function (el, top) {
      var r = el.getBoundingClientRect(), m = mainEl.getBoundingClientRect();
      return { x: r.left - m.left + r.width / 2, y: (top ? r.top - 34 : r.top + r.height / 2) - m.top };
    };
    var land = function (done) { faller.style.visibility = done ? "hidden" : "visible"; drop.style.visibility = done ? "visible" : "hidden"; };
    faller.classList.add("on"); s3.style.visibility = "hidden"; land(false);
    gsap.set(faller, { xPercent: -50, yPercent: -50 });
    var depth = function () {
      var f = faller.getBoundingClientRect(), l = luckyImg.getBoundingClientRect(), hb = heroEl.getBoundingClientRect().bottom;
      var inX = f.right > l.left + l.width * 0.12 && f.left < l.right - l.width * 0.12;
      var behind = inX && f.bottom > l.top + l.height * 0.05 && f.top < hb - window.innerWidth * 0.06;
      faller.style.zIndex = behind ? 1 : 6;
    };
    var fst = { trigger: "#intro", start: "top 92%", end: function () { return "bottom 60%"; }, scrub: 0.4, invalidateOnRefresh: true,
      onLeave: function () { land(true); }, onEnterBack: function () { land(false); } };
    gsap.fromTo(faller, { x: function () { return at(s3).x; } }, { x: function () { var t = target(); return at(t, t !== drop).x; }, ease: "sine.inOut", scrollTrigger: fst, onUpdate: depth });
    gsap.fromTo(faller, { y: function () { return at(s3).y; }, rotate: 8 }, { y: function () { var t = target(); return at(t, t !== drop).y; }, rotate: 374, ease: "power1.in", scrollTrigger: Object.assign({}, fst, { onLeave: null, onEnterBack: null }) });
    depth();
  }

  // Titles rise out of their line
  $$(".rise").forEach(function (el) {
    gsap.from(el, { yPercent: 110, ease: "none", scrollTrigger: { trigger: el.parentNode, start: "top 100%", end: "top 72%", scrub: true } });
  });

  // What Areon does: pinned for a short stretch; the wheel turns and every part changes together
  if (dial) {
    var wheel = $(".wheel");
    // pin it centred on screen, never under the menu bar
    var dialTop = function () { var hb = ($(".site-header") || dial).getBoundingClientRect().bottom + 10; return Math.round(Math.max(hb, (vh() - dial.offsetHeight) / 2)); };
    gsap.from(".dial-stage", { scale: 0.7, ease: "none", scrollTrigger: { trigger: dial, start: "top bottom", end: function () { return "top " + dialTop() + "px"; }, scrub: true } });
    var dialUpdate = function (s) {
      wheel.style.setProperty("--arm", (14 - 28 * s.progress).toFixed(2) + "deg");
      setFeature(Math.min(3, Math.floor(s.progress * 4)));
    };
    ScrollTrigger.create({
      trigger: dial, start: function () { return "top " + dialTop() + "px"; }, end: function () { return "+=" + Math.round(vh() * 1.3); },
      pin: true, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: dialUpdate, onRefresh: dialUpdate
    });
  }

  // Video frame grows in
  if ($(".h-film")) gsap.from(".video", { scale: 0.88, rotate: -2, ease: "none", scrollTrigger: { trigger: ".h-film", start: "top bottom", end: "top 25%", scrub: true } });

  // How it works: once the section is on screen, the four cards are dealt in one after another and settle in their row
  var how = $("#how");
  if (how) {
    // The cards are hidden first; a scroll-linked timeline deals them in once the section is on screen
    var cards = $$("#how .card");
    gsap.set(cards, { y: function () { return Math.min(vh() * 0.55, 420); }, rotate: function (i) { return i % 2 ? 12 : -10; }, opacity: 0 });
    var deal = gsap.timeline({ scrollTrigger: { trigger: "#how .deck", start: "top 82%", end: "top 32%", scrub: 0.5 } });
    cards.forEach(function (c, i) { deal.to(c, { y: 0, rotate: 0, opacity: 1, ease: "power2.out", duration: 1 }, i * 0.22); });
  }

  // The care your horse deserves: pinned; the horseshoe rolls along the dome and the audience changes with it
  if (care) {
    var careUpdate = function (s) { placeRoller(s.progress); setRole(Math.min(2, Math.floor(s.progress * 3))); };
    careST = ScrollTrigger.create({
      trigger: care, start: "top top", end: function () { return "+=" + Math.round(vh() * 1.05); },
      pin: true, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: careUpdate, onRefresh: careUpdate
    });
  }

  // Questions: horseshoes drift at different speeds
  $$(".faq-sec .shoe").forEach(function (s) {
    var k = parseFloat(s.getAttribute("data-speed")) || 1;
    gsap.fromTo(s, { y: 120 * k }, { y: -120 * k, rotate: 90 * k, ease: "none", scrollTrigger: { trigger: s.closest("section"), start: "top bottom", end: "bottom top", scrub: true } });
  });
  // Opening a question changes the page height: re-measure what comes after
  $$(".faq details, .more").forEach(function (d) { d.addEventListener("toggle", function () { ScrollTrigger.refresh(); }); });

  // Signup cards rise
  if ($(".su-card")) gsap.from(".su-card", { y: 80, rotate: function (i) { return i ? 3 : -2; }, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".signup", start: "top bottom", end: "top 35%", scrub: true } });

  // Footer: Lucky's nap fades in
  gsap.from(".foot-inner .nap img", { y: 30, opacity: 0, ease: "none", scrollTrigger: { trigger: ".foot", start: "top 90%", end: "bottom bottom", scrub: true } });

  // Inner pages
  // About us: the dome opens as you arrive
  var bel = $(".believe");
  if (bel) gsap.from(".believe .dome", { scaleX: 0.7, ease: "none", scrollTrigger: { trigger: bel, start: "top bottom", end: "top 30%", scrub: true } });
  // Journey (desktop): pinned, the timeline slides by while Lucky walks to "We are here"
  if (jWalker && jTrack) {
    ScrollTrigger.matchMedia({
      "all": function () {
        var ph = $$(".j-phase");
        var gap = function () { return ph[1].offsetLeft - ph[0].offsetLeft; };
        var dist = function () { return gap() * 3; };
        var later = $$(".j-phase.next, .j-phase.later");
        var here = $(".j-phase .here");
        var stage = $(".j-stage"), lastPh = ph[ph.length - 1];
        // extra: how far the line must slide after Lucky stops, so the last phase is on screen
        var extra = function () { return Math.max(0, lastPh.offsetLeft + lastPh.offsetWidth - dist() - stage.clientWidth + 24); };
        var apply = function (p) {
          var ex = extra(), split = ex > 0 ? 0.72 : 1;
          var p1 = Math.min(1, p / split), p2 = ex > 0 ? Math.max(0, (p - split) / (1 - split)) : 0;
          jTrack.style.transform = "translateX(" + (-dist() * p1 - ex * p2).toFixed(1) + "px)";
          jHorse.style.transform = "translateX(" + (-ex * p2).toFixed(1) + "px)";
          jWalker.set((p1 * dist() / (jHorse.offsetWidth * 0.3)) % 1);
          here.style.opacity = p1 > 0.96 ? 1 : 0;
          later.forEach(function (el) { el.style.opacity = 0.25 + 0.4 * Math.min(1, p1 + p2); });
        };
        apply(0);
        var st = ScrollTrigger.create({ trigger: "#journey", start: "top top", end: function () { return "+=" + (dist() + extra()) * 1.4; }, pin: true, scrub: 0.4, onUpdate: function (s) { apply(s.progress); } });
        return function () { st.kill(); jTrack.style.transform = ""; jHorse.style.transform = ""; here.style.opacity = ""; later.forEach(function (el) { el.style.opacity = ""; }); };
      }
    });
  }
})();
