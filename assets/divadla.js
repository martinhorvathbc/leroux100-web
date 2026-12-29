/* Pre divadlá: tichá slučka v úvode, film z premiéry na kliknutie, záujem o licenciu (pripraví e-mail, nič neposiela na server). */
(function () {
  var d = document, w = window, conn = navigator.connection || {};
  var small = w.innerWidth <= 760 || conn.saveData === true;
  var all = function (s) { return [].slice.call(d.querySelectorAll(s)); };

  var l = d.querySelector(".dv-hero>video");
  var calm = w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (l && !calm && conn.saveData !== true) {
    var vis = true, armed = false;
    var play = function () { var p = l.play(); if (p && p.catch) p.catch(function () {}); };
    var start = function () {
      armed = true; l.src = l.getAttribute(small ? "data-sd" : "data-hd");
      l.addEventListener("playing", function () { l.classList.add("is-on"); }, { once: true });
      if (vis) play();
    };
    if ("IntersectionObserver" in w) new IntersectionObserver(function (e) {
      vis = e[0].isIntersecting; if (armed) { if (vis) play(); else l.pause(); }
    }, { threshold: .05 }).observe(l.parentNode);
    if (d.readyState === "complete") start(); else w.addEventListener("load", start);
  }

  var s = d.querySelector(".dv-stage");
  if (s) {
    var v = s.querySelector("video"), b = s.querySelector(".dv-play");
    var go = function () {
      if (!v.getAttribute("src")) v.src = v.getAttribute(small ? "data-sd" : "data-hd");
      v.controls = true; s.classList.add("is-on"); b.tabIndex = -1;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    };
    b.addEventListener("click", go);
    all("a[data-film]").forEach(function (a) { a.addEventListener("click", go); });
    v.addEventListener("ended", function () { s.classList.remove("is-on"); v.controls = false; b.tabIndex = 0; v.load(); });
    /* naraz znie len jedna vec */
    all("video,audio").forEach(function (o) {
      if (o === l) return;
      o.addEventListener("play", function () { all("video,audio").forEach(function (x) { if (x !== o && x !== l) x.pause(); }); });
    });
  }

  var f = d.querySelector(".dv-form");
  if (f) {
    var text = function () {
      return [].slice.call(f.elements).filter(function (e) { return e.name && e.value.trim(); }).map(function (e) {
        return e.getAttribute("data-n") + ": " + (e.options ? e.options[e.selectedIndex].text : e.value.trim());
      }).join("\r\n");
    };
    var stav = f.querySelector(".dv-stav"), adr = f.querySelector(".dv-adr"), kraj = f.elements.kraj;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var na = kraj.value, kop = f.getAttribute("data-kopia");
      adr.textContent = na; adr.href = "mailto:" + na;
      var url = "mailto:" + na + "?" + (na !== kop ? "cc=" + kop + "&" : "") + "subject=" +
        encodeURIComponent(f.getAttribute("data-predmet") + " – " + f.elements.divadlo.value.trim()) + "&body=" + encodeURIComponent(f.getAttribute("data-uvod") + "\r\n\r\n" + text() + "\r\n");
      stav.hidden = false; f.setAttribute("data-odkaz", url);
      w.location.href = url;
    });
    f.querySelector(".dv-kop").addEventListener("click", function () {
      var k = this, t = f.getAttribute("data-uvod") + "\n\n" + text().replace(/\r/g, "");
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { k.textContent = k.getAttribute("data-ok"); }, function () {});
    });
  }

  var c = d.querySelector(".dv-lepka"), h = d.querySelector(".dv-hero"), z = d.getElementById("demander");
  if (c && h && z && "IntersectionObserver" in w) {
    var vh = true, vz = false;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.target === h) vh = e.isIntersecting; else vz = e.isIntersecting || e.boundingClientRect.top < 0; });
      c.classList.toggle("is-on", !vh && !vz);
    }, { threshold: 0 });
    io.observe(h); io.observe(z);
  }
})();
