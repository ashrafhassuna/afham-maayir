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

  /* ---------- البروفايل والتقدم ----------
     كل حاجة محلية: مفيش سيرفر ولا تسجيل دخول. المفتاح afham-progress
     فيه {name, asked, a:{ "slug|scope|رقم السؤال": {pick, ok, tries} }} */

  var PROG_KEY = "afham-progress";
  var prog = null;
  var storeOk = true;

  try {
    localStorage.setItem("afham-probe", "1");
    localStorage.removeItem("afham-probe");
  } catch (e) { storeOk = false; }

  function progRead() {
    if (prog) return prog;
    var raw = null;
    try { raw = localStorage.getItem(PROG_KEY); } catch (e) { storeOk = false; }
    var d = null;
    if (raw) { try { d = JSON.parse(raw); } catch (e) { d = null; } }
    prog = {
      name: d && typeof d.name === "string" ? d.name : "",
      asked: !!(d && d.asked),
      a: d && d.a && typeof d.a === "object" ? d.a : {}
    };
    return prog;
  }

  function progWrite() {
    if (!prog) return;
    try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)); }
    catch (e) { storeOk = false; }
  }

  function qKey(slug, scope, i) { return slug + "|" + scope + "|" + i; }

  /* النتيجة بتحسب أول إجابة اخترها في السؤال، مش آخر واحدة */
  function tally(slug, scope, total) {
    var g = progRead(), ans = 0, right = 0, i, r;
    for (i = 0; i < total; i++) {
      r = g.a[qKey(slug, scope, i)];
      if (r && typeof r.ok === "boolean") { ans++; if (r.ok) right++; }
    }
    return {
      total: total, ans: ans, right: right,
      pct: ans ? Math.round(right * 100 / ans) : null,
      cover: total ? Math.round(ans * 100 / total) : 0
    };
  }

  function stdTally(slug) {
    var c = contentFor(slug), out = { total: 0, ans: 0, right: 0, pct: null, cover: 0 };
    c.topics.forEach(function (tp) {
      var s = tally(slug, "t" + tp.n, tp.quiz.theory.length);
      out.total += s.total; out.ans += s.ans; out.right += s.right;
    });
    if (c.exam) {
      var e = tally(slug, "exam", c.exam.theory.length);
      out.total += e.total; out.ans += e.ans; out.right += e.right;
    }
    out.pct = out.ans ? Math.round(out.right * 100 / out.ans) : null;
    out.cover = out.total ? Math.round(out.ans * 100 / out.total) : 0;
    return out;
  }

  /* أضعف المواضيع عبر كل المعايير الجاهزة */
  function weakList(howMany) {
    var rows = [];
    P.standards.forEach(function (std) {
      if (std.status !== "ready") return;
      contentFor(std.slug).topics.forEach(function (tp) {
        var s = tally(std.slug, "t" + tp.n, tp.quiz.theory.length);
        /* موضوع كله صح مش «أضعف موضوع»، فمش بيدخل القائمة */
        if (s.ans >= 3 && s.pct < 100) rows.push({ slug: std.slug, code: std.code, num: tp.n, title: tp.title, s: s });
      });
    });
    rows.sort(function (a, b) { return (a.s.pct - b.s.pct) || (b.s.ans - a.s.ans); });
    return rows.slice(0, howMany || 3);
  }

  function startedCount(slug) {
    var c = contentFor(slug), k = 0;
    c.topics.forEach(function (tp) {
      if (tally(slug, "t" + tp.n, tp.quiz.theory.length).ans) k++;
    });
    return k;
  }

  function n(v) { return '<span class="num" dir="ltr">' + esc(v) + "</span>"; }

  /* مفيش شريط لما يكون لسه ما جاوبش، عشان ما يبانش كأنه خط فاصل */
  function barHtml(pct) {
    if (pct == null) return "";
    var v = Math.max(0, Math.min(100, pct));
    return '<div class="bar"><span style="width:' + v + '%"></span></div>';
  }

  /* سطر واحد: النسبة على طرف والعدّاد على الطرف التاني، وتحته شريط بعرض الكارت */
  function progBlock(pct, txt) {
    return '<div class="prog-line">' +
      '<span class="prog-pct">' + (pct == null ? "—" : n(pct + "%")) + "</span>" +
      '<span class="prog-txt">' + txt + "</span></div>" +
      barHtml(pct);
  }

  /* النسبة الكبيرة = نسبة اللي جاوبته من المنهج (تقدم)، والدقة سطر لوحدها */
  function progressBlock(ts, emptyTxt) {
    var has = ts.ans > 0;
    return '<div class="prog-big"><span class="pv">' + (has ? n(ts.cover + "%") : "—") + "</span>" +
      '<span class="pl">' + (has
        ? "جاوبت " + n(ts.ans) + " من " + n(ts.total) + " سؤال"
        : emptyTxt) + "</span></div>" +
      barHtml(has ? ts.cover : null) +
      (has ? '<div class="acc-line">دقة الإجابات <b>' + n(ts.pct + "%") + "</b> · " +
        n(ts.right) + " صح من " + n(ts.ans) + "</div>" : "");
  }

  function stdProgInner(slug) {
    var s = stdTally(slug);
    var txt = s.ans
      ? "جاوبت " + n(s.ans) + " من " + n(s.total) + " سؤال · دقة " + n(s.pct + "%")
      : "لسه ما بدأتش · " + n(s.total) + " سؤال";
    return progBlock(s.ans ? s.cover : null, txt);
  }

  function scopeProgInner(slug, scope, total) {
    var s = tally(slug, scope, total);
    var txt = s.ans
      ? "جاوبت " + n(s.ans) + " من " + n(s.total) + " سؤال · دقة " + n(s.pct + "%")
      : "لسه ما جاوبتش · " + n(s.total) + " سؤال";
    return progBlock(s.ans ? s.cover : null, txt);
  }

  function refreshStrips() {
    var els = app.querySelectorAll("[data-live]"), i, p;
    for (i = 0; i < els.length; i++) {
      p = els[i].getAttribute("data-live").split("|");
      els[i].innerHTML = p[1] === "std"
        ? stdProgInner(p[0])
        : scopeProgInner(p[0], p[1], Number(p[2]));
    }
    var sc = app.querySelectorAll("[data-live-score]");
    for (i = 0; i < sc.length; i++) {
      p = sc[i].getAttribute("data-live-score").split("|");
      sc[i].innerHTML = n(tally(p[0], p[1], Number(p[2])).right) + " صح";
    }
  }

  function scoreStrip(slug, scope, total, resetLabel) {
    return '<div class="score-strip">' +
      '<div class="score-line" data-live="' + esc(slug + "|" + scope + "|" + total) + '">' +
      scopeProgInner(slug, scope, total) + "</div>" +
      '<button class="linkbtn" type="button" data-reset="' + esc(slug + "|" + scope) + '">' +
      esc(resetLabel) + "</button></div>";
  }

  /* تحية مختصرة للشريط العلوي. الاسم اللاتيني في ران لوحده عشان ما يلخبطش الجملة */
  function helloText() {
    var g = progRead();
    if (!g.name) return "أهلًا";
    if (/[\u0600-\u06FF]/.test(g.name)) return "أهلًا يا " + esc(g.name);
    return 'أهلًا، <span class="latin">' + esc(g.name) + "</span>";
  }

  /* أيقونات التواصل: منقولة بالحرف من فوتر تطبيق عمالي */
  var SOCIAL_ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.6 10.4V17"/><path d="M7.6 7.5v.01"/><path d="M11.6 17v-6.6"/><path d="M11.6 13.2a2.6 2.6 0 0 1 5.2 0V17"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M15.6 8.2h-1.1a2.2 2.2 0 0 0-2.2 2.2V17"/><path d="M9.9 12.2h4.6"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3.6 20.5l1.4-4.3A8.4 8.4 0 1 1 20.5 11.7z"/><path d="M9.5 9.2a5.1 5.1 0 0 0 5.2 5.1"/><path d="M9.5 9.2l1.5-.5.8 1.6-1.1.9"/><path d="M14.7 14.3l-.5 1.5-1.6-.8.9-1.1"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.8 7.4 8.2 5.8 8.2-5.8"/></svg>'
  };
  var SOCIAL_TITLES = { linkedin: "لينكدإن", facebook: "فيسبوك", whatsapp: "واتساب", email: "البريد الإلكتروني" };
  var SOCIAL_ORDER = ["linkedin", "facebook", "whatsapp", "email"];

  function socialHref(kind) {
    var v = ((P.social || {})[kind] || "").replace(/^\s+|\s+$/g, "");
    if (!v) return "";
    if (kind === "email") return "https://mail.google.com/mail/?view=cm&fs=1&to=" + v.replace(/^mailto:/i, "");
    if (kind === "whatsapp") {
      var digits = v.replace(/[^0-9]/g, "");
      return digits ? "https://wa.me/" + digits : "";
    }
    return v;
  }

  function socialRow() {
    var links = "";
    for (var i = 0; i < SOCIAL_ORDER.length; i++) {
      var k = SOCIAL_ORDER[i];
      var href = socialHref(k);
      if (!href || !SOCIAL_ICONS[k]) continue;
      links += '<a href="' + href + '" title="' + SOCIAL_TITLES[k] + '" aria-label="' + SOCIAL_TITLES[k] +
        '" target="_blank" rel="noopener noreferrer">' + SOCIAL_ICONS[k] + "</a>";
    }
    return links ? '<div class="foot-social">' + links + "</div>" : "";
  }

  /* التذييل: الاسم الإنجليزي والسوشيال في كل الصفحات، ومفيش أي سطر تحتهم */
  function siteFooter() {
    return '<footer class="site-foot">' +
      '<div class="foot-name-en" dir="ltr">' + esc(P.ownerNameEn) + "</div>" +
      '<div class="foot-role" dir="ltr">' + esc(P.ownerRoleEn) + "</div>" +
      socialRow() +
      "</footer>";
  }

  function nameCard(firstRun) {
    var g = progRead();
    var lead = g.name
      ? ""
      : '<p class="prof-lead">اكتب اسمك مرة واحدة. المنصة بتحفظ تقدمك في المتصفح ده وتوريك نتيجتك في كل موضوع.</p>';
    return '<div class="card prof">' +
      '<div class="card-label">بروفايلك</div>' +
      lead +
      '<form class="prof-form" data-prof="1">' +
      (g.name ? '<span class="prof-name">' + esc(g.name) + "</span>" : "") +
      '<input class="prof-input" type="text" name="name" maxlength="40" ' +
      'placeholder="' + (g.name ? "غيّر الاسم" : "اسمك") + '" ' +
      'autocomplete="name" aria-label="اسمك">' +
      '<button class="btn" type="submit">' + (g.name ? "احفظ" : "يلا نبدأ") + "</button>" +
      "</form>" +
      (firstRun && !g.name ? '<button class="linkbtn" type="button" data-skip="1">كمّل من غير اسم</button>' : "") +
      "</div>";
  }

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

  /* كل بند رسمي = صف مقفول: رقم البند والصفحة، وبيتفتح على النص الإنجليزي.
     لينك «المصدر» بيفتح ملف المصدر الرسمي على نفس الصفحة (#page=N). */
  /* ملف المصدر الرسمي بيتحدد من رقم المعيار في البند: IFRS 15 له ملفه، وIAS 2 له ملفه */
  function paraPdf(ref) {
    var key = String(ref || "").split(".")[0];
    return (P.sources && P.sources[key]) || P.source.pdf;
  }

  function paraHtml(ref) {
    var p = window.PARAS[ref];
    if (!p) return "";
    return '<div class="para-item">' +
      '<div class="para-row">' +
      '<button class="para-toggle" type="button" data-para="1" aria-expanded="false">' +
      '<span class="ref">' + esc(p.ref) + "</span>" +
      '<span class="p-meta">صفحة ' + p.page + "</span>" +
      '<span class="p-chev" aria-hidden="true"></span>' +
      "</button>" +
      '<a class="p-link" href="' + paraPdf(p.ref) + "#page=" + p.page + '" target="_blank" rel="noopener">المصدر</a>' +
      "</div>" +
      '<div class="para-body">' + esc(p.text) + "</div>" +
      "</div>";
  }

  function itemsHtml(list) {
    return list.map(function (x) {
      return '<div class="item"><h3>' + esc(x.t) + "</h3><p>" + t(x.b) + "</p></div>";
    }).join("");
  }

  function theoryHtml(qs, offset, prefix) {
    return qs.map(function (q, i) {
      var opts = q.opts.map(function (o, j) {
        return '<button class="opt" data-i="' + j + '" type="button">' +
          '<span class="letter">' + letters(j) + "</span><span>" + t(o) + "</span></button>";
      }).join("");
      return '<div class="q" data-k="' + esc((prefix || "") + i) + '">' +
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
  /* اسم المعيار في عنوان التاب: رقمه واسمه المختصر (navAr) — نفس قاعدة الشريط
     اللاصق، عشان التاب يبقى قصير ومميز مهما كان اسم المعيار طويل. */
  function stdTitle(std) { return std.code + " · " + (std.navAr || std.ar); }

  /* عنوان التاب: اسم المنصة الأول (يمين في RTL) وبعده اسم الصفحة.
     المكان الوحيد اللي بيتبني فيه العنوان — ممنوع تكرار الترتيب في مكان تاني. */
  function docTitle(page) { return page ? P.brand + " — " + page : P.brand; }

  /* عنوان الشريط: رقم المعيار واسمه. الاسم الكامل على الشاشات الواسعة،
     والاسم المختصر (navAr) على الموبايل عشان ما يتقطعش بنقط. */
  function titleHtml(std) {
    var full = esc(std.code) + " · " + esc(std.ar);
    var short = esc(std.code) + " · " + esc(std.navAr || std.ar);
    if (full === short) return full;
    return '<span class="tt-full">' + full + '</span><span class="tt-short">' + short + "</span>";
  }

  /* زر الرجوع: سهم + اللابل، واضح في كل الصفحات الداخلية */
  function backBtn(href, label) {
    return '<a class="back" href="' + href + '">' +
      '<svg class="back-ar" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>' +
      '<span>' + esc(label) + "</span></a>";
  }

  function themeToggleHtml() {
    return '<button class="theme-toggle" type="button" role="switch" aria-checked="true" aria-label="الوضع الليلي" title="الوضع الليلي / النهاري">' +
      '<span class="tt-ico tt-moon" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.3A8.4 8.4 0 0 1 9.7 3.4 8.6 8.6 0 1 0 20.6 14.3Z"/></svg></span>' +
      '<span class="tt-ico tt-sun" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.7v2.1M12 19.2v2.1M2.7 12h2.1M19.2 12h2.1M5.5 5.5 7 7M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5"/></svg></span>' +
      "</button>";
  }

  /* علامة إن الموضوع اتخلص */
  var ICON_CHECK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.8 4.4 4.4L19 7.4"/></svg>';

  /* ---------- الصفحات ---------- */

  var flash = "";

  function progRow(slug, scope, label, ts) {
    var done = ts.total > 0 && ts.ans >= ts.total;
    return '<div class="prow' + (done ? " done" : (ts.ans ? " partial" : "")) + '">' +
      '<div class="prow-top"><span class="prow-name">' + esc(label) + "</span>" +
      '<span class="prow-num">' + (ts.ans
        ? (done ? "✓ " : "") + "جاوبت " + n(ts.ans) + " من " + n(ts.total) + " · " + n(ts.right) + " صح"
        : "لسه ما بدأتش") + "</span></div>" +
      barHtml(ts.ans ? ts.cover : null) +
      '<button class="linkbtn" type="button" data-reset="' + esc(slug + "|" + scope) + '">صفّر</button>' +
      "</div>";
  }

  function transferCard() {
    return '<div class="card">' +
      '<div class="card-label">نقل التقدم لجهاز تاني</div>' +
      '<p class="prof-lead">دي طريقة تنقل نتيجتك لجهاز أو متصفح تاني من غير حساب: بتعمل كود صغير، تنسخه، وتلزقه هناك.</p>' +
      '<div class="sub-label"><span class="dot"></span>كود جهازك</div>' +
      '<textarea class="code-box" rows="3" readonly data-export-out placeholder="اضغط «اعمل كود» عشان يتولد"></textarea>' +
      '<div class="btn-row"><button class="btn" type="button" data-export="1">اعمل كود</button>' +
      '<button class="btn ghost" type="button" data-copy="1">انسخ</button></div>' +
      '<div class="sub-label"><span class="dot warn"></span>استيراد كود من جهاز تاني</div>' +
      '<textarea class="code-box" rows="3" data-import-in placeholder="الصق الكود هنا"></textarea>' +
      '<div class="btn-row"><button class="btn ghost" type="button" data-import="merge">استورد وأدمج</button>' +
      '<button class="btn ghost" type="button" data-import="replace">استورد واستبدل</button></div>' +
      '<p class="fine">«أدمج» بتضيف اللي مش موجود عندك وتسيب إجاباتك الحالية زي ما هي. «استبدل» بتمسح تقدمك الحالي وتحط مكانه اللي في الكود.</p>' +
      "</div>";
  }

  function renderProgress() {
    var g = progRead();
    var ready = P.standards.filter(function (s) { return s.status === "ready"; });

    var blocks = ready.map(function (std) {
      var c = contentFor(std.slug);
      var s = stdTally(std.slug);
      var rows = c.topics.map(function (tp) {
        return progRow(std.slug, "t" + tp.n, "الموضوع " + tp.n + " — " + tp.title,
          tally(std.slug, "t" + tp.n, tp.quiz.theory.length));
      }).join("");
      if (c.exam) {
        rows += progRow(std.slug, "exam", "الامتحان الكامل", tally(std.slug, "exam", c.exam.theory.length));
      }
      return '<div class="card prog-card">' +
        '<div class="card-label">' + esc(std.code) + " — " + esc(std.ar) + "</div>" +
        progressBlock(s, "لسه ما جاوبتش على أي سؤال") +
        '<div class="prog-rows">' + rows + "</div></div>";
    }).join("");

    var startedAll = ready.reduce(function (a, st) { return a + startedCount(st.slug); }, 0);
    var weak = startedAll >= 2 ? weakList(3) : [];
    var weakHtml = weak.length
      ? '<div class="card"><div class="card-label">أضعف المواضيع</div>' +
        '<div class="weak-list">' + weak.map(function (w) {
          return '<a class="weak-row" href="#/s/' + w.slug + "/t/" + w.num + '">' +
            '<span class="weak-name">' + esc(w.code) + " · " + esc(w.title) + "</span>" +
            '<span class="weak-num">دقة ' + n(w.s.pct + "%") + " · " + n(w.s.ans) + " سؤال</span></a>";
        }).join("") + "</div></div>"
      : "";

    var warn = storeOk ? "" :
      '<div class="card warn-card">المتصفح مش بيسمح بالحفظ هنا، فالتقدم هيفضل في الجلسة دي بس وهيتصفر لما تقفل الصفحة.</div>';

    var msg = flash ? '<div class="flash">' + flash + "</div>" : "";
    flash = "";

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      backBtn("#/", "المعايير") +
      '<span class="topbar-title">تقدمك</span>' +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="t-head">' +
      '<div class="step">البروفايل</div>' +
      "<h1>تقدمك</h1>" +
      '<div class="hook">' + (/[\u0600-\u06FF]/.test(g.name) ? "أهلًا يا " + esc(g.name) + "، " : "أهلًا بيك، ") +
        "كل إجابة بتتحفظ في المتصفح ده، وبترجع زي ما هي لما تفتح تاني." + "</div>" +
      "</div>" +
      msg + warn +
      nameCard(false) +
      weakHtml +
      blocks +
      transferCard() +
      '<div class="card"><div class="card-label">تصفير</div>' +
      '<button class="btn danger" type="button" data-resetall="1">صفّر كل التقدم</button>' +
      '<p class="fine">النتيجة بتحسب أول إجابة اخترتها في كل سؤال، مش آخر واحدة، عشان الغرض يبان. تصفير أي موضوع بيمسح إجاباته بس ويسيب باقي التقدم.</p>' +
      "</div>" +
      siteFooter() +
      "</div>";

    document.title = docTitle("تقدمك");
    window.scrollTo(0, 0);
  }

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
        (isReady ? '<div class="std-prog" data-live="' + esc(s.slug + "|std") + '">' +
          stdProgInner(s.slug) + "</div>" : "");
      return isReady
        ? '<a class="std ready" href="#/s/' + s.slug + '">' + inner + "</a>"
        : '<div class="std soon">' + inner + "</div>";
    }

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      '<span class="brand-mark">' + esc(P.brand) + "</span>" +
      '<span class="topbar-hello">' + helloText() + "</span>" +
      '<a class="hello-link" href="#/p">تقدمك</a>' +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="section-label">المعايير المتاحة</div>' +
      '<div class="std-list">' + ready.map(card).join("") + "</div>" +
      '<div class="section-label">اللي جاي بالترتيب</div>' +
      '<div class="std-list">' + soon.map(card).join("") + "</div>" +
      siteFooter() +
      "</div>";

    document.title = docTitle();
    window.scrollTo(0, 0);
  }

  function renderStandard(slug) {
    var std = stdBySlug(slug);
    if (!std) { renderHome(); return; }
    var content = contentFor(slug);

    var topics = content.topics.map(function (tp) {
      var st = tally(slug, "t" + tp.n, tp.quiz.theory.length);
      var done = st.total > 0 && st.ans >= st.total;
      return '<div class="topic-card' + (done ? " done" : (st.ans ? " partial" : "")) + '">' +
        '<a class="tc-main" href="#/s/' + slug + "/t/" + tp.n + '">' +
        '<span class="tnum">' + (done ? ICON_CHECK : tp.n) + "</span>" +
        '<span class="tc-txt"><span class="t-title">' + esc(tp.title) + "</span>" +
        '<span class="t-hook">' + esc(tp.hook) + "</span></span></a>" +
        '<a class="tc-quiz" href="#/s/' + slug + "/t/" + tp.n + '/q" aria-label="أسئلة الموضوع">' +
        '<span class="tc-q-label">الأسئلة</span>' +
        '<span class="tc-q-num">' + (st.ans ? n(st.right + "/" + st.total) : n(st.total)) + "</span></a>" +
        "</div>";
    }).join("");

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      backBtn("#/", "المعايير") +
      '<span class="topbar-title">' + titleHtml(std) + "</span>" +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="section-label">الموضوعات</div>' +
      '<div class="topics">' + topics + "</div>" +
      (content.exam ? '<a class="exam-card" href="#/s/' + slug + '/exam">' +
      '<div class="ec-label">EXAM</div>' +
      '<div class="ec-title">' + esc(content.exam.title) + "</div>" +
      '<div class="ec-sub">' + esc(content.exam.info) + "</div>" +
      "</a>" : "") +
      siteFooter() +
      "</div>";

    document.title = docTitle(stdTitle(std));
    window.scrollTo(0, 0);
  }

  /* ---------- صفحة الموضوع: أقسام ---------- */

  function pad2(v) { return v < 10 ? "0" + v : String(v); }

  function secBlock(id, num, title, body) {
    return '<section class="sec" id="sec-' + id + '">' +
      '<div class="sec-head"><span class="sec-n">' + num + '</span><h2>' + esc(title) + "</h2></div>" +
      body + "</section>";
  }

  function videoHtml(tp) {
    if (!tp.episode || !tp.episode.video) {
      return '<div class="card"><div class="card-label">الحلقة</div>' +
        '<p class="prof-lead">حلقة «' + esc(tp.title) + '» لسه ما نزلتش. أول ما تنزل هتلاقي مكانها هنا.</p></div>';
    }
    return '<a class="video-btn" href="' + videoUrl(tp.episode.video) + '" target="_blank" rel="noopener">' +
      '<span class="play">▶</span>' +
      "<span><span class=\"v-txt\">شوف الحلقة " + tp.episode.n + " — " + esc(tp.episode.name) + "</span>" +
      '<span class="v-sub">Google Drive · تفتح في تاب جديد</span></span></a>';
  }

  function realityCardHtml(r) {
    return '<div class="card">' +
      '<div class="sub-label"><span class="dot bad"></span>مشاكل بتتكرر</div>' + itemsHtml(r.problems) +
      '<div class="sub-label"><span class="dot warn"></span>قرارات محتاجة اجتهاد</div>' + itemsHtml(r.judgements) +
      '<div class="sub-label"><span class="dot ok"></span>لما الواقع مش زي الكتاب</div>' + itemsHtml(r.mismatches) +
      (r.odoo ? '<div class="odoo-note"><b>Odoo:</b> ' + t(r.odoo) + "</div>" : "") +
      "</div>";
  }

  function quizCtaHtml(slug, tp) {
    var qs = tp.quiz.theory;
    var s = tally(slug, "t" + tp.n, qs.length);
    var href = "#/s/" + slug + "/t/" + tp.n + "/q";
    var label = s.ans === 0 ? "ابدأ الأسئلة" : (s.ans < s.total ? "كمّل الأسئلة" : "راجع الأسئلة");
    return '<div class="card quiz-cta">' +
      progressBlock(s, n(s.total) + " أسئلة على الموضوع، وسؤال عملي في الآخر") +
      '<a class="btn block" href="' + href + '">' + esc(label) + "</a>" +
      "</div>";
  }

  /* الشرح العملي: كل فكرة في كارت لوحدها بعنوان قصير من كلام الفقرة نفسها.
     العنوان الفاضي (null) معناه الفقرة تفضل مع الكارت اللي قبلها، عشان ما نعملش سكشن سطر واحد. */
  function explainCards(tp) {
    var heads = tp.explainHeads || [];
    var groups = [];
    tp.explain.forEach(function (p, i) {
      var h = heads[i] || null;
      if (!h && groups.length) { groups[groups.length - 1].paras.push(p); return; }
      groups.push({ head: h, paras: [p] });
    });
    return groups.map(function (g) {
      return '<div class="card explain ex-sec">' +
        (g.head ? '<div class="ex-head">' + esc(g.head) + "</div>" : "") +
        g.paras.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("") +
        "</div>";
    }).join("");
  }

  function topicSections(slug, tp) {
    var secs = [];
    secs.push({ id: "paras", chip: "النص الرسمي", title: "النص الرسمي",
      body: tp.paras.map(paraHtml).join("") });
    secs.push({ id: "explain", chip: "الشرح", title: "الشرح العملي",
      body: '<div class="ex-wrap">' + explainCards(tp) +
        (tp.calc ? '<div class="card">' + calcHtml(tp.calc) + "</div>" : "") + "</div>" });
    secs.push({ id: "entry", chip: "القيد", title: "القيد",
      body: (tp.entries && tp.entries.length)
        ? '<div class="card">' + entriesHtml(tp.entries) + "</div>"
        : '<div class="card"><p class="prof-lead">الموضوع ده مفيهوش قيد لوحده. القيد العملي عليه في السؤال العملي آخر الأسئلة.</p>' +
          '<a class="btn ghost" href="#/s/' + slug + "/t/" + tp.n + "/q/" + tp.quiz.theory.length + '">السؤال العملي</a></div>' });
    secs.push({ id: "video", chip: "الحلقة", title: "الحلقة", body: videoHtml(tp) });
    secs.push({ id: "reality", chip: "الأخطاء الشائعة", title: "الأخطاء الشائعة في الشغل",
      body: realityCardHtml(tp.reality) });
    secs.push({ id: "quiz", chip: "الأسئلة", title: "الأسئلة", body: quizCtaHtml(slug, tp) });
    return secs;
  }

  function renderTopic(slug, n) {
    var std = stdBySlug(slug);
    var content = contentFor(slug);
    var tp = topicByN(content.topics, n);
    if (!std || !tp) { renderHome(); return; }
    var all = content.topics;
    var secs = topicSections(slug, tp);

    /* زرار الأسئلة مثبت في أول الشريط عشان يفضل ظاهر على الموبايل */
    var toc = '<div class="toc"><div class="toc-in">' +
      '<a class="toc-chip go" href="#/s/' + slug + "/t/" + tp.n + '/q">الأسئلة</a>' +
      secs.filter(function (s) { return s.id !== "quiz"; }).map(function (s) {
        return '<button class="toc-chip" type="button" data-jump="' + s.id + '">' + esc(s.chip) + "</button>";
      }).join("") + "</div></div>";

    var idx = all.indexOf(tp);
    var next = "";
    if (idx < all.length - 1) {
      var nx = all[idx + 1];
      next = '<a class="next-topic" href="#/s/' + slug + "/t/" + nx.n + '">' +
        '<span class="tnum">' + nx.n + "</span>" +
        '<span><span class="t-title">الموضوع اللي بعده: ' + esc(nx.title) + "</span>" +
        '<span class="t-hook">' + esc(nx.hook) + "</span></span></a>";
    }

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in topbar-in-narrow">' +
      backBtn("#/s/" + slug, "الموضوعات") +
      '<span class="topbar-title">' + titleHtml(std) + "</span>" +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap wrap-narrow">' +
      '<div class="t-head">' +
      '<div class="step">' + esc(std.code) + " · الموضوع " + tp.n + " من " + all.length + "</div>" +
      "<h1>" + esc(tp.title) + "</h1>" +
      '<div class="hook">' + esc(tp.hook) + "</div>" +
      "</div>" +
      toc +
      secs.map(function (s, i) { return secBlock(s.id, pad2(i + 1), s.title, s.body); }).join("") +
      next +
      (content.exam ? '<a class="exam-card" href="#/s/' + slug + '/exam">' +
      '<div class="ec-label">EXAM</div>' +
      '<div class="ec-title">الامتحان الكامل على ' + esc(std.code) + "</div>" +
      '<div class="ec-sub">' + esc(content.exam.info) + "</div>" +
      "</a>" : "") +
      siteFooter() +
      "</div>";

    document.title = docTitle(stdTitle(std));
    window.scrollTo(0, 0);
  }

  /* ---------- شاشة الأسئلة: سؤال واحد في المرة ---------- */

  function oneQuestionHtml(slug, scope, i, q) {
    var opts = q.opts.map(function (o, j) {
      return '<button class="opt" data-i="' + j + '" type="button">' +
        '<span class="letter">' + letters(j) + "</span><span>" + t(o) + "</span></button>";
    }).join("");
    return '<div class="card qcard">' +
      '<div class="q one" data-k="' + esc(qKey(slug, scope, i)) + '">' +
      '<div class="q-text big">' + t(q.q) + "</div>" +
      '<div class="opts" data-a="' + q.a + '">' + opts + "</div>" +
      '<div class="why"><span class="verdict"></span> ' + t(q.why) +
      '<span class="refchip">' + esc(q.ref) + "</span></div>" +
      "</div>" +
      '<div class="qfoot"><button class="linkbtn" type="button" data-peek="1">وريني الإجابة</button></div>' +
      "</div>";
  }

  function runNav(base, i, total, lastLabel) {
    var prev = i > 0
      ? '<a class="btn ghost" href="' + base + "/" + (i - 1) + '">السابق</a>'
      : '<span class="btn-spacer"></span>';
    var next;
    if (i < total - 1) next = '<a class="btn" href="' + base + "/" + (i + 1) + '">السؤال اللي بعده</a>';
    else if (i === total - 1) next = '<a class="btn" href="' + base + "/" + total + '">' + esc(lastLabel || "شوف نتيجتك") + "</a>";
    else next = '<a class="btn" href="' + base + '/summary">شوف نتيجتك</a>';
    return '<div class="qnav">' + prev + next + "</div>";
  }

  function runHeadHtml(title, counter, i, total, key) {
    var pct = total ? Math.round(i * 100 / total) : 0;
    var right = 0;
    if (key) {
      var kp = key.split("|");
      right = tally(kp[0], kp[1], Number(kp[2])).right;
    }
    return '<div class="runhead">' +
      '<div class="run-top"><span class="run-counter">' + counter + "</span>" +
      (key ? '<span class="run-score" data-live-score="' + esc(key) + '">' + n(right) + " صح</span>" : "") + "</div>" +
      '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
      '<div class="run-title">' + esc(title) + "</div>" +
      "</div>";
  }

  function runShell(cfg) {
    app.innerHTML =
      '<div class="topbar"><div class="topbar-in topbar-in-narrow">' +
      backBtn(cfg.backHref, cfg.backLabel) +
      '<span class="topbar-title">' + esc(cfg.barTitle) + "</span>" +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap wrap-narrow">' + cfg.body + "</div>";
    document.title = docTitle(cfg.docTitle || cfg.barTitle);
    window.scrollTo(0, 0);
  }

  function renderRunSummary(cfg) {
    var s = tally(cfg.slug, cfg.scope, cfg.total);
    var msg = s.pct == null ? "لسه ما جاوبتش على حاجة"
      : s.pct >= 80 ? "الموضوع ده مظبوط معاك"
      : s.pct >= 50 ? "كويس، وفيه نقط محتاجة مراجعة"
      : "الأحسن ترجع للشرح قبل ما تكمل";
    runShell({
      backHref: cfg.backHref, backLabel: cfg.backLabel, barTitle: cfg.barTitle, docTitle: cfg.docTitle,
      body: '<div class="card summary">' +
        '<div class="card-label">النتيجة</div>' +
        '<div class="big-score">' + n(s.right + " / " + s.total) + "</div>" +
        '<div class="summary-line">' + (s.pct == null ? ""
          : "دقة " + n(s.pct + "%") +
            (s.ans < s.total ? " · جاوبت " + n(s.ans) + " من " + n(s.total) : "") + " · ") + esc(msg) + "</div>" +
        barHtml(s.pct) +
        '<div class="btn-row"><a class="btn" href="' + cfg.base + '/0">راجع الأسئلة من الأول</a>' +
        '<a class="btn ghost" href="' + cfg.doneHref + '">' + esc(cfg.doneLabel) + "</a></div>" +
        "</div>"
    });
  }

  function renderQuiz(slug, num, raw) {
    var std = stdBySlug(slug);
    var content = contentFor(slug);
    var tp = topicByN(content.topics, num);
    if (!std || !tp) { renderHome(); return; }
    var qs = tp.quiz.theory, total = qs.length, scope = "t" + tp.n;
    var base = "#/s/" + slug + "/t/" + tp.n + "/q";
    var backHref = "#/s/" + slug + "/t/" + tp.n;
    var barTitle = "أسئلة " + tp.title;
    var hasPractical = !!tp.quiz.practical;
    var steps = total + (hasPractical ? 1 : 0);

    if (raw === "summary") {
      renderRunSummary({ slug: slug, scope: scope, total: total, base: base,
        backHref: backHref, backLabel: "رجوع للموضوع", doneHref: backHref, doneLabel: "رجوع للموضوع",
        barTitle: barTitle, docTitle: std.code + " · أسئلة " + tp.title });
      return;
    }

    var i;
    if (raw == null) {
      i = total;
      for (var j = 0; j < total; j++) {
        if (!progRead().a[qKey(slug, scope, j)]) { i = j; break; }
      }
      if (i === total && hasPractical) i = total;
      else if (i === total) i = total - 1;
    } else {
      i = Number(raw);
      if (isNaN(i) || i < 0) i = 0;
      if (i > steps - 1) i = steps - 1;
    }

    var s = tally(slug, scope, total);
    var body, counter, nav;
    if (i < total) {
      counter = "سؤال " + n(i + 1) + " من " + n(total);
      body = oneQuestionHtml(slug, scope, i, qs[i]);
      nav = hasPractical
        ? runNav(base, i, total, "السؤال العملي")
        : (i === total - 1
            ? '<div class="qnav"><span class="btn-spacer"></span><a class="btn" href="' + base + '/summary">شوف نتيجتك</a></div>'
            : runNav(base, i, total, "شوف نتيجتك"));
    } else {
      counter = "السؤال العملي";
      body = '<div class="card">' + practicalHtml(tp.quiz.practical) + "</div>";
      nav = '<div class="qnav"><a class="btn ghost" href="' + base + "/" + (total - 1) + '">السابق</a>' +
        '<a class="btn" href="' + base + '/summary">شوف نتيجتك</a></div>';
    }

    runShell({
      backHref: backHref, backLabel: "الموضوع", barTitle: barTitle,
      docTitle: std.code + " · أسئلة " + tp.title,
      body: runHeadHtml(tp.title, counter, Math.min(i, steps), steps,
        slug + "|" + scope + "|" + total) + body + nav
    });
  }

  /* ---------- الامتحان ---------- */

  function renderExam(slug, part, raw) {
    var std = stdBySlug(slug);
    var ex = contentFor(slug).exam;
    if (!std || !ex) { renderHome(); return; }

    if (part === "theory") return renderExamTheory(slug, std, ex, raw);
    if (part === "practical") return renderExamPractical(slug, std, ex, raw);

    var s = tally(slug, "exam", ex.theory.length);
    var base = "#/s/" + slug + "/exam";
    app.innerHTML =
      '<div class="topbar"><div class="topbar-in topbar-in-narrow">' +
      backBtn("#/s/" + slug, "الموضوعات") +
      '<span class="topbar-title">' + esc(ex.title) + "</span>" +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap wrap-narrow">' +
      '<div class="t-head">' +
      '<div class="step">' + esc(std.code) + " · امتحان كامل</div>" +
      "<h1>" + esc(ex.title) + "</h1>" +
      '<div class="hook">' + esc(ex.info) + "</div>" +
      "</div>" +
      '<div class="card explain"><div class="card-label">تعليمات</div><p>' + t(ex.brief) + "</p></div>" +
      '<div class="card quiz-cta">' +
      '<div class="card-label">الجزء النظري</div>' +
      progressBlock(s, n(ex.theory.length) + " سؤال، سؤال ورا سؤال") +
      '<a class="btn block" href="' + base + '/theory">' +
      (s.ans === 0 ? "ابدأ النظري" : (s.ans < s.total ? "كمّل النظري" : "راجع النظري")) + "</a>" +
      "</div>" +
      '<div class="card quiz-cta">' +
      '<div class="card-label">الجزء العملي</div>' +
      '<p class="prof-lead">' + n(ex.practical.length) + " أسئلة عملية. كل سؤال وراه إجابته النموذجية بالخطوات والقيد.</p>" +
      '<a class="btn block ghost" href="' + base + '/practical">ابدأ العملي</a>' +
      "</div>" +
      siteFooter() +
      "</div>";
    document.title = docTitle(ex.title);
    window.scrollTo(0, 0);
  }

  function renderExamTheory(slug, std, ex, raw) {
    var qs = ex.theory, total = qs.length, scope = "exam";
    var base = "#/s/" + slug + "/exam/theory";
    var backHref = "#/s/" + slug + "/exam";
    var barTitle = "الجزء النظري";

    if (raw === "summary") {
      renderRunSummary({ slug: slug, scope: scope, total: total, base: base,
        backHref: backHref, backLabel: "الامتحان", doneHref: backHref, doneLabel: "رجوع للامتحان",
        barTitle: barTitle, docTitle: ex.title + " · نظري" });
      return;
    }

    var i;
    if (raw == null) {
      i = total - 1;
      for (var j = 0; j < total; j++) {
        if (!progRead().a[qKey(slug, scope, j)]) { i = j; break; }
      }
    } else {
      i = Number(raw);
      if (isNaN(i) || i < 0) i = 0;
      if (i > total - 1) i = total - 1;
    }

    var s = tally(slug, scope, total);
    runShell({
      backHref: backHref, backLabel: "الامتحان", barTitle: barTitle,
      docTitle: ex.title + " · نظري",
      body: runHeadHtml(ex.title, "سؤال " + n(i + 1) + " من " + n(total), i + 1, total,
        slug + "|" + scope + "|" + total) +
        oneQuestionHtml(slug, scope, i, qs[i]) +
        (i === total - 1
          ? '<div class="qnav"><span class="btn-spacer"></span><a class="btn" href="' + base + '/summary">شوف نتيجتك</a></div>'
          : runNav(base, i, total, "شوف نتيجتك"))
    });
  }

  function renderExamPractical(slug, std, ex, raw) {
    var total = ex.practical.length;
    var base = "#/s/" + slug + "/exam/practical";
    var i = raw == null ? 0 : Number(raw);
    if (isNaN(i) || i < 0) i = 0;
    if (i > total - 1) i = total - 1;
    runShell({
      backHref: "#/s/" + slug + "/exam", backLabel: "الامتحان", barTitle: "الجزء العملي",
      docTitle: ex.title + " · عملي",
      body: runHeadHtml(ex.title, "سؤال عملي " + n(i + 1) + " من " + n(total), i + 1, total, null) +
        '<div class="card">' + practicalHtml(ex.practical[i]) + "</div>" +
        '<div class="qnav">' +
        (i > 0 ? '<a class="btn ghost" href="' + base + "/" + (i - 1) + '">السابق</a>' : '<span class="btn-spacer"></span>') +
        (i < total - 1
          ? '<a class="btn" href="' + base + "/" + (i + 1) + '">السؤال اللي بعده</a>'
          : '<a class="btn" href="#/s/' + slug + '/exam">خلصت العملي</a>') +
        "</div>"
    });
  }

  /* ---------- الأحداث ---------- */

  document.addEventListener("click", function (e) {
    var opt = e.target.closest ? e.target.closest(".opt") : null;
    if (opt) {
      var box = opt.parentNode;
      var picked = Number(opt.getAttribute("data-i"));
      var correct = Number(box.getAttribute("data-a"));
      applyChoice(box, picked);
      var q = box.closest ? box.closest(".q") : null;
      var k = q ? q.getAttribute("data-k") : null;
      if (k) recordChoice(k, picked, correct);
      return;
    }

    var pt = e.target.closest ? e.target.closest("[data-para]") : null;
    if (pt) {
      var item = pt.closest ? pt.closest(".para-item") : null;
      if (item) {
        var open = item.classList.toggle("open");
        pt.setAttribute("aria-expanded", open ? "true" : "false");
      }
      return;
    }

    var jump = e.target.closest ? e.target.closest("[data-jump]") : null;
    if (jump) {
      var sec = document.getElementById("sec-" + jump.getAttribute("data-jump"));
      if (sec) {
        var y = sec.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top: y < 0 ? 0 : y, behavior: "smooth" });
        var chips = app.querySelectorAll(".toc-chip");
        for (var ci = 0; ci < chips.length; ci++) chips[ci].classList.remove("on");
        jump.classList.add("on");
      }
      return;
    }

    var peek = e.target.closest ? e.target.closest("[data-peek]") : null;
    if (peek) {
      var qc = peek.closest(".qcard");
      var pbox = qc ? qc.querySelector(".opts") : null;
      if (pbox) applyChoice(pbox, -1);
      peek.textContent = "الإجابة ظاهرة تحت";
      return;
    }

    var rb = e.target.closest ? e.target.closest("[data-reset]") : null;
    if (rb) {
      if (rb.getAttribute("data-arm") === "1") {
        resetScope(rb.getAttribute("data-reset"));
        route();
      } else {
        rb.setAttribute("data-arm", "1");
        rb.classList.add("armed");
        rb.textContent = "متأكد؟ اضغط تاني";
      }
      return;
    }

    var ra = e.target.closest ? e.target.closest("[data-resetall]") : null;
    if (ra) {
      if (ra.getAttribute("data-arm") === "1") {
        resetAll();
        flash = "اتصفّر كل التقدم.";
        route();
      } else {
        ra.setAttribute("data-arm", "1");
        ra.classList.add("armed");
        ra.textContent = "متأكد؟ اضغط تاني";
      }
      return;
    }

    var sk = e.target.closest ? e.target.closest("[data-skip]") : null;
    if (sk) {
      progRead().asked = true;
      progWrite();
      route();
      return;
    }

    var ex = e.target.closest ? e.target.closest("[data-export]") : null;
    if (ex) {
      var out = app.querySelector("[data-export-out]");
      if (out) { out.value = progExport(); out.select(); }
      return;
    }

    var cp = e.target.closest ? e.target.closest("[data-copy]") : null;
    if (cp) {
      var box2 = app.querySelector("[data-export-out]");
      if (!box2) return;
      if (!box2.value) box2.value = progExport();
      box2.select();
      var done = false;
      try { done = document.execCommand("copy"); } catch (e1) { done = false; }
      if (!done && navigator.clipboard) {
        navigator.clipboard.writeText(box2.value);
        done = true;
      }
      cp.textContent = done ? "اتنسخ" : "اتحدد، انسخه يدوي";
      return;
    }

    var im = e.target.closest ? e.target.closest("[data-import]") : null;
    if (im) { applyImport(im.getAttribute("data-import")); return; }

    var rev = e.target.closest ? e.target.closest(".reveal") : null;
    if (rev) {
      var ans = rev.nextElementSibling;
      if (ans && ans.classList.contains("answer")) {
        ans.classList.toggle("show");
        rev.textContent = ans.classList.contains("show") ? "اخفي الإجابة" : "أظهر الإجابة";
      }
    }
  });

  function applyChoice(box, picked) {
    var correct = Number(box.getAttribute("data-a"));
    var buttons = box.querySelectorAll(".opt");
    var i, b, j;
    for (i = 0; i < buttons.length; i++) {
      b = buttons[i];
      j = Number(b.getAttribute("data-i"));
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
  }

  /* أول إجابة هي اللي بتتحسب؛ التعديل بعد كده بيغير العرض بس */
  function recordChoice(key, picked, correct) {
    var g = progRead();
    var r = g.a[key];
    if (!r) g.a[key] = { pick: picked, ok: picked === correct, tries: 1 };
    else { r.pick = picked; r.tries = (r.tries || 1) + 1; }
    progWrite();
    refreshStrips();
  }

  function hydrateAnswers() {
    var g = progRead();
    var qs = app.querySelectorAll(".q[data-k]"), i, r, box;
    for (i = 0; i < qs.length; i++) {
      r = g.a[qs[i].getAttribute("data-k")];
      box = qs[i].querySelector(".opts");
      if (r && box) applyChoice(box, r.pick);
    }
  }

  function resetScope(spec) {
    var g = progRead(), pre = spec + "|", keys = Object.keys(g.a), i;
    for (i = 0; i < keys.length; i++) if (keys[i].indexOf(pre) === 0) delete g.a[keys[i]];
    progWrite();
  }

  function resetAll() {
    var g = progRead();
    g.a = {};
    progWrite();
  }

  /* ---------- كود النقل بين الأجهزة ----------
     AF1.<base64url(JSON)>   وJSON = {v:1, n:الاسم, s:{"ias2|t1":"2111/0111"}}
     الأرقام اختياراته في كل سؤال، والحرف اللي بعد الشرطة 1 = صح و0 = غلط،
     وx معناها سؤال لسه ما اتجاوبش. */

  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

  function b64u(str) {
    var bytes = [], i, c, out = "", b1, b2, b3;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 128) bytes.push(c);
      else if (c < 2048) bytes.push(192 | (c >> 6), 128 | (c & 63));
      else bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    for (i = 0; i < bytes.length; i += 3) {
      b1 = bytes[i]; b2 = bytes[i + 1]; b3 = bytes[i + 2];
      out += B64.charAt(b1 >> 2);
      out += B64.charAt(((b1 & 3) << 4) | ((b2 || 0) >> 4));
      out += (i + 1 < bytes.length) ? B64.charAt(((b2 & 15) << 2) | ((b3 || 0) >> 6)) : "";
      out += (i + 2 < bytes.length) ? B64.charAt(b3 & 63) : "";
    }
    return out.replace(/\+/g, "-").replace(/\//g, "_");
  }

  function unb64u(s) {
    var str = s.replace(/-/g, "+").replace(/_/g, "/"), bin = "", buf = 0, bits = 0, i, idx, res = "", j = 0, c1, c2, c3;
    for (i = 0; i < str.length; i++) {
      idx = B64.indexOf(str.charAt(i));
      if (idx < 0) continue;
      buf = (buf << 6) | idx;
      bits += 6;
      if (bits >= 8) { bits -= 8; bin += String.fromCharCode((buf >> bits) & 255); }
    }
    while (j < bin.length) {
      c1 = bin.charCodeAt(j++);
      if (c1 < 128) res += String.fromCharCode(c1);
      else if (c1 > 191 && c1 < 224) { c2 = bin.charCodeAt(j++); res += String.fromCharCode(((c1 & 31) << 6) | (c2 & 63)); }
      else { c2 = bin.charCodeAt(j++); c3 = bin.charCodeAt(j++); res += String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63)); }
    }
    return res;
  }

  function progExport() {
    var g = progRead();
    var groups = {};
    Object.keys(g.a).forEach(function (k) {
      var p = k.split("|");
      if (p.length !== 3) return;
      var scope = p[0] + "|" + p[1];
      if (!groups[scope]) groups[scope] = {};
      groups[scope][Number(p[2])] = g.a[k];
    });
    var out = {};
    Object.keys(groups).forEach(function (scope) {
      var m = groups[scope], max = -1, picks = "", oks = "", i, r;
      Object.keys(m).forEach(function (x) { max = Math.max(max, Number(x)); });
      for (i = 0; i <= max; i++) {
        r = m[i];
        picks += r ? String(r.pick) : "x";
        oks += r ? (r.ok ? "1" : "0") : "x";
      }
      out[scope] = picks + "/" + oks;
    });
    return "AF1." + b64u(JSON.stringify({ v: 1, n: g.name, s: out }));
  }

  function progDecode(str) {
    var raw = String(str || "").replace(/\s+/g, "");
    if (raw.indexOf("AF1.") !== 0) return null;
    var obj = null;
    try { obj = JSON.parse(unb64u(raw.slice(4))); } catch (e) { return null; }
    if (!obj || obj.v !== 1 || !obj.s || typeof obj.s !== "object") return null;
    var answers = {};
    Object.keys(obj.s).forEach(function (scope) {
      var pair = String(obj.s[scope]).split("/");
      if (pair.length !== 2) return;
      var picks = pair[0], oks = pair[1], i, pc;
      for (i = 0; i < picks.length; i++) {
        pc = picks.charAt(i);
        if (pc === "x" || pc === "") continue;
        answers[scope + "|" + i] = { pick: Number(pc), ok: oks.charAt(i) === "1", tries: 1 };
      }
    });
    return { name: typeof obj.n === "string" ? obj.n.slice(0, 40) : "", a: answers };
  }

  function applyImport(mode) {
    var el = app.querySelector("[data-import-in]");
    var data = el ? progDecode(el.value) : null;
    if (!data) { flash = "الكود مش مقروء. اتأكد إنك نسخته كامل من غير زيادة."; route(); return; }
    var g = progRead();
    var cnt = Object.keys(data.a).length;
    if (mode === "replace") {
      g.a = data.a;
      if (data.name) g.name = data.name;
      flash = "اتستبدل التقدم بـ " + n(cnt) + " إجابة.";
    } else {
      Object.keys(data.a).forEach(function (k) { if (!g.a[k]) g.a[k] = data.a[k]; });
      if (!g.name && data.name) g.name = data.name;
      flash = "اتضاف " + n(cnt) + " إجابة من الكود (اللي عندك فضل زي ما هو).";
    }
    g.asked = true;
    progWrite();
    route();
  }

  document.addEventListener("submit", function (e) {
    var f = e.target.closest ? e.target.closest("[data-prof]") : null;
    if (!f) return;
    e.preventDefault();
    var inp = f.querySelector(".prof-input");
    var v = inp ? String(inp.value || "").replace(/\s+/g, " ").trim().slice(0, 40) : "";
    var g = progRead();
    if (v) g.name = v;
    g.asked = true;
    progWrite();
    route();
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
      if (parts[2] === "t" && parts[3]) {
        if (parts[4] === "q") renderQuiz(parts[1], parts[3], parts[5]);
        else renderTopic(parts[1], parts[3]);
      } else if (parts[2] === "exam") {
        renderExam(parts[1], parts[3], parts[4]);
      } else renderStandard(parts[1]);
    } else if (parts[0] === "p") {
      renderProgress();
    } else {
      renderHome();
    }
    /* كل صفحة بترسم زر الوضع من جديد، فبنظبط حالته بعد الرسم */
    applyTheme(themeNow(), false);
    /* والإجابات اللي اتجاوبت قبل كده بترجع زي ما هي */
    hydrateAnswers();
  }

  /* التنقل بين الصفحات بيعيد قراءة المحفوظ، عشان لو اتغير في تاب تاني */
  window.addEventListener("hashchange", function () {
    if (storeOk) { prog = null; progRead(); }
    route();
  });
  route();
})();
