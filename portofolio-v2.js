/* ---- form ---- */
document.getElementById("f").onsubmit = function (e) {
  e.preventDefault();
  location.href =
    "mailto:pangeranjrrzz@gmail.com?subject=" +
    encodeURIComponent("Pesan dari " + this.elements.n.value) +
    "&body=" +
    encodeURIComponent(this.elements.p.value);
};

/* ---- tema ---- */
var r = document.documentElement,
  b = document.getElementById("t"),
  t = "light";
try {
  t = localStorage.getItem("v2tema") || t;
} catch (x) {}
function set(v) {
  t = v;
  r.dataset.t = v;
  b.textContent = v == "dark" ? "☀ Terang" : "☾ Gelap";
  try {
    localStorage.setItem("v2tema", v);
  } catch (x) {}
}
set(t);
b.onclick = function () {
  set(t == "dark" ? "light" : "dark");
};

/* ---- intro ---- */
(function () {
  var d = document,
    i = d.getElementById("intro"),
    n = d.getElementById("n"),
    p = 0;
  "PUTRA ADITYA".split("").forEach(function (c, k) {
    var e = d.createElement("i");
    e.textContent = c == " " ? "\u00a0" : c;
    e.style.animationDelay = k * 0.09 + "s";
    d.getElementById("w").append(e);
  });
  d.body.classList.add("wait");
  var els = d.querySelectorAll(
    "nav>*,.big,.photo,.left>*,.stats>*,.bar,h2,section p,.box,article,.links>*,.tools>*",
  );
  els.forEach(function (e) {
    e.classList.add("a");
    e.style.setProperty(
      "--d",
      ([].indexOf.call(e.parentNode.children, e) % 6) * 0.12 + "s",
    );
  });
  function start() {
    var o = new IntersectionObserver(function (l) {
      l.forEach(function (x) {
        if (!x.isIntersecting) return;
        var e = x.target;
        o.unobserve(e);
        e.classList.add("in");
        e.classList.remove("a");
        e.style.opacity = 1;
        e.addEventListener("animationend", function h(ev) {
          if (ev.target !== e || ev.animationName != "up") return;
          e.classList.remove("in");
          e.removeEventListener("animationend", h);
        });
      });
    });
    els.forEach(function (e) {
      o.observe(e);
    });
  }
  var t = setInterval(function () {
    p += 2;
    n.textContent = p + "%";
    if (p >= 100) {
      clearInterval(t);
      i.classList.add("out");
      start();
      setTimeout(function () {
        i.remove();
      }, 1500);
    }
  }, 40);
})();
/* ---- dekorasi ---- */
document.querySelectorAll("section,.hero").forEach(function (s) {
  ["✦", "</>", "{ }", "★", "●", ";"].forEach(function (c, i) {
    var e = document.createElement("span");
    e.className = "deco";
    e.textContent = c;
    e.setAttribute("aria-hidden", "true");
    e.style.cssText =
      (i % 2 ? "right:" : "left:") +
      (1 + i * 2) +
      "%;top:" +
      (6 + i * 15) +
      "%;color:" +
      (i % 3 ? "#2440ff" : "#ff8a3d") +
      ";animation-delay:-" +
      i +
      "s";
    if (s.classList.contains("hero")) e.style.color = "#39ff14";
    s.append(e);
  });
});

