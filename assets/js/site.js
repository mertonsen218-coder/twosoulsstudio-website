// Two Souls Studio: Menü am Handy, Parallax im Kopfbild, Bilder groß ansehen, Besucherzähler.
(function () {
  "use strict";

  // Menü am Handy
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Parallax: die drei Ebenen des Hauptmenü-Bildes bewegen sich unterschiedlich schnell
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var layers = document.querySelectorAll(".hero .layer");
  if (layers.length && !reduce) {
    var mx = 0, my = 0, ticking = false;
    var depth = { back: 0.15, mid: 0.35, front: 0.6 };
    var update = function () {
      ticking = false;
      var y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      layers.forEach(function (l) {
        var d = depth[l.dataset.depth] || 0;
        l.style.transform = "translate3d(" + (mx * d * -18) + "px," + (y * d * 0.5 + my * d * -12) + "px,0)";
      });
    };
    var request = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      request();
    }, { passive: true });
  }

  // Bilder groß ansehen
  var box = document.getElementById("lightbox");
  if (box && typeof box.showModal === "function") {
    var img = box.querySelector("img");
    var cap = box.querySelector("p");
    var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
    var idx = 0;
    var show = function (i) {
      idx = (i + shots.length) % shots.length;
      var s = shots[idx];
      img.src = s.dataset.full;
      img.alt = s.querySelector("img").alt;
      cap.textContent = s.querySelector("img").alt + " (" + (idx + 1) + "/" + shots.length + ")";
    };
    shots.forEach(function (s, i) {
      s.addEventListener("click", function () { show(i); box.showModal(); });
    });
    box.querySelector("[data-prev]").addEventListener("click", function () { show(idx - 1); });
    box.querySelector("[data-next]").addEventListener("click", function () { show(idx + 1); });
    box.querySelector("[data-close]").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  // Besucherzähler (GoatCounter, ohne Cookies und ohne fremdes Skript).
  // Sendet dieselben Angaben wie das offizielle count.js: Pfad, Titel, externe Herkunft,
  // Bildschirmbreite und Bot-Kennung. Keine IDs, nichts wird auf dem Gerät gespeichert.
  var GC = "https://twosoulsstudio.goatcounter.com";
  var host = location.hostname;
  var count = function () {
    var ref = document.referrer;
    if (ref && ref.indexOf(location.origin) === 0) ref = "";
    var bot = (window.callPhantom || window._phantom || window.phantom) ? 150 : window.__nightmare ? 151 : navigator.webdriver ? 153 : 0;
    var url = GC + "/count?p=" + encodeURIComponent(location.pathname) +
      "&t=" + encodeURIComponent(document.title) +
      (ref ? "&r=" + encodeURIComponent(ref) : "") +
      "&s=" + encodeURIComponent(window.screen.width) +
      "&b=" + bot +
      (location.search ? "&q=" + encodeURIComponent(location.search) : "") +
      "&rnd=" + Math.random().toString(36).slice(2, 7);
    if (!navigator.sendBeacon || !navigator.sendBeacon(url)) {
      var img = document.createElement("img");
      img.src = url; img.alt = ""; img.width = 1; img.height = 1;
      img.setAttribute("aria-hidden", "true");
      img.style.position = "absolute"; img.style.bottom = "0";
      img.addEventListener("load", function () { img.remove(); });
      document.body.appendChild(img);
    }
  };
  if (host === "twosoulsstudio.de" || host === "www.twosoulsstudio.de") {
    if (document.visibilityState === "visible" || !("visibilityState" in document)) count();
    else {
      var onVis = function () {
        if (document.visibilityState !== "visible") return;
        document.removeEventListener("visibilitychange", onVis);
        count();
      };
      document.addEventListener("visibilitychange", onVis);
    }
  }

  // Sichtbare Anzeige „Besuche bisher“ im Fußbereich (steht sofort da, Zahl kommt von GoatCounter)
  var foot = document.querySelector(".site-foot .wrap");
  if (foot) {
    var de = document.documentElement.lang !== "en";
    var el = document.createElement("p");
    el.className = "visits";
    var label = de ? "Besuche bisher: " : "Visits so far: ";
    el.textContent = label + "…";
    foot.appendChild(el);
    if (window.fetch) {
      // GoatCounter hält die Zahl je Abfrage 4 Stunden im Zwischenspeicher. Ein Startdatum lange vor
      // dem Start der Seite ergibt dieselbe Gesamtzahl; es wechselt stündlich, damit die Zahl höchstens
      // eine Stunde alt ist (eine neue Abfrage pro Stunde, nicht pro Besuch).
      var hour = Math.floor(Date.now() / 3600000);
      var start = new Date(Date.UTC(2000, 0, 1) + (hour % 8000) * 86400000).toISOString().slice(0, 10);
      fetch(GC + "/counter/TOTAL.json?start=" + start, { cache: "no-store" }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function (d) {
        var n = parseInt(String(d && d.count || "0").replace(/\D/g, ""), 10) || 0;
        el.textContent = label + n.toLocaleString(de ? "de-DE" : "en-US");
      }).catch(function () { el.remove(); });
    }
  }
})();
