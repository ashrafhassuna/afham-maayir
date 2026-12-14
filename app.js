/* افهم معايير — المحرك
   راوتر بسيط على الهاش + رسم الصفحات من البيانات. مفيش أي اعتماد على شبكة. */

(function () {
  "use strict";

  var P = window.PLATFORM;
  var app = document.getElementById("app");

  /* ---------- أدوات ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* يلف المعادلات في اتجاه LTR عشان الأرقام ما تتقلبش جوه النص العربي */
  var EQ = /\d[\d,.]*%?(?:\s*[+\-−×÷=]\s*\(?\s*\d[\d,.]*%?\)?)+/g;
  function t(s) {
    return esc(s).replace(EQ, function (m) {
      return '<span class="num" dir="ltr">' + m + "</span>";
    });
  }

  function letters(i) { return ["أ", "ب", "ج", "د", "هـ", "و"][i] || String(i + 1); }

  function stdBySlug(slug) {
    for (var i = 0; i < P.standards.length; i++) if (P.standards[i].slug === slug) return P.standards[i];
    return null;
  }

  /* المحتوى بيتسجل لوحده عن كارت المعيار: إضافة معيار = كارت + registerStandard */
  function contentFor(slug) {
    var c = window.CONTENT[slug];
    return c || { topics: [], exam: null };
  }

  function topicByN(list, n) {
    for (var i = 0; i < list.length; i++) if (list[i].n === Number(n)) return list[i];
    return null;
  }

  function videoUrl(id) { return "https://drive.google.com/file/d/" + id + "/view"; }

  /* ---------- مكوّنات ---------- */

  function entriesHtml(list) {
    if (!list || !list.length) return "";
    return list.map(function (e) {
      var rows = e.rows.map(function (r) {
        var isCr = r.side === "Cr";
        var acct = esc(r.acct);
        return '<div class="entry-row' + (isCr ? " cr-row" : "") + '">' +
          '<span class="side ' + (isCr ? "cr" : "dr") + '">' + r.side + "</span>" +
          '<span class="acct">' + acct + "</span>" +
          '<span class="amt">' + esc(r.amt) + "</span>" +
          "</div>";
      }).join("");
      return '<div class="entry">' +
        (e.title ? '<div class="entry-title">' + esc(e.title) + "</div>" : "") +
        rows +
        (e.note ? '<div class="entry-note">' + t(e.note) + "</div>" : "") +
        "</div>";
    }).join("");
  }

  function calcHtml(c) {
    if (!c) return "";
    var rows = c.rows.map(function (r) {
      return '<div class="k">' + t(r[0]) + '</div><div class="v">' + esc(r[1]) + "</div>";
    }).join("");
    return '<div class="calc">' +
      '<div class="calc-title">' + esc(c.title) + "</div>" +
      '<div class="calc-grid">' + rows +
      '<div class="calc-total"></div>' +
      '<div class="k tot">' + t(c.total[0]) + '</div><div class="v tot">' + esc(c.total[1]) + "</div>" +
      "</div></div>";
  }

  function paraHtml(ref) {
    var p = window.PARAS[ref];
    if (!p) return "";
    return '<div class="para">' +
      '<div class="para-head">' +
      '<span class="ref">' + esc(p.ref) + "</span>" +
      '<span class="para-src">' +
      '<span class="ps-top">صفحة ' + p.page + ' · <span class="latin">' + esc(P.source.name) + "</span></span>" +
      '<span class="ps-bot">' + esc(P.source.body) + "</span></span>" +
      "</div>" +
      '<div class="para-body">' + esc(p.text) + "</div>" +
      "</div>";
  }

  function itemsHtml(list) {
    return list.map(function (x) {
      return '<div class="item"><h3>' + esc(x.t) + "</h3><p>" + t(x.b) + "</p></div>";
    }).join("");
  }

  function theoryHtml(qs, offset) {
    return qs.map(function (q, i) {
      var opts = q.opts.map(function (o, j) {
        return '<button class="opt" data-i="' + j + '" type="button">' +
          '<span class="letter">' + letters(j) + "</span><span>" + t(o) + "</span></button>";
      }).join("");
      return '<div class="q">' +
        '<div class="q-head"><span class="q-num">' + (offset + i + 1) + '</span>' +
        '<div class="q-text">' + t(q.q) + "</div></div>" +
        '<div class="opts" data-a="' + q.a + '">' + opts + "</div>" +
        '<div class="why"><span class="verdict"></span> ' + t(q.why) +
        '<span class="refchip">' + esc(q.ref) + "</span></div>" +
        "</div>";
    }).join("");
  }

  function practicalHtml(p) {
    return '<div class="q">' +
      '<div class="q-head"><span class="q-num">عملي</span><div class="q-text">' + t(p.q) + "</div></div>" +
      '<button class="reveal" type="button">أظهر الإجابة</button>' +
      '<div class="answer">' +
      (p.steps ? '<ol class="steps">' + p.steps.map(function (s) { return "<li>" + t(s) + "</li>"; }).join("") + "</ol>" : "") +
      entriesHtml(p.entries) +
      (p.note ? '<div class="odoo-note">' + t(p.note) + "</div>" : "") +
      "</div></div>";
  }

  /* زر الوضع: واحد في الشريط العلوي، وواحد في هيدر الرئيسية */
  function themeToggleHtml() {
    return '<button class="theme-toggle" type="button" role="switch" aria-checked="true" aria-label="الوضع الليلي" title="الوضع الليلي / النهاري">' +
      '<span class="tt-ico tt-moon" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.3A8.4 8.4 0 0 1 9.7 3.4 8.6 8.6 0 1 0 20.6 14.3Z"/></svg></span>' +
      '<span class="tt-ico tt-sun" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.7v2.1M12 19.2v2.1M2.7 12h2.1M19.2 12h2.1M5.5 5.5 7 7M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5"/></svg></span>' +
      "</button>";
  }

  /* ---------- الصفحات ---------- */

  function renderHome() {
    var ready = [], soon = [];
    P.standards.forEach(function (s) { (s.status === "ready" ? ready : soon).push(s); });

    function card(s) {
      var isReady = s.status === "ready";
      var inner =
        '<div class="std-top">' +
        '<span class="std-code">' + esc(s.code) + "</span>" +
        '<span class="pill' + (isReady ? " on" : "") + '">' +
        (isReady ? (s.episodes ? s.episodes + " موضوعات · جاهز" : "جاهز") : "قادم") + "</span>" +
        "</div>" +
        '<div class="std-ar">' + esc(s.ar) + "</div>" +
        '<div class="std-en">' + esc(s.en) + "</div>" +
        '<div class="std-blurb">' + esc(s.blurb) + "</div>";
      return isReady
        ? '<a class="std ready" href="#/s/' + s.slug + '">' + inner + "</a>"
        : '<div class="std soon">' + inner + "</div>";
    }

    app.innerHTML =
      '<div class="wrap">' +
      '<header class="brand">' +
      '<div class="brand-top"><h1>' + esc(P.brand) + "</h1>" + themeToggleHtml() + "</div>" +
      '<p class="owner">' + esc(P.owner) + "</p>" +
      '<div class="rule"></div>' +
      "</header>" +
      '<div class="section-label">المعايير المتاحة</div>' +
      '<div class="std-list">' + ready.map(card).join("") + "</div>" +
      '<div class="section-label">اللي جاي بالترتيب</div>' +
      '<div class="std-list">' + soon.map(card).join("") + "</div>" +
      '<div class="foot">كل نص بند في المنصة من النص المعتمد رسميًا، ومفيش شرح من طرف تالت في النصوص. الشرح العربي والتمارين من إعداد ' + esc(P.owner) + ".</div>" +
      "</div>";

    document.title = P.brand + " — " + P.owner;
    window.scrollTo(0, 0);
  }

  function renderStandard(slug) {
    var std = stdBySlug(slug);
    if (!std) { renderHome(); return; }
    var meta = window.IAS2_META && slug === "ias2" ? window.IAS2_META : {};
    var content = contentFor(slug);

    var topics = content.topics.map(function (tp) {
      return '<a class="topic-card" href="#/s/' + slug + "/t/" + tp.n + '">' +
        '<span class="tnum">' + tp.n + "</span>" +
        "<span><span class=\"t-title\">" + esc(tp.title) + "</span>" +
        '<span class="t-hook">' + esc(tp.hook) + "</span></span>" +
        "</a>";
    }).join("");

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      '<a class="back" href="#/">المعايير</a>' +
      '<span class="topbar-title">' + esc(std.code) + " — " + esc(std.ar) + "</span>" +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="std-head">' +
      '<div class="code">' + esc(std.code) + "</div>" +
      "<h1>" + esc(std.ar) + "</h1>" +
      '<div class="en">' + esc(std.en) + "</div>" +
      (meta.intro ? '<p class="intro">' + esc(meta.intro) + "</p>" : "") +
      "</div>" +
      '<div class="section-label">الموضوعات</div>' +
      '<div class="topics">' + topics + "</div>" +
      (content.exam ? '<a class="exam-card" href="#/s/' + slug + '/exam">' +
      '<div class="ec-label">EXAM</div>' +
      '<div class="ec-title">' + esc(content.exam.title) + "</div>" +
      '<div class="ec-sub">' + esc(content.exam.info) + "</div>" +
      "</a>" : "") +
      '<div class="card sources">' +
      '<div class="card-label">المصادر</div>' +
      '<p><span class="latin">' + esc(P.source.name) + '</span> — <span class="latin">' + esc(P.source.body) + "</span></p>" +
      "<p>" + esc(P.source.line) + "</p>" +
      "<p>" + esc(P.source.note) + "</p>" +
      '<p><a href="' + P.source.pdf + '" target="_blank" rel="noopener">' + P.source.pdf + "</a></p>" +
      '<p><a href="' + P.source.ifrs + '" target="_blank" rel="noopener">' + P.source.ifrs + "</a></p>" +
      '<p><a href="' + P.source.eurlex + '" target="_blank" rel="noopener">' + P.source.eurlex + "</a></p>" +
      "</div>" +
      "</div>";

    document.title = std.code + " — " + std.ar + " · " + P.brand;
    window.scrollTo(0, 0);
  }

  function renderTopic(slug, n) {
    var std = stdBySlug(slug);
    var content = contentFor(slug);
    var tp = topicByN(content.topics, n);
    if (!std || !tp) { renderHome(); return; }
    var all = content.topics;

    var chips = all.map(function (x) {
      return '<a class="chip' + (x.n === tp.n ? " now" : "") + '" href="#/s/' + slug + "/t/" + x.n + '">' +
        esc(x.title) + '<span class="cnum">' + x.n + "</span></a>";
    }).join("");

    var paras = tp.paras.map(paraHtml).join("");

    var explain = '<div class="card explain">' +
      '<div class="card-label">الشرح العملي</div>' +
      tp.explain.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("") +
      calcHtml(tp.calc) +
      entriesHtml(tp.entries) +
      "</div>";

    var video = '<a class="video-btn" href="' + videoUrl(tp.episode.video) + '" target="_blank" rel="noopener">' +
      '<span class="play">▶</span>' +
      "<span><span class=\"v-txt\">شوف الحلقة " + tp.episode.n + " — " + esc(tp.episode.name) + "</span>" +
      '<span class="v-sub">Google Drive · تفتح في تاب جديد</span></span></a>';

    var r = tp.reality;
    var reality = '<div class="card">' +
      '<div class="card-label">اللي بيحصل فعلًا في الشغل</div>' +
      '<div class="sub-label"><span class="dot bad"></span>مشاكل بتتكرر</div>' + itemsHtml(r.problems) +
      '<div class="sub-label"><span class="dot warn"></span>قرارات محتاجة اجتهاد</div>' + itemsHtml(r.judgements) +
      '<div class="sub-label"><span class="dot ok"></span>لما الواقع مش زي الكتاب</div>' + itemsHtml(r.mismatches) +
      (r.odoo ? '<div class="odoo-note"><b>Odoo:</b> ' + t(r.odoo) + "</div>" : "") +
      "</div>";

    var quiz = '<div class="card">' +
      '<div class="card-label">أسئلة على الموضوع</div>' +
      theoryHtml(tp.quiz.theory, 0) +
      practicalHtml(tp.quiz.practical) +
      "</div>";

    var nav = "";
    var idx = all.indexOf(tp);
    if (idx < all.length - 1) {
      var nx = all[idx + 1];
      nav = '<a class="topic-card" href="#/s/' + slug + "/t/" + nx.n + '" style="margin-top:14px">' +
        '<span class="tnum">' + nx.n + "</span>" +
        '<span><span class="t-title">الموضوع اللي بعده: ' + esc(nx.title) + "</span>" +
        '<span class="t-hook">' + esc(nx.hook) + "</span></span></a>";
    }

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      '<a class="back" href="#/s/' + slug + '">الموضوعات</a>' +
      '<span class="topbar-title">' + esc(std.code) + " · " + esc(tp.title) + "</span>" +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="chips">' + chips + "</div>" +
      '<div class="t-head">' +
      '<div class="step">' + esc(std.code) + " · الموضوع " + tp.n + " من " + all.length + "</div>" +
      "<h1>" + esc(tp.title) + "</h1>" +
      '<div class="hook">' + esc(tp.hook) + "</div>" +
      "</div>" +
      paras +
      explain +
      video +
      reality +
      quiz +
      nav +
      (content.exam ? '<a class="exam-card" href="#/s/' + slug + '/exam">' +
      '<div class="ec-label">EXAM</div>' +
      '<div class="ec-title">الامتحان الكامل على ' + esc(std.code) + "</div>" +
      '<div class="ec-sub">' + esc(content.exam.info) + "</div>" +
      "</a>" : "") +
      "</div>";

    document.title = tp.title + " · " + std.code + " — " + P.brand;
    window.scrollTo(0, 0);
  }

  function renderExam(slug) {
    var std = stdBySlug(slug);
    var ex = contentFor(slug).exam;
    if (!std || !ex) { renderHome(); return; }

    var theory = theoryHtml(ex.theory, 0);
    var practical = ex.practical.map(practicalHtml).join("");

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      '<a class="back" href="#/s/' + slug + '">الموضوعات</a>' +
      '<span class="topbar-title">' + esc(ex.title) + "</span>" +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="t-head">' +
      '<div class="step">' + esc(std.code) + " · امتحان كامل</div>" +
      "<h1>" + esc(ex.title) + "</h1>" +
      '<div class="hook">' + esc(ex.info) + "</div>" +
      "</div>" +
      '<div class="card"><div class="card-label">تعليمات</div>' +
      '<div class="explain"><p>' + t(ex.brief) + "</p></div></div>" +
      '<div class="part-label">الجزء الأول: نظري (20 سؤال)</div>' +
      '<div class="card">' + theory + "</div>" +
      '<div class="part-label">الجزء التاني: عملي (8 أسئلة)</div>' +
      '<div class="card">' + practical + "</div>" +
      "</div>";

    document.title = ex.title + " — " + P.brand;
    window.scrollTo(0, 0);
  }

  /* ---------- الأحداث ---------- */

  document.addEventListener("click", function (e) {
    var opt = e.target.closest ? e.target.closest(".opt") : null;
    if (opt) {
      var box = opt.parentNode;
      var correct = Number(box.getAttribute("data-a"));
      var picked = Number(opt.getAttribute("data-i"));
      var buttons = box.querySelectorAll(".opt");
      for (var i = 0; i < buttons.length; i++) {
        var b = buttons[i];
        var j = Number(b.getAttribute("data-i"));
        b.classList.remove("correct", "wrong", "dimmed");
        if (j === correct) b.classList.add("correct");
        else if (j === picked) b.classList.add("wrong");
        else b.classList.add("dimmed");
      }
      var why = box.nextElementSibling;
      if (why && why.classList.contains("why")) {
        why.classList.add("show");
        var v = why.querySelector(".verdict");
        if (v) {
          var ok = picked === correct;
          v.textContent = ok ? "صح." : "الإجابة الصح: " + letters(correct) + ".";
          v.className = "verdict " + (ok ? "ok" : "no");
        }
      }
      return;
    }

    var rev = e.target.closest ? e.target.closest(".reveal") : null;
    if (rev) {
      var ans = rev.nextElementSibling;
      if (ans && ans.classList.contains("answer")) {
        ans.classList.toggle("show");
        rev.textContent = ans.classList.contains("show") ? "اخفي الإجابة" : "أظهر الإجابة";
      }
    }
  });

  /* ---------- الوضع الليلي / النهاري ---------- */

  var THEME_KEY = "afham-theme";

  function themeNow() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(mode, remember) {
    var light = mode === "light";
    if (light) document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");

    var meta = document.getElementById("theme-color");
    if (meta) meta.setAttribute("content", light ? "#faf7f0" : "#0d1116");

    var btns = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-checked", light ? "false" : "true");
      btns[i].setAttribute("title", light ? "الوضع النهاري — اضغط للوضع الليلي" : "الوضع الليلي — اضغط للوضع النهاري");
    }
    if (remember) {
      try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
    }
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest(".theme-toggle") : null;
    if (btn) applyTheme(themeNow() === "light" ? "dark" : "light", true);
  });
  applyTheme(themeNow(), false);

  /* ---------- الراوتر ---------- */

  function route() {
    var h = (location.hash || "#/").replace(/^#/, "");
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "s" && parts[1]) {
      if (parts[2] === "t" && parts[3]) renderTopic(parts[1], parts[3]);
      else if (parts[2] === "exam") renderExam(parts[1]);
      else renderStandard(parts[1]);
    } else {
      renderHome();
    }
    /* كل صفحة بترسم زر الوضع من جديد، فبنظبط حالته بعد الرسم */
    applyTheme(themeNow(), false);
  }

  window.addEventListener("hashchange", route);
  route();
})();