/* ---- efek ---- */
(function () {
  var d = document,
    bar = d.getElementById("bar");
  addEventListener("scroll", function () {
    bar.style.transform =
      "scaleX(" +
      scrollY / (d.documentElement.scrollHeight - innerHeight) +
      ")";
  });
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  var last = 0;
  addEventListener("pointermove", function (e) {
    var x = e.clientX / innerWidth - 0.5,
      y = e.clientY / innerHeight - 0.5;
    var p = d.querySelector(".photo"),
      g = d.querySelector(".big");
    if (scrollY < innerHeight) {
      p.style.marginLeft = x * 24 + "px";
      g.style.marginLeft = -x * 40 + "px";
    }
    if (Date.now() - last < 60) return;
    last = Date.now();
    var s = d.createElement("span");
    s.className = "spark";
    s.style.display = "none";
    s.textContent = "✦";
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    d.body.append(s);
    setTimeout(function () {
      s.remove();
    }, 800);
  });
  d.querySelectorAll(".box:not(.duo>*):not(.calc),article").forEach(
    function (c) {
      c.onpointermove = function (e) {
        var r = c.getBoundingClientRect();
        c.style.transform =
          "perspective(700px) rotateY(" +
          ((e.clientX - r.left) / r.width - 0.5) * 14 +
          "deg) rotateX(" +
          (0.5 - (e.clientY - r.top) / r.height) * 14 +
          "deg)";
      };
      c.onpointerleave = function () {
        c.style.transform = "";
      };
    },
  );
  var h = d.querySelector(".left h3"),
    w = ["WEB DEVELOPER", "REACT JS LEARNER", "SISWA SKARIGA"],
    i = 0,
    n = 0,
    del = false;
  (function type() {
    var t = w[i];
    n += del ? -1 : 1;
    h.textContent = t.slice(0, n) || "\u00a0";
    var ms = del ? 40 : 90;
    if (n == t.length) {
      del = true;
      ms = 1400;
    } else if (n == 0) {
      del = false;
      i = (i + 1) % w.length;
    }
    setTimeout(type, ms);
  })();
})();
/* ---- halaman-hitung ---- */
(function () {
  var d = document,
    pg = d.getElementById("page"),
    busy = false;
  d.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = d.querySelector(a.getAttribute("href"));
      if (!t || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      e.preventDefault();
      if (busy) return;
      busy = true;
      pg.style.visibility = "visible";
      var P = "perspective(1800px) rotateY(";
      pg.animate([{ transform: P + "90deg)" }, { transform: P + "0deg)" }], {
        duration: 450,
        easing: "ease-in",
        fill: "forwards",
      }).onfinish = function () {
        t.scrollIntoView({ behavior: "instant" });
        pg.animate(
          [{ transform: P + "0deg)" }, { transform: P + "-100deg)" }],
          { duration: 600, easing: "ease-out", fill: "forwards" },
        ).onfinish = function () {
          pg.style.visibility = "hidden";
          busy = false;
        };
      };
    });
  });
  d.getElementById("go").onclick = function () {
    var n = d
        .getElementById("nl")
        .value.split(",")
        .filter(function (x) {
          return x.trim() !== "";
        })
        .map(Number),
      h = d.getElementById("hasil");
    if (!n.length || n.some(isNaN)) {
      h.textContent = "Isi dengan angka, contoh: 80, 95, 70";
      return;
    }
    var total = 0,
      tertinggi = n[0],
      terendah = n[0];
    for (var i = 0; i < n.length; i++) {
      total += n[i];
      if (n[i] > tertinggi) {
        tertinggi = n[i];
      }
      if (n[i] < terendah) {
        terendah = n[i];
      }
    }
    h.textContent =
      "Total " +
      total +
      " · Rata-rata " +
      (total / n.length).toFixed(1) +
      " · Tertinggi " +
      tertinggi +
      " · Terendah " +
      terendah;
  };
})();
/* ---- latar ---- */
(function () {
  var c = document.getElementById("bg"),
    x = c.getContext("2d"),
    W,
    H,
    m = { x: -999, y: -999 },
    P = [],
    still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function size() {
    W = c.width = innerWidth;
    H = c.height = innerHeight;
    P = [];
    for (var i = 0; i < Math.min(90, W / 16); i++)
      P.push({
        x: Math.random() * W,
        y: Math.random() * H,
        a: Math.random() * 0.5 - 0.25,
        b: Math.random() * 0.5 - 0.25,
      });
  }
  addEventListener("resize", function () {
    size();
    if (still) draw();
  });
  addEventListener("pointermove", function (e) {
    m.x = e.clientX;
    m.y = e.clientY;
  });
  function line(p, q, d, max, col) {
    if (d < max) {
      x.globalAlpha = (1 - d / max) * 0.55;
      x.strokeStyle = col;
      x.beginPath();
      x.moveTo(p.x, p.y);
      x.lineTo(q.x, q.y);
      x.stroke();
    }
  }
  function draw() {
    x.clearRect(0, 0, W, H);
    P.forEach(function (p, i) {
      p.x = (p.x + p.a + W) % W;
      p.y = (p.y + p.b + H) % H;
      x.globalAlpha = 0.6;
      x.fillStyle = "#2440ff";
      x.beginPath();
      x.arc(p.x, p.y, 2, 0, 7);
      x.fill();
      for (var j = i + 1; j < P.length; j++)
        line(p, P[j], Math.hypot(p.x - P[j].x, p.y - P[j].y), 120, "#8a7a3a");
      line(p, m, Math.hypot(p.x - m.x, p.y - m.y), 180, "#2440ff");
    });
    if (!still) requestAnimationFrame(draw);
  }
  size();
  draw();
})();
