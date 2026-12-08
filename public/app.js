/* Tidsstegen – spel. Förr, nu och sedan. Historia åk 1–3. */
(function () {
  "use strict";
  var D = window.TIDS;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, placerade: 0, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), kortrad = $("kortrad"), tidslinje = $("tidslinje");
  var forklaring = $("forklaring"), ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(n, v) { if (window.skolappar && window.skolappar.event) window.skolappar.event(n, v); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- ritverktyg ---------- */
  var P = "#f7f2e6", K = "#2f2a24", TRA = "#c49a62", TRA2 = "#a97b45",
      BL = "#4a7fa5", ROD = "#b5533f", GRON = "#6f9a5f", GUL = "#e8b53a",
      MET = "#9aa3a8", MET2 = "#c3cbd0", HUD = "#e8b48c", VIT = "#fffdf7";
  function R(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function C(cx, cy, r, f) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"/>'; }
  function L(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function T(x, y, s, size, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 14) + '" font-weight="700" fill="' + (c || K) + '">' + s + '</text>'; }
  function golv(f) { return R(0, 118, 200, 42, f || "#e6dcc4"); }

  var SCEN = {
    balja: function () {
      return golv() + R(40, 74, 120, 48, MET, 6) + R(46, 74, 108, 10, MET2, 4) +
        R(70, 40, 60, 36, VIT, 4) + L(70, 58, 130, 58, "#dfe7ee", 2) + L(96, 76, 104, 118, "#dfe7ee", 2) +
        '<path d="M56 84 q10 12 0 24" stroke="' + BL + '" stroke-width="3" fill="none"/>';
    },
    tvattmaskin: function () {
      return golv() + R(52, 34, 96, 92, VIT, 6) + R(58, 40, 84, 20, "#e6eef2", 4) +
        C(100, 92, 30, "#cfdde5") + C(100, 92, 22, "#8fb6ca") + C(100, 92, 10, "#e6f2f7") +
        C(64, 48, 4, GRON) + R(74, 44, 26, 8, "#dbe6ec", 3);
    },
    hink: function () {
      return golv() + R(66, 62, 68, 54, MET2, 5) + R(66, 62, 68, 10, MET, 4) +
        '<path d="M70 62 q30 -30 60 0" stroke="' + MET + '" stroke-width="4" fill="none"/>' +
        R(60, 108, 80, 8, "#c9b79a", 3) + R(86, 40, 28, 22, "#a9c6d8", 3) + L(100, 40, 100, 30, "#a9c6d8", 3);
    },
    kran: function () {
      return golv() + R(40, 34, 16, 84, "#dbe6ec", 4) + R(56, 34, 70, 14, MET, 4) +
        R(112, 48, 12, 22, MET, 3) + L(118, 70, 118, 88, BL, 5) + C(118, 94, 5, "#7fb2cf") +
        R(140, 60, 30, 58, "#e8eef2", 4) + L(140, 74, 170, 74, "#cfdde5", 2);
    },
    ljus: function () {
      return golv() + R(88, 66, 24, 52, VIT, 3) + R(84, 112, 32, 8, MET2, 3) +
        '<path d="M100 66 q-14 -16 0 -34 q14 18 0 34z" fill="' + GUL + '"/>' + C(100, 44, 5, "#f6d67a") +
        L(100, 30, 100, 20, "#f0c14b", 2);
    },
    glodlampa: function () {
      return golv() + C(100, 74, 32, "#f7e9b8") + C(100, 74, 24, "#fdf6dc") +
        L(90, 62, 96, 76, "#e8c25a", 3) + L(110, 62, 104, 76, "#e8c25a", 3) + L(100, 58, 100, 80, "#e8c25a", 3) +
        R(88, 104, 24, 16, MET2, 3) + R(90, 118, 20, 6, MET, 2) +
        L(100, 42, 100, 26, MET, 3) + L(56, 74, 42, 74, "#e8c25a", 3) + L(144, 74, 158, 74, "#e8c25a", 3);
    },
    ledlampa: function () {
      return golv() + '<path d="M78 86 q22 -46 44 0 z" fill="' + VIT + '"/>' +
        C(92, 78, 4, "#fdf3c4") + C(100, 74, 4, "#fdf3c4") + C(108, 78, 4, "#fdf3c4") +
        R(94, 86, 12, 14, MET2, 3) + R(86, 100, 28, 6, MET, 2) +
        L(100, 106, 100, 120, MET, 3) + R(74, 120, 52, 6, MET2, 3) +
        T(100, 30, "LED", 16, GRON);
    },
    griffeltavla: function () {
      return golv() + R(38, 30, 124, 88, "#5d5a52", 4) + R(46, 38, 108, 72, "#3d4a42", 3) +
        L(60, 60, 120, 60, "#e8e4d4", 3) + L(60, 76, 106, 76, "#e8e4d4", 3) + L(60, 92, 114, 92, "#e8e4d4", 3) +
        R(150, 84, 8, 34, VIT, 3) + R(30, 118, 140, 8, TRA2, 3);
    },
    surfplatta: function () {
      return golv() + R(48, 26, 104, 96, "#3a3f44", 8) + R(56, 34, 88, 80, "#dfeef6", 4) +
        R(64, 44, 40, 8, BL, 3) + R(64, 58, 72, 6, "#b9d3e2", 3) + R(64, 70, 60, 6, "#b9d3e2", 3) +
        C(100, 100, 8, GRON) + C(100, 116, 3, "#8a949a");
    },
    eld: function () {
      return golv("#d8cbb0") + R(52, 112, 96, 10, "#8d6136", 4) + R(64, 120, 72, 8, "#7a5230", 4) +
        '<path d="M100 116 q-30 -26 -6 -52 q2 20 16 22 q14 -18 6 -36 q28 30 14 52 q-8 14 -30 14z" fill="' + ROD + '"/>' +
        '<path d="M100 108 q-14 -14 -2 -28 q2 12 10 14 q8 -10 4 -20 q14 18 6 30 q-6 8 -18 4z" fill="' + GUL + '"/>';
    },
    vedspis: function () {
      return golv() + R(46, 40, 108, 80, "#4a4640", 4) + R(52, 46, 96, 8, "#6a665e", 2) +
        C(74, 60, 12, "#2a2724") + C(126, 60, 12, "#2a2724") + R(74, 84, 52, 30, "#2a2724", 3) +
        '<path d="M92 112 q8 -14 16 0 q-8 8 -16 0z" fill="' + GUL + '"/>' + R(30, 60, 16, 60, "#6a665e", 2);
    },
    mikro: function () {
      return golv() + R(44, 44, 112, 72, "#d9dde0", 5) + R(52, 52, 70, 56, "#3a3f44", 3) +
        R(56, 56, 62, 48, "#8a6a4a", 2) + C(88, 80, 16, "#c9a97a") +
        R(130, 54, 20, 10, "#9aa3a8", 2) + C(140, 74, 5, GRON) + R(130, 86, 20, 8, MET2, 2);
    },
    brev: function () {
      return golv() + R(44, 46, 112, 74, VIT, 3) + '<path d="M44 46 l56 42 l56 -42" fill="none" stroke="#c9b79a" stroke-width="3"/>' +
        R(128, 34, 24, 26, "#dfe7ee", 2) + L(140, 34, 140, 26, MET, 2) + L(132, 40, 148, 40, "#b9c8d2", 2);
    },
    telefon: function () {
      return golv() + R(52, 46, 76, 44, "#6a665e", 8) + R(58, 52, 64, 32, "#e8e4d4", 4) +
        R(52, 30, 30, 20, "#4a4640", 8) + R(98, 30, 30, 20, "#4a4640", 8) +
        '<path d="M124 50 q34 10 24 40 q-6 20 -30 22" stroke="' + K + '" stroke-width="4" fill="none"/>' +
        '<path d="M30 56 q-8 34 20 46" stroke="' + K + '" stroke-width="4" fill="none"/>' + C(100, 68, 4, "#c9c4b8");
    },
    mobil: function () {
      return golv() + R(76, 22, 48, 96, "#3a3f44", 8) + R(81, 30, 38, 76, "#dfeef6", 3) +
        R(88, 40, 24, 6, BL, 3) + R(88, 52, 18, 5, "#b9d3e2", 2) + C(100, 106, 4, "#8a949a") +
        L(100, 12, 100, 4, MET, 2);
    },
    filmkamera: function () {
      return golv() + R(48, 56, 76, 50, "#4a4640", 5) + C(86, 81, 18, "#2a2724") + C(86, 81, 9, "#7fb2cf") +
        R(124, 66, 26, 30, "#4a4640", 3) + C(150, 81, 12, "#2a2724") +
        R(64, 44, 24, 12, MET, 3) + R(58, 106, 56, 6, TRA2, 2);
    },
    digikamera: function () {
      return golv() + R(50, 54, 100, 58, "#5a5f64", 6) + C(100, 83, 20, "#2a2724") + C(100, 83, 12, "#8fb6ca") +
        R(60, 46, 20, 10, MET2, 3) + R(120, 60, 22, 14, "#dfeef6", 2) + C(136, 42, 4, ROD);
    },
    mobilkamera: function () {
      return golv() + R(72, 22, 56, 96, "#3a3f44", 8) + R(78, 30, 44, 80, "#dfeef6", 3) +
        R(84, 38, 32, 34, "#8fb6ca", 2) + C(100, 55, 11, "#5d94b3") + C(100, 55, 5, "#dff0f7") +
        R(84, 80, 32, 5, "#b9d3e2", 2) + C(100, 100, 4, "#8a949a");
    },
    vagn: function () {
      return golv() + C(140, 96, 22, TRA2) + C(140, 96, 8, TRA) +
        R(56, 66, 60, 26, "#8d6136", 3) + L(56, 66, 44, 44, "#8d6136", 4) + L(116, 78, 140, 78, "#8d6136", 4) +
        '<path d="M60 56 q-6 -22 12 -30 q6 10 18 8 q10 -4 12 8 q2 12 -12 14 z" fill="' + HUD + '"/>' +
        L(58, 60, 58, 74, "#8d6136", 4) + L(70, 58, 70, 72, "#8d6136", 4);
    },
    buss: function () {
      return golv() + R(34, 44, 132, 56, BL, 8) + R(42, 52, 34, 24, "#dff0f7", 3) +
        R(82, 52, 34, 24, "#dff0f7", 3) + R(122, 52, 34, 24, "#dff0f7", 3) +
        C(60, 104, 12, "#3a3f44") + C(140, 104, 12, "#3a3f44") + R(34, 92, 132, 8, "#3d6b8c", 2);
    },
    sjalvbus: function () {
      return golv() + R(34, 44, 132, 56, GRON, 8) + R(42, 52, 34, 24, "#dff0f7", 3) +
        R(82, 52, 34, 24, "#dff0f7", 3) + R(122, 52, 34, 24, "#dff0f7", 3) +
        C(60, 104, 12, "#3a3f44") + C(140, 104, 12, "#3a3f44") +
        C(100, 30, 12, "#dff0f7") + C(96, 28, 2, K) + C(104, 28, 2, K) + '<path d="M95 35 q5 4 10 0" stroke="' + K + '" stroke-width="2" fill="none"/>';
    },
    smarttvatt: function () {
      return golv() + R(52, 34, 96, 92, VIT, 6) + R(58, 40, 60, 18, "#e6eef2", 4) +
        C(100, 94, 26, "#cfdde5") + C(100, 94, 18, "#8fb6ca") +
        R(124, 42, 18, 14, "#3a3f44", 2) + C(133, 49, 3, GUL) +
        '<path d="M60 74 q14 -10 26 0" stroke="' + GRON + '" stroke-width="3" fill="none"/>';
    },
    smartkran: function () {
      return golv() + R(40, 34, 16, 84, "#dbe6ec", 4) + R(56, 34, 70, 14, MET, 4) +
        R(112, 48, 12, 22, MET, 3) + L(118, 70, 118, 86, BL, 5) +
        '<path d="M140 40 h44 v30 h-44 z" fill="' + VIT + '" stroke="' + MET + '" stroke-width="2"/>' +
        C(152, 56, 3, ROD) + R(160, 52, 18, 4, MET2, 2) + R(160, 60, 12, 4, MET2, 2);
    },
    affar: function () {
      return golv() + R(30, 50, 140, 68, "#e6dcc4", 3) + R(30, 38, 140, 16, ROD, 3) +
        R(44, 76, 36, 42, "#dbe6ec", 2) + R(90, 76, 36, 42, "#dbe6ec", 2) + R(136, 76, 26, 42, "#dbe6ec", 2) +
        R(74, 20, 52, 18, VIT, 3) + T(100, 34, "ÖPPET", 11, ROD);
    },
    natbutik: function () {
      return golv() + R(46, 28, 108, 78, "#3a3f44", 6) + R(54, 36, 92, 62, "#dfeef6", 3) +
        R(62, 46, 34, 24, "#c9b79a", 2) + R(102, 46, 34, 8, BL, 2) + R(102, 60, 24, 6, "#b9d3e2", 2) +
        C(120, 84, 10, GRON) + R(60, 112, 80, 8, "#8d6136", 3);
    },
    dronare: function () {
      return golv("#dbe6ec") + R(80, 58, 40, 20, "#4a4640", 4) + L(80, 62, 56, 44, MET, 3) + L(120, 62, 144, 44, MET, 3) +
        L(80, 74, 56, 92, MET, 3) + L(120, 74, 144, 92, MET, 3) +
        '<ellipse cx="56" cy="42" rx="22" ry="5" fill="' + MET2 + '"/><ellipse cx="144" cy="42" rx="22" ry="5" fill="' + MET2 + '"/>' +
        '<ellipse cx="56" cy="94" rx="22" ry="5" fill="' + MET2 + '"/><ellipse cx="144" cy="94" rx="22" ry="5" fill="' + MET2 + '"/>' +
        R(88, 82, 24, 18, "#c9b79a", 2) + L(100, 78, 100, 70, MET, 2);
    }
  };

  function bild(rit) {
    var f = SCEN[rit];
    return '<svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      (f ? f() : "") + '</svg>';
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function tidslinjeRit(u) {
    var s = "", i, n = u.kort.length;
    s += '<div class="tl-linje"></div>';
    for (i = 0; i < n; i++) {
      s += '<div class="tl-steg" data-steg="' + i + '"><span class="tl-nr">' + (i + 1) + '</span>' +
        '<span class="tl-ikon"></span></div>';
    }
    s += '<span class="tl-mark">' + (n > 1 ? "äldst → senast" : "äldst") + '</span>';
    tidslinje.innerHTML = s;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.placerade = 0;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nasta").hidden = true;
    tidslinjeRit(u);
    kortrad.innerHTML = "";
    kortrad.dataset.antal = u.kort.length;
    blanda(u.kort.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i;
      b.innerHTML = bild(u.kort[i].rit) + '<span class="kort-namn">' + u.kort[i].namn + '</span>';
      b.setAttribute("aria-label", u.kort[i].namn);
      b.addEventListener("click", function () { tryck(i, b); });
      kortrad.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function tryck(i, b) {
    var u = nu();
    if (S.placerade >= u.kort.length) return;
    if (b.classList.contains("placerad")) return;
    if (i === S.placerade) {
      b.classList.add("placerad");
      b.classList.remove("fel", "puls");
      var m = document.createElement("span");
      m.className = "kort-nr"; m.textContent = S.placerade + 1;
      b.appendChild(m);
      var steg = tidslinje.querySelector('[data-steg="' + S.placerade + '"]');
      if (steg) { steg.classList.add("fylld"); steg.querySelector(".tl-ikon").innerHTML = bild(u.kort[i].rit); }
      S.placerade++;
      if (S.placerade >= u.kort.length) klart(u);
    } else {
      S.fel++;
      b.classList.add("fel");
      setTimeout(function () { b.classList.remove("fel"); }, 600);
      if (S.fel === 1) {
        forklaring.textContent = D.FEL1; forklaring.hidden = false;
        prata(D.FEL1);
      } else {
        var ratt = kortrad.querySelector('[data-i="' + S.placerade + '"]');
        if (ratt) ratt.classList.add("puls");
        forklaring.textContent = D.FEL2; forklaring.hidden = false;
        prata(D.FEL2);
        skicka("hint");
      }
    }
  }

  function klart(u) {
    if (S.fel === 0) S.stjarnor++;
    hudstjarnor.textContent = S.stjarnor + " ★";
    forklaring.textContent = D.RATT + " " + u.forklaring;
    forklaring.hidden = false;
    prata(D.RATT + " " + u.forklaring);
    var b = $("nasta");
    b.hidden = false;
    b.textContent = (S.idx === items().length - 1) ? "Klar" : "Nästa";
  }

  function nasta() {
    $("nasta").hidden = true;
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? D.NIVA_KLAR : D.ALLA_KLARA;
    $("niva-stjarnor").textContent = items().length + " uppgifter gjorda · " + S.stjarnor + " stjärnor";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    skicka("level", S.niva);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) {
        S.niva++; S.idx = 0; $("spela").hidden = false; visa();
        skicka("level", S.niva);
        prata(D.NIVAER[S.niva - 1].intro);
      } else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / D.UPPGIFTER.length * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, placerade: 0, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("nasta").addEventListener("click", nasta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
    else { var u = nu(); if (u) prata(u.fraga); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, tryck: tryck, nasta: nasta, items: items, nu: nu, SCEN: SCEN };
})();
