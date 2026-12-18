/* افهم معايير — المحرك
   راوتر بسيط على الهاش + رسم الصفحات من البيانات. مفيش أي اعتماد على شبكة. */

(function () {
  "use strict";

  var P = window.PLATFORM;
  var app = document.getElementById("app");

  /* ---------- اللغة ----------
     عربي افتراضي. الإنجليزي بيحوّل اتجاه الصفحة لـ LTR.
     الواجهة من STR، والمحتوى من طبقة بيانات موازية: window.CONTENT_EN
     (data-*-en.js) بنفس مفاتيح النسخة العربية بالحرف. مفيش نص عربي في وضع
     الإنجليزية خالص، والفحص في check-content.js بيفشل لو مفتاح ناقص. */

  var LANG_KEY = "afham-lang";
  var LANG = "ar";
  try { if (localStorage.getItem(LANG_KEY) === "en") LANG = "en"; } catch (e) {}

  var STR = {
    brand: { ar: "افهم معايير", en: "Afham Maayir" },
    nav_standards: { ar: "المعايير", en: "Standards" },
    nav_progress: { ar: "تقدمك", en: "Your progress" },
    nav_topics: { ar: "الموضوعات", en: "Topics" },
    nav_progress_short: { ar: "تقدمك", en: "Progress" },
    social_linkedin: { ar: "لينكدإن", en: "LinkedIn" },
    social_facebook: { ar: "فيسبوك", en: "Facebook" },
    social_whatsapp: { ar: "واتساب", en: "WhatsApp" },
    social_email: { ar: "البريد الإلكتروني", en: "Email" },
    hello: { ar: "أهلًا", en: "Welcome" },
    hello_name_ar: { ar: "أهلًا يا {name}", en: "Hi, {name}" },
    hello_name: { ar: "أهلًا، {name}", en: "Hi, {name}" },
    lang_label: { ar: "اللغة", en: "Language" },
    theme_dark: { ar: "الوضع الليلي", en: "Dark mode" },
    theme_switch_dark: { ar: "الوضع الليلي — اضغط للوضع النهاري", en: "Dark mode — switch to light" },
    theme_switch_light: { ar: "الوضع النهاري — اضغط للوضع الليلي", en: "Light mode — switch to dark" },
    sec_ready: { ar: "المعايير المتاحة", en: "Available standards" },
    sec_soon: { ar: "اللي جاي بالترتيب", en: "Coming next" },
    pill_ready_n: { ar: "{n} موضوعات · جاهز", en: "{n} topics · ready" },
    pill_ready: { ar: "جاهز", en: "Ready" },
    pill_soon: { ar: "قادم", en: "Soon" },
    sec_topics: { ar: "الموضوعات", en: "Topics" },
    q_chip: { ar: "الأسئلة", en: "Questions" },
    q_aria: { ar: "أسئلة الموضوع", en: "Topic questions" },
    answered_of: { ar: "جاوبت {a} من {b} سؤال", en: "Answered {a} of {b} questions" },
    answered_acc: { ar: "جاوبت {a} من {b} سؤال · دقة {p}", en: "Answered {a} of {b} questions · accuracy {p}" },
    not_started: { ar: "لسه ما بدأتش · {n} سؤال", en: "Not started yet · {n} questions" },
    not_answered: { ar: "لسه ما جاوبتش · {n} سؤال", en: "Not answered yet · {n} questions" },
    right_n: { ar: "{n} صح", en: "{n} right" },
    acc_line: { ar: "دقة الإجابات <b>{p}</b> · {r} صح من {a}", en: "Accuracy <b>{p}</b> · {r} right of {a}" },
    prog_title: { ar: "تقدمك", en: "Your progress" },
    prog_step: { ar: "البروفايل", en: "Profile" },
    prog_hook: { ar: "كل إجابة بتتحفظ في المتصفح ده، وبترجع زي ما هي لما تفتح تاني.", en: "Every answer is saved in this browser and comes back when you open the page again." },
    prog_hello_ar: { ar: "أهلًا يا {name}، ", en: "Hi {name}, " },
    prog_hello: { ar: "أهلًا بيك، ", en: "Welcome back. " },
    row_topic: { ar: "الموضوع {n} — {title}", en: "Topic {n} — {title}" },
    row_exam: { ar: "الامتحان الكامل", en: "Full exam" },
    row_notstarted: { ar: "لسه ما بدأتش", en: "Not started yet" },
    row_reset: { ar: "صفّر", en: "Reset" },
    empty_no_answers: { ar: "لسه ما جاوبتش على أي سؤال", en: "No answers yet" },
    weak_label: { ar: "أضعف المواضيع", en: "Weakest topics" },
    weak_acc: { ar: "دقة {p} · {n} سؤال", en: "Accuracy {p} · {n} questions" },
    warn_store: { ar: "المتصفح مش بيسمح بالحفظ هنا، فالتقدم هيفضل في الجلسة دي بس وهيتصفر لما تقفل الصفحة.", en: "This browser blocks saving here, so your progress stays in this session only and resets when you close the page." },
    reset_label: { ar: "تصفير", en: "Reset" },
    reset_all: { ar: "صفّر كل التقدم", en: "Reset all progress" },
    reset_fine: { ar: "النتيجة بتحسب أول إجابة اخترتها في كل سؤال، مش آخر واحدة، عشان الغرض يبان. تصفير أي موضوع بيمسح إجاباته بس ويسيب باقي التقدم.", en: "Scoring counts the first answer you picked for each question, not the last, so the purpose shows. Resetting a topic deletes its answers and leaves the rest of your progress alone." },
    prof_label: { ar: "بروفايلك", en: "Your profile" },
    prof_lead: { ar: "اكتب اسمك مرة واحدة. المنصة بتحفظ تقدمك في المتصفح ده وتوريك نتيجتك في كل موضوع.", en: "Write your name once. The site saves your progress in this browser and shows your score in every topic." },
    prof_ph_name: { ar: "اسمك", en: "Your name" },
    prof_ph_change: { ar: "غيّر الاسم", en: "Change name" },
    prof_save: { ar: "احفظ", en: "Save" },
    prof_start: { ar: "يلا نبدأ", en: "Let's start" },
    prof_skip: { ar: "كمّل من غير اسم", en: "Continue without a name" },
    tr_label: { ar: "نقل التقدم لجهاز تاني", en: "Move progress to another device" },
    tr_lead: { ar: "دي طريقة تنقل نتيجتك لجهاز أو متصفح تاني من غير حساب: بتعمل كود صغير، تنسخه، وتلزقه هناك.", en: "This is how you move your score to another device or browser without an account: make a short code, copy it, paste it there." },
    tr_code_label: { ar: "كود جهازك", en: "Your device code" },
    tr_ph_out: { ar: "اضغط «اعمل كود» عشان يتولد", en: "Press \"Make code\" to generate it" },
    tr_make: { ar: "اعمل كود", en: "Make code" },
    tr_copy: { ar: "انسخ", en: "Copy" },
    tr_import_label: { ar: "استيراد كود من جهاز تاني", en: "Import a code from another device" },
    tr_ph_in: { ar: "الصق الكود هنا", en: "Paste the code here" },
    tr_merge: { ar: "استورد وأدمج", en: "Import and merge" },
    tr_replace: { ar: "استورد واستبدل", en: "Import and replace" },
    tr_fine: { ar: "«أدمج» بتضيف اللي مش موجود عندك وتسيب إجاباتك الحالية زي ما هي. «استبدل» بتمسح تقدمك الحالي وتحط مكانه اللي في الكود.", en: "\"Merge\" adds what you don't have and leaves your current answers alone. \"Replace\" wipes your current progress and puts the code's answers in its place." },
    step_topic: { ar: "{code} · الموضوع {n} من {total}", en: "{code} · Topic {n} of {total}" },
    sec_paras: { ar: "النص الرسمي", en: "Official text" },
    sec_explain_chip: { ar: "الشرح", en: "Explanation" },
    sec_explain: { ar: "الشرح العملي", en: "Practical explanation" },
    sec_entry: { ar: "القيد", en: "Entry" },
    sec_video: { ar: "الحلقة", en: "Episode" },
    sec_reality_chip: { ar: "الأخطاء الشائعة", en: "Common mistakes" },
    sec_reality: { ar: "الأخطاء الشائعة في الشغل", en: "Common mistakes at work" },
    sec_quiz: { ar: "الأسئلة", en: "Questions" },
    entry_empty: { ar: "الموضوع ده مفيهوش قيد لوحده. القيد العملي عليه في السؤال العملي آخر الأسئلة.", en: "This topic has no entry of its own. Its practical entry comes with the last question." },
    practical_q: { ar: "السؤال العملي", en: "Practical question" },
    next_topic: { ar: "الموضوع اللي بعده: {title}", en: "Next topic: {title}" },
    video_missing: { ar: "حلقة «{title}» لسه ما نزلتش. أول ما تنزل هتلاقي مكانها هنا.", en: "The episode for \"{title}\" isn't out yet. It will appear here once it's published." },
    video_watch: { ar: "شوف الحلقة {n} — {name}", en: "Watch episode {n} — {name}" },
    video_sub: { ar: "Google Drive · تفتح في تاب جديد", en: "Google Drive · opens in a new tab" },
    quiz_start: { ar: "ابدأ الأسئلة", en: "Start questions" },
    quiz_cont: { ar: "كمّل الأسئلة", en: "Continue questions" },
    quiz_review: { ar: "راجع الأسئلة", en: "Review questions" },
    quiz_sub: { ar: "{n} أسئلة على الموضوع، وسؤال عملي في الآخر", en: "{n} questions on this topic, plus one practical question" },
    quiz_sub_theory: { ar: "{n} أسئلة على الموضوع", en: "{n} questions on this topic" },
    q_counter: { ar: "سؤال {i} من {total}", en: "Question {i} of {total}" },
    q_counter_pr: { ar: "سؤال عملي {i} من {total}", en: "Practical question {i} of {total}" },
    quiz_bar: { ar: "أسئلة {title}", en: "Questions" },
    btn_prev: { ar: "السابق", en: "Previous" },
    btn_next: { ar: "السؤال اللي بعده", en: "Next question" },
    btn_result: { ar: "شوف نتيجتك", en: "See your result" },
    peek: { ar: "وريني الإجابة", en: "Show the answer" },
    peek_done: { ar: "الإجابة ظاهرة تحت", en: "Answer shown below" },
    reveal_show: { ar: "أظهر الإجابة", en: "Show answer" },
    reveal_hide: { ar: "اخفي الإجابة", en: "Hide answer" },
    verdict_ok: { ar: "صح.", en: "Correct." },
    verdict_no: { ar: "الإجابة الصح: {l}.", en: "Correct answer: {l}." },
    sum_label: { ar: "النتيجة", en: "Result" },
    sum_none: { ar: "لسه ما جاوبتش على حاجة", en: "Nothing answered yet" },
    sum_80: { ar: "الموضوع ده مظبوط معاك", en: "You've got this topic" },
    sum_50: { ar: "كويس، وفيه نقط محتاجة مراجعة", en: "Good, with a few points to review" },
    sum_low: { ar: "الأحسن ترجع للشرح قبل ما تكمل", en: "Better to go back to the explanation first" },
    sum_acc: { ar: "دقة {p}", en: "Accuracy {p}" },
    sum_answered: { ar: " · جاوبت {a} من {b}", en: " · answered {a} of {b}" },
    sum_again: { ar: "راجع الأسئلة من الأول", en: "Review from the start" },
    back_topic: { ar: "رجوع للموضوع", en: "Back to topic" },
    back_topic_short: { ar: "الموضوع", en: "Topic" },
    back_exam: { ar: "الامتحان", en: "Exam" },
    back_exam_long: { ar: "رجوع للامتحان", en: "Back to the exam" },
    exam_step: { ar: "{code} · امتحان كامل", en: "{code} · Full exam" },
    exam_instr: { ar: "تعليمات", en: "Instructions" },
    exam_theory: { ar: "الجزء النظري", en: "Theory part" },
    exam_practical: { ar: "الجزء العملي", en: "Practical part" },
    exam_theory_sub: { ar: "{n} سؤال، سؤال ورا سؤال", en: "{n} questions, one at a time" },
    exam_start_theory: { ar: "ابدأ النظري", en: "Start theory" },
    exam_cont_theory: { ar: "كمّل النظري", en: "Continue theory" },
    exam_rev_theory: { ar: "راجع النظري", en: "Review theory" },
    exam_practical_lead: { ar: "{n} أسئلة عملية. كل سؤال وراه إجابته النموذجية بالخطوات والقيد.", en: "{n} practical questions. Each comes with its model answer, steps and entry." },
    exam_start_practical: { ar: "ابدأ العملي", en: "Start practical" },
    exam_done_practical: { ar: "خلصت العملي", en: "Finish practical" },
    flash_reset_all: { ar: "اتصفّر كل التقدم.", en: "All progress reset." },
    flash_copy_ok: { ar: "اتنسخ", en: "Copied" },
    flash_copy_manual: { ar: "اتحدد، انسخه يدوي", en: "Selected, copy manually" },
    flash_bad_code: { ar: "الكود مش مقروء. اتأكد إنك نسخته كامل من غير زيادة.", en: "That code can't be read. Make sure you copied all of it." },
    flash_replaced: { ar: "اتستبدل التقدم بـ {n} إجابة.", en: "Progress replaced with {n} answers." },
    flash_merged: { ar: "اتضاف {n} إجابة من الكود (اللي عندك فضل زي ما هو).", en: "Added {n} answers from the code (your own stayed as they are)." },
    armed: { ar: "متأكد؟ اضغط تاني", en: "Sure? Tap again" },
    tab_progress: { ar: "تقدمك", en: "Your progress" },
    tab_exam: { ar: "امتحان {code}", en: "{code} exam" },
    tab_theory: { ar: "امتحان {code} · نظري", en: "{code} exam · Theory" },
    tab_practical: { ar: "امتحان {code} · عملي", en: "{code} exam · Practical" },
    tab_quiz: { ar: "{code} · أسئلة", en: "{code} · Questions" },
    real_problems: { ar: "مشاكل بتتكرر", en: "Recurring problems" },
    real_judge: { ar: "قرارات محتاجة اجتهاد", en: "Judgement calls" },
    real_mismatch: { ar: "لما الواقع مش زي الكتاب", en: "When reality differs from the book" },
    page_n: { ar: "صفحة {n}", en: "page {n}" },
    source_link: { ar: "المصدر", en: "Source" },
    practical_short: { ar: "عملي", en: "Practical" }
  };

  function L(k, v) {
    var e = STR[k];
    var out = e ? (e[LANG] || e.ar) : k;
    if (v) for (var p in v) out = out.split("{" + p + "}").join(v[p]);
    return out;
  }
  function isEn() { return LANG === "en"; }

  function applyLang() {
    document.documentElement.lang = isEn() ? "en" : "ar";
    document.documentElement.dir = isEn() ? "ltr" : "rtl";
  }

  function setLang(v) {
    LANG = v === "en" ? "en" : "ar";
    try { localStorage.setItem(LANG_KEY, LANG); } catch (e) {}
    applyLang();
    route();
  }

  function langToggleHtml() {
    return '<div class="lang-toggle" role="group" aria-label="' + L("lang_label") + '">' +
      '<button type="button" class="lt-btn' + (isEn() ? "" : " on") + '" data-lang="ar" lang="ar" title="' +
        (isEn() ? "Arabic" : "عربي") + '">' + (isEn() ? "AR" : "ع") + "</button>" +
      '<button type="button" class="lt-btn' + (isEn() ? " on" : "") + '" data-lang="en" lang="en" title="English">EN</button>' +
      "</div>";
  }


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

  function letters(i) {
    if (isEn()) return ["A", "B", "C", "D", "E", "F"][i] || String(i + 1);
    return ["أ", "ب", "ج", "د", "هـ", "و"][i] || String(i + 1);
  }

  function stdBySlug(slug) {
    for (var i = 0; i < P.standards.length; i++) if (P.standards[i].slug === slug) return P.standards[i];
    return null;
  }

  /* المحتوى بيتسجل لوحده عن كارت المعيار: إضافة معيار = كارت + registerStandard */
  /* المحتوى بيتبدل باللغة: نفس الشكل بالحرف، طبقة إنجليزية موازية */
  function contentFor(slug) {
    if (isEn() && window.CONTENT_EN && window.CONTENT_EN[slug]) return window.CONTENT_EN[slug];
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
        ? L("answered_of", { a: n(ts.ans), b: n(ts.total) })
        : emptyTxt) + "</span></div>" +
      barHtml(has ? ts.cover : null) +
      (has ? '<div class="acc-line">' +
        L("acc_line", { p: n(ts.pct + "%"), r: n(ts.right), a: n(ts.ans) }) + "</div>" : "");
  }

  function stdProgInner(slug) {
    var s = stdTally(slug);
    var txt = s.ans
      ? L("answered_acc", { a: n(s.ans), b: n(s.total), p: n(s.pct + "%") })
      : L("not_started", { n: n(s.total) });
    return progBlock(s.ans ? s.cover : null, txt);
  }

  function scopeProgInner(slug, scope, total) {
    var s = tally(slug, scope, total);
    var txt = s.ans
      ? L("answered_acc", { a: n(s.ans), b: n(s.total), p: n(s.pct + "%") })
      : L("not_answered", { n: n(s.total) });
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
      sc[i].innerHTML = L("right_n", { n: n(tally(p[0], p[1], Number(p[2])).right) });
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
    if (!g.name) return L("hello");
    if (!isEn() && /[\u0600-\u06FF]/.test(g.name)) return L("hello_name_ar", { name: esc(g.name) });
    return L("hello_name", { name: '<span class="latin">' + esc(g.name) + "</span>" });
  }

  /* أيقونات التواصل: منقولة بالحرف من فوتر تطبيق عمالي */
  var SOCIAL_ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.6 10.4V17"/><path d="M7.6 7.5v.01"/><path d="M11.6 17v-6.6"/><path d="M11.6 13.2a2.6 2.6 0 0 1 5.2 0V17"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M15.6 8.2h-1.1a2.2 2.2 0 0 0-2.2 2.2V17"/><path d="M9.9 12.2h4.6"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3.6 20.5l1.4-4.3A8.4 8.4 0 1 1 20.5 11.7z"/><path d="M9.5 9.2a5.1 5.1 0 0 0 5.2 5.1"/><path d="M9.5 9.2l1.5-.5.8 1.6-1.1.9"/><path d="M14.7 14.3l-.5 1.5-1.6-.8.9-1.1"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.8 7.4 8.2 5.8 8.2-5.8"/></svg>'
  };
  function socialTitle(k) { return L("social_" + k); }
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
      links += '<a href="' + href + '" title="' + socialTitle(k) + '" aria-label="' + socialTitle(k) +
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
      : '<p class="prof-lead">' + L("prof_lead") + "</p>";
    return '<div class="card prof">' +
      '<div class="card-label">' + L("prof_label") + "</div>" +
      lead +
      '<form class="prof-form" data-prof="1">' +
      (g.name ? '<span class="prof-name">' + esc(g.name) + "</span>" : "") +
      '<input class="prof-input" type="text" name="name" maxlength="40" ' +
      'placeholder="' + (g.name ? L("prof_ph_change") : L("prof_ph_name")) + '" ' +
      'autocomplete="name" aria-label="' + L("prof_ph_name") + '">' +
      '<button class="btn" type="submit">' + (g.name ? L("prof_save") : L("prof_start")) + "</button>" +
      "</form>" +
      (firstRun && !g.name ? '<button class="linkbtn" type="button" data-skip="1">' + L("prof_skip") + "</button>" : "") +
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
      '<span class="p-meta">' + L("page_n", { n: p.page }) + "</span>" +
      '<span class="p-chev" aria-hidden="true"></span>' +
      "</button>" +
      '<a class="p-link" href="' + paraPdf(p.ref) + "#page=" + p.page + '" target="_blank" rel="noopener">' + L("source_link") + "</a>" +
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
      '<div class="q-head"><span class="q-num">' + L("practical_short") + '</span><div class="q-text">' + t(p.q) + "</div></div>" +
      '<button class="reveal" type="button">' + L("reveal_show") + "</button>" +
      '<div class="answer">' +
      (p.steps ? '<ol class="steps">' + p.steps.map(function (s) { return "<li>" + t(s) + "</li>"; }).join("") + "</ol>" : "") +
      entriesHtml(p.entries) +
      (p.note ? '<div class="odoo-note">' + t(p.note) + "</div>" : "") +
      "</div></div>";
  }

  /* زر الوضع: واحد في الشريط العلوي، وواحد في هيدر الرئيسية */
  /* اسم المعيار في عنوان التاب: رقمه واسمه المختصر (navAr) — نفس قاعدة الشريط
     اللاصق، عشان التاب يبقى قصير ومميز مهما كان اسم المعيار طويل. */
  function stdTitle(std) { return std.code + " · " + (isEn() ? (std.navEn || std.en) : (std.navAr || std.ar)); }

  /* عنوان التاب: اسم المنصة الأول (يمين في RTL) وبعده اسم الصفحة.
     المكان الوحيد اللي بيتبني فيه العنوان — ممنوع تكرار الترتيب في مكان تاني. */
  function docTitle(page) { return page ? L("brand") + " — " + page : L("brand"); }

  /* عنوان الشريط: رقم المعيار واسمه. الاسم الكامل على الشاشات الواسعة،
     والاسم المختصر (navAr) على الموبايل عشان ما يتقطعش بنقط. */
  function titleHtml(std) {
    var full = esc(std.code) + " · " + esc(isEn() ? std.en : std.ar);
    var short = isEn() ? esc(std.navEn || std.en)
                       : esc(std.code) + " · " + esc(std.navAr || std.ar);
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
    return '<button class="theme-toggle" type="button" role="switch" aria-checked="true" aria-label="' + L("theme_dark") + '" title="' + L("theme_switch_dark") + '">' +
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
        ? (done ? "✓ " : "") + L("answered_of", { a: n(ts.ans), b: n(ts.total) }) + " · " +
          L("right_n", { n: n(ts.right) })
        : L("row_notstarted")) + "</span></div>" +
      barHtml(ts.ans ? ts.cover : null) +
      '<button class="linkbtn" type="button" data-reset="' + esc(slug + "|" + scope) + '">' + L("row_reset") + '</button>' +
      "</div>";
  }

  function transferCard() {
    return '<div class="card">' +
      '<div class="card-label">' + L("tr_label") + "</div>" +
      '<p class="prof-lead">' + L("tr_lead") + "</p>" +
      '<div class="sub-label"><span class="dot"></span>' + L("tr_code_label") + "</div>" +
      '<textarea class="code-box" rows="3" readonly data-export-out placeholder="' + L("tr_ph_out") + '"></textarea>' +
      '<div class="btn-row"><button class="btn" type="button" data-export="1">' + L("tr_make") + "</button>" +
      '<button class="btn ghost" type="button" data-copy="1">' + L("tr_copy") + "</button></div>" +
      '<div class="sub-label"><span class="dot warn"></span>' + L("tr_import_label") + "</div>" +
      '<textarea class="code-box" rows="3" data-import-in placeholder="' + L("tr_ph_in") + '"></textarea>' +
      '<div class="btn-row"><button class="btn ghost" type="button" data-import="merge">' + L("tr_merge") + "</button>" +
      '<button class="btn ghost" type="button" data-import="replace">' + L("tr_replace") + "</button></div>" +
      '<p class="fine">' + L("tr_fine") + "</p>" +
      "</div>";
  }

  function renderProgress() {
    var g = progRead();
    var ready = P.standards.filter(function (s) { return s.status === "ready"; });

    var blocks = ready.map(function (std) {
      var c = contentFor(std.slug);
      var s = stdTally(std.slug);
      var rows = c.topics.map(function (tp) {
        return progRow(std.slug, "t" + tp.n, L("row_topic", { n: tp.n, title: tp.title }),
          tally(std.slug, "t" + tp.n, tp.quiz.theory.length));
      }).join("");
      if (c.exam) {
        rows += progRow(std.slug, "exam", L("row_exam"), tally(std.slug, "exam", c.exam.theory.length));
      }
      return '<div class="card prog-card">' +
        '<div class="card-label">' + esc(std.code) + " — " + esc(isEn() ? std.en : std.ar) + "</div>" +
        progressBlock(s, L("empty_no_answers")) +
        '<div class="prog-rows">' + rows + "</div></div>";
    }).join("");

    var startedAll = ready.reduce(function (a, st) { return a + startedCount(st.slug); }, 0);
    var weak = startedAll >= 2 ? weakList(3) : [];
    var weakHtml = weak.length
      ? '<div class="card"><div class="card-label">' + L("weak_label") + "</div>" +
        '<div class="weak-list">' + weak.map(function (w) {
          return '<a class="weak-row" href="#/s/' + w.slug + "/t/" + w.num + '">' +
            '<span class="weak-name">' + esc(w.code) + " · " + esc(w.title) + "</span>" +
            '<span class="weak-num">' + L("weak_acc", { p: n(w.s.pct + "%"), n: n(w.s.ans) }) + "</span></a>";
        }).join("") + "</div></div>"
      : "";

    var warn = storeOk ? "" :
      '<div class="card warn-card">' + L("warn_store") + "</div>";

    var msg = flash ? '<div class="flash">' + flash + "</div>" : "";
    flash = "";

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      backBtn("#/", L("nav_standards")) +
      '<span class="topbar-title">' + L("nav_progress_short") + "</span>" +
      langToggleHtml() +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="t-head">' +
      '<div class="step">' + L("prog_step") + "</div>" +
      "<h1>" + L("prog_title") + "</h1>" +
      '<div class="hook">' +
        (!isEn() && /[\u0600-\u06FF]/.test(g.name) ? L("prog_hello_ar", { name: esc(g.name) }) : L("prog_hello")) +
        L("prog_hook") + "</div>" +
      "</div>" +
      msg + warn +
      nameCard(false) +
      weakHtml +
      blocks +
      transferCard() +
      '<div class="card"><div class="card-label">' + L("reset_label") + "</div>" +
      '<button class="btn danger" type="button" data-resetall="1">' + L("reset_all") + "</button>" +
      '<p class="fine">' + L("reset_fine") + "</p>" +
      "</div>" +
      siteFooter() +
      "</div>";

    document.title = docTitle(L("tab_progress"));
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
        (isReady ? (s.episodes ? L("pill_ready_n", { n: s.episodes }) : L("pill_ready")) : L("pill_soon")) + "</span>" +
        "</div>" +
        '<div class="std-ar">' + esc(isEn() ? s.en : s.ar) + "</div>" +
        (isEn() ? "" : '<div class="std-en">' + esc(s.en) + "</div>") +
        (isReady ? '<div class="std-prog" data-live="' + esc(s.slug + "|std") + '">' +
          stdProgInner(s.slug) + "</div>" : "");
      return isReady
        ? '<a class="std ready" href="#/s/' + s.slug + '">' + inner + "</a>"
        : '<div class="std soon">' + inner + "</div>";
    }

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in tb-3">' +
      '<div class="tb-side tb-right"><span class="topbar-hello">' + helloText() + "</span></div>" +
      '<a class="brand-mark" href="#/">' + esc(L("brand")) + "</a>" +
      '<div class="tb-side tb-left">' +
      '<a class="hello-link" href="#/p">' + L("nav_progress_short") + "</a>" +
      langToggleHtml() +
      themeToggleHtml() +
      "</div>" +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="section-label">' + L("sec_ready") + "</div>" +
      '<div class="std-list">' + ready.map(card).join("") + "</div>" +
      '<div class="section-label">' + L("sec_soon") + "</div>" +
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
        '<a class="tc-quiz" href="#/s/' + slug + "/t/" + tp.n + '/q" aria-label="' + L("q_aria") + '">' +
        '<span class="tc-q-label">' + L("q_chip") + "</span>" +
        '<span class="tc-q-num">' + (st.ans ? n(st.right + "/" + st.total) : n(st.total)) + "</span></a>" +
        "</div>";
    }).join("");

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in">' +
      backBtn("#/", L("nav_standards")) +
      '<span class="topbar-title">' + titleHtml(std) + "</span>" +
      langToggleHtml() +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap">' +
      '<div class="section-label">' + L("sec_topics") + "</div>" +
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
    var list = asList(tp.episode).filter(function (e) { return e && e.video; });
    if (!list.length) return "";
    return list.map(function (e) {
      return '<a class="video-btn" href="' + videoUrl(e.video) + '" target="_blank" rel="noopener">' +
        '<span class="play">▶</span>' +
        "<span><span class=\"v-txt\">" + L("video_watch", { n: e.n, name: esc(e.name) }) + "</span>" +
        '<span class="v-sub">' + L("video_sub") + "</span></span></a>";
    }).join("");
  }

  function realityCardHtml(r) {
    return '<div class="card">' +
      '<div class="sub-label"><span class="dot bad"></span>' + L("real_problems") + "</div>" + itemsHtml(r.problems) +
      '<div class="sub-label"><span class="dot warn"></span>' + L("real_judge") + "</div>" + itemsHtml(r.judgements) +
      '<div class="sub-label"><span class="dot ok"></span>' + L("real_mismatch") + "</div>" + itemsHtml(r.mismatches) +
      (r.odoo ? '<div class="odoo-note"><b>Odoo:</b> ' + t(r.odoo) + "</div>" : "") +
      "</div>";
  }

  function quizCtaHtml(slug, tp) {
    var qs = tp.quiz.theory;
    var s = tally(slug, "t" + tp.n, qs.length);
    var href = "#/s/" + slug + "/t/" + tp.n + "/q";
    var label = s.ans === 0 ? L("quiz_start") : (s.ans < s.total ? L("quiz_cont") : L("quiz_review"));
    var hasPractical = practList(tp).length > 0;
    var sub = hasPractical ? L("quiz_sub", { n: n(s.total) }) : L("quiz_sub_theory", { n: n(s.total) });
    return '<div class="card quiz-cta">' +
      progressBlock(s, sub) +
      '<a class="btn block" href="' + href + '">' + esc(label) + "</a>" +
      "</div>";
  }

  /* الشرح العملي: كل فكرة في كارت لوحدها بعنوان قصير من كلام الفقرة نفسها.
     العنوان الفاضي (null) معناه الفقرة تفضل مع الكارت اللي قبلها، عشان ما نعملش سكشن سطر واحد. */
  /* كارت الإجابة السريعة: أول حاجة تحت عنوان الموضوع، بيجاوب على الموضوع
     في سطور قبل أي شرح. المحتوى من ملف البيانات، مفيش نص ثابت هنا. */
  function answerCard(tp) {
    if (!tp.answer || !tp.answer.lines || !tp.answer.lines.length) return "";
    return '<div class="card answer-card">' +
      (tp.answer.title ? '<div class="card-label">' + esc(tp.answer.title) + "</div>" : "") +
      '<ul class="answer-list">' + tp.answer.lines.map(function (l) {
        return "<li>" + t(l) + "</li>";
      }).join("") + "</ul></div>";
  }

  function explainCards(tp) {
    var heads = tp.explainHeads || [];
    var secNames = tp.explainSections || [];
    var groups = [];
    tp.explain.forEach(function (p, i) {
      var h = heads[i] || null;
      var sn = secNames[i] || null;
      if (!h && groups.length && !sn) { groups[groups.length - 1].paras.push(p); return; }
      groups.push({ head: h, paras: [p], sec: sn });
    });
    return groups.map(function (g) {
      return (g.sec ? '<div class="ex-section"><span class="ex-section-t">' + esc(g.sec) + "</span></div>" : "") +
        '<div class="card explain ex-sec">' +
        (g.head ? '<div class="ex-head">' + esc(g.head) + "</div>" : "") +
        g.paras.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("") +
        "</div>";
    }).join("");
  }

  /* الأمثلة والقيود والفيديوهات والأسئلة العملية: كل واحدة ممكن تبقى واحدة أو أكتر،
     لأن الموضوع اللي فيه أقسام جواه (زي «قياس المخزون») بيجمع أمثلة وقواعد أكتر من واحدة. */
  function asList(v) {
    if (!v) return [];
    return Array.isArray(v) ? v : [v];
  }

  function calcsHtml(tp) {
    return asList(tp.calc).map(function (c) {
      return '<div class="card">' + calcHtml(c) + "</div>";
    }).join("");
  }

  function practList(tp) {
    return asList(tp.quiz && tp.quiz.practical).filter(function (p) { return p && p.q; });
  }

  function topicSections(slug, tp) {
    var secs = [];
    secs.push({ id: "explain", chip: L("sec_explain_chip"), title: L("sec_explain"),
      /* كارت «الإجابة في سطور» بيقفل الشرح، مش بيفتحه: القارئ بيوصله بعد ما يمشي
         على أقسام المعيار كلها، فيبقى تلخيص مش مقدمة. */
      body: '<div class="ex-wrap">' + explainCards(tp) + calcsHtml(tp) + answerCard(tp) + "</div>" });
    var hasEntries = !!(tp.entries && tp.entries.length);
    var hasPract = practList(tp).length > 0;
    if (hasEntries) {
      var conceptBlocks = (tp.concept || []).map(function (b) {
        return '<div class="card">' + entriesHtml([b]) + "</div>";
      }).join("");
      secs.push({ id: "entry", chip: L("sec_entry"), title: L("sec_entry"),
        body: '<div class="card">' + entriesHtml(tp.entries) + "</div>" + conceptBlocks });
    } else if (hasPract) {
      secs.push({ id: "entry", chip: L("sec_entry"), title: L("sec_entry"),
        body: '<div class="card"><p class="prof-lead">' + L("entry_empty") + "</p>" +
          '<a class="btn ghost" href="#/s/' + slug + "/t/" + tp.n + "/q/" + tp.quiz.theory.length + '">' + L("practical_q") + "</a></div>" });
    }
    var vids = videoHtml(tp);
    if (vids) secs.push({ id: "video", chip: L("sec_video"), title: L("sec_video"), body: vids });
    secs.push({ id: "reality", chip: L("sec_reality_chip"), title: L("sec_reality"),
      body: realityCardHtml(tp.reality) });
    secs.push({ id: "quiz", chip: L("sec_quiz"), title: L("sec_quiz"), body: quizCtaHtml(slug, tp) });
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
    /* ترتيب التابات زي ترتيب الصفحة نفسه من اليمين للشمال: النص الرسمي،
       الشرح، القيد، الحلقة، الأخطاء الشائعة، والأسئلة في الآخر. */
    var toc = '<div class="toc"><div class="toc-in">' +
      secs.filter(function (s) { return s.id !== "quiz"; }).map(function (s) {
        return '<button class="toc-chip" type="button" data-jump="' + s.id + '">' + esc(s.chip) + "</button>";
      }).join("") +
      '<a class="toc-chip go" href="#/s/' + slug + "/t/" + tp.n + '/q">' + L("q_chip") + "</a>" +
      "</div></div>";

    var idx = all.indexOf(tp);
    var next = "";
    if (idx < all.length - 1) {
      var nx = all[idx + 1];
      next = '<a class="next-topic" href="#/s/' + slug + "/t/" + nx.n + '">' +
        '<span class="tnum">' + nx.n + "</span>" +
        '<span><span class="t-title">' + L("next_topic", { title: esc(nx.title) }) + "</span>" +
        '<span class="t-hook">' + esc(nx.hook) + "</span></span></a>";
    }

    app.innerHTML =
      '<div class="topbar"><div class="topbar-in topbar-in-narrow">' +
      backBtn("#/s/" + slug, L("nav_topics")) +
      '<span class="topbar-title">' + titleHtml(std) + "</span>" +
      langToggleHtml() +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap wrap-narrow">' +
      '<div class="t-head">' +
      '<div class="step">' + L("step_topic", { code: esc(std.code), n: tp.n, total: all.length }) + "</div>" +
      "<h1>" + esc(tp.title) + "</h1>" +
      '<div class="hook">' + esc(tp.hook) + "</div>" +
      "</div>" +
      toc +
      secs.map(function (s, i) { return secBlock(s.id, pad2(i + 1), s.title, s.body); }).join("") +
      next +
      (content.exam ? '<a class="exam-card" href="#/s/' + slug + '/exam">' +
      '<div class="ec-label">EXAM</div>' +
      '<div class="ec-title">' + esc(isEn() ? content.exam.title : ("الامتحان الكامل على " + std.code)) + "</div>" +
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
      '<div class="qfoot"><button class="linkbtn" type="button" data-peek="1">' + L("peek") + "</button></div>" +
      "</div>";
  }

  function runNav(base, i, total, lastLabel) {
    var prev = i > 0
      ? '<a class="btn ghost" href="' + base + "/" + (i - 1) + '">' + L("btn_prev") + "</a>"
      : '<span class="btn-spacer"></span>';
    var next;
    if (i < total - 1) next = '<a class="btn" href="' + base + "/" + (i + 1) + '">' + L("btn_next") + "</a>";
    else if (i === total - 1) next = '<a class="btn" href="' + base + "/" + total + '">' + esc(lastLabel || L("btn_result")) + "</a>";
    else next = '<a class="btn" href="' + base + '/summary">' + L("btn_result") + "</a>";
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
      (key ? '<span class="run-score" data-live-score="' + esc(key) + '">' + L("right_n", { n: n(right) }) + "</span>" : "") + "</div>" +
      '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
      '<div class="run-title">' + esc(title) + "</div>" +
      "</div>";
  }

  function runShell(cfg) {
    app.innerHTML =
      '<div class="topbar"><div class="topbar-in topbar-in-narrow">' +
      backBtn(cfg.backHref, cfg.backLabel) +
      '<span class="topbar-title">' + esc(cfg.barTitle) + "</span>" +
      langToggleHtml() +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap wrap-narrow">' + cfg.body + "</div>";
    document.title = docTitle(cfg.docTitle || cfg.barTitle);
    window.scrollTo(0, 0);
  }

  function renderRunSummary(cfg) {
    var s = tally(cfg.slug, cfg.scope, cfg.total);
    var msg = s.pct == null ? L("sum_none")
      : s.pct >= 80 ? L("sum_80")
      : s.pct >= 50 ? L("sum_50")
      : L("sum_low");
    runShell({
      backHref: cfg.backHref, backLabel: cfg.backLabel, barTitle: cfg.barTitle, docTitle: cfg.docTitle,
      body: '<div class="card summary">' +
        '<div class="card-label">' + L("sum_label") + "</div>" +
        '<div class="big-score">' + n(s.right + " / " + s.total) + "</div>" +
        '<div class="summary-line">' + (s.pct == null ? ""
          : L("sum_acc", { p: n(s.pct + "%") }) +
            (s.ans < s.total ? L("sum_answered", { a: n(s.ans), b: n(s.total) }) : "") + " · ") + esc(msg) + "</div>" +
        barHtml(s.pct) +
        '<div class="btn-row"><a class="btn" href="' + cfg.base + '/0">' + L("sum_again") + "</a>" +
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
    var barTitle = L("quiz_bar", { title: tp.title });
    var practs = practList(tp);
    var hasPractical = practs.length > 0;
    var steps = total + practs.length;

    if (raw === "summary") {
      renderRunSummary({ slug: slug, scope: scope, total: total, base: base,
        backHref: backHref, backLabel: L("back_topic"), doneHref: backHref, doneLabel: L("back_topic"),
        barTitle: barTitle, docTitle: L("tab_quiz", { code: std.code }) });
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
      counter = L("q_counter", { i: n(i + 1), total: n(total) });
      body = oneQuestionHtml(slug, scope, i, qs[i]);
      nav = hasPractical
        ? runNav(base, i, total, L("practical_q"))
        : (i === total - 1
            ? '<div class="qnav"><span class="btn-spacer"></span><a class="btn" href="' + base + '/summary">' + L("btn_result") + "</a></div>"
            : runNav(base, i, total, L("btn_result")));
    } else {
      var pi = i - total;
      counter = practs.length > 1 ? L("practical_q") + " " + n(pi + 1) + "/" + n(practs.length) : L("practical_q");
      body = '<div class="card">' + practicalHtml(practs[pi]) + "</div>";
      nav = '<div class="qnav"><a class="btn ghost" href="' + base + "/" + (i - 1) + '">' + L("btn_prev") + "</a>" +
        (pi + 1 < practs.length
          ? '<a class="btn" href="' + base + "/" + (i + 1) + '">' + L("btn_next") + "</a>"
          : '<a class="btn" href="' + base + '/summary">' + L("btn_result") + "</a>") + "</div>";
    }

    runShell({
      backHref: backHref, backLabel: L("back_topic_short"), barTitle: barTitle,
      docTitle: L("tab_quiz", { code: std.code }),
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
      backBtn("#/s/" + slug, L("nav_topics")) +
      '<span class="topbar-title">' + esc(L("row_exam")) + "</span>" +
      langToggleHtml() +
      themeToggleHtml() +
      "</div></div>" +
      '<div class="wrap wrap-narrow">' +
      '<div class="t-head">' +
      '<div class="step">' + L("exam_step", { code: esc(std.code) }) + "</div>" +
      "<h1>" + esc(ex.title) + "</h1>" +
      '<div class="hook">' + esc(ex.info) + "</div>" +
      "</div>" +
      '<div class="card explain"><div class="card-label">' + L("exam_instr") + '</div><p>' + t(ex.brief) + "</p></div>" +
      '<div class="card quiz-cta">' +
      '<div class="card-label">' + L("exam_theory") + "</div>" +
      progressBlock(s, L("exam_theory_sub", { n: n(ex.theory.length) })) +
      '<a class="btn block" href="' + base + '/theory">' +
      (s.ans === 0 ? L("exam_start_theory") : (s.ans < s.total ? L("exam_cont_theory") : L("exam_rev_theory"))) + "</a>" +
      "</div>" +
      '<div class="card quiz-cta">' +
      '<div class="card-label">' + L("exam_practical") + "</div>" +
      '<p class="prof-lead">' + L("exam_practical_lead", { n: n(ex.practical.length) }) + "</p>" +
      '<a class="btn block ghost" href="' + base + '/practical">' + L("exam_start_practical") + "</a>" +
      "</div>" +
      siteFooter() +
      "</div>";
    document.title = docTitle(L("tab_exam", { code: std.code }));
    window.scrollTo(0, 0);
  }

  function renderExamTheory(slug, std, ex, raw) {
    var qs = ex.theory, total = qs.length, scope = "exam";
    var base = "#/s/" + slug + "/exam/theory";
    var backHref = "#/s/" + slug + "/exam";
    var barTitle = L("exam_theory");

    if (raw === "summary") {
      renderRunSummary({ slug: slug, scope: scope, total: total, base: base,
        backHref: backHref, backLabel: L("back_exam"), doneHref: backHref, doneLabel: L("back_exam_long"),
        barTitle: barTitle, docTitle: L("tab_theory", { code: std.code }) });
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
      backHref: backHref, backLabel: L("back_exam"), barTitle: barTitle,
      docTitle: L("tab_theory", { code: std.code }),
      body: runHeadHtml(isEn() ? L("exam_theory") : ex.title, L("q_counter", { i: n(i + 1), total: n(total) }), i + 1, total,
        slug + "|" + scope + "|" + total) +
        oneQuestionHtml(slug, scope, i, qs[i]) +
        (i === total - 1
          ? '<div class="qnav"><span class="btn-spacer"></span><a class="btn" href="' + base + '/summary">' + L("btn_result") + "</a></div>"
          : runNav(base, i, total, L("btn_result")))
    });
  }

  function renderExamPractical(slug, std, ex, raw) {
    var total = ex.practical.length;
    var base = "#/s/" + slug + "/exam/practical";
    var i = raw == null ? 0 : Number(raw);
    if (isNaN(i) || i < 0) i = 0;
    if (i > total - 1) i = total - 1;
    runShell({
      backHref: "#/s/" + slug + "/exam", backLabel: L("back_exam"), barTitle: L("exam_practical"),
      docTitle: L("tab_practical", { code: std.code }),
      body: runHeadHtml(isEn() ? L("exam_practical") : ex.title, L("q_counter_pr", { i: n(i + 1), total: n(total) }), i + 1, total, null) +
        '<div class="card">' + practicalHtml(ex.practical[i]) + "</div>" +
        '<div class="qnav">' +
        (i > 0 ? '<a class="btn ghost" href="' + base + "/" + (i - 1) + '">' + L("btn_prev") + "</a>" : '<span class="btn-spacer"></span>') +
        (i < total - 1
          ? '<a class="btn" href="' + base + "/" + (i + 1) + '">' + L("btn_next") + "</a>"
          : '<a class="btn" href="#/s/' + slug + '/exam">' + L("exam_done_practical") + "</a>") +
        "</div>"
    });
  }

  /* ---------- الأحداث ---------- */

  document.addEventListener("click", function (e) {
    var lb = e.target.closest ? e.target.closest("[data-lang]") : null;
    if (lb) { setLang(lb.getAttribute("data-lang")); return; }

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
        var off = 104;
        var barEl = app.querySelector(".toc");
        if (barEl) {
          var tbEl = app.querySelector(".topbar");
          off = (tbEl ? tbEl.getBoundingClientRect().height : 52) + barEl.getBoundingClientRect().height + 12;
        }
        var y = sec.getBoundingClientRect().top + window.scrollY - off;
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
      peek.textContent = L("peek_done");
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
        rb.textContent = L("armed");
      }
      return;
    }

    var ra = e.target.closest ? e.target.closest("[data-resetall]") : null;
    if (ra) {
      if (ra.getAttribute("data-arm") === "1") {
        resetAll();
        flash = L("flash_reset_all");
        route();
      } else {
        ra.setAttribute("data-arm", "1");
        ra.classList.add("armed");
        ra.textContent = L("armed");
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
      cp.textContent = done ? L("flash_copy_ok") : L("flash_copy_manual");
      return;
    }

    var im = e.target.closest ? e.target.closest("[data-import]") : null;
    if (im) { applyImport(im.getAttribute("data-import")); return; }

    var rev = e.target.closest ? e.target.closest(".reveal") : null;
    if (rev) {
      var ans = rev.nextElementSibling;
      if (ans && ans.classList.contains("answer")) {
        ans.classList.toggle("show");
        rev.textContent = ans.classList.contains("show") ? L("reveal_hide") : L("reveal_show");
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
        v.textContent = ok ? L("verdict_ok") : L("verdict_no", { l: letters(correct) });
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
    if (!data) { flash = L("flash_bad_code"); route(); return; }
    var g = progRead();
    var cnt = Object.keys(data.a).length;
    if (mode === "replace") {
      g.a = data.a;
      if (data.name) g.name = data.name;
      flash = L("flash_replaced", { n: n(cnt) });
    } else {
      Object.keys(data.a).forEach(function (k) { if (!g.a[k]) g.a[k] = data.a[k]; });
      if (!g.name && data.name) g.name = data.name;
      flash = L("flash_merged", { n: n(cnt) });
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
      btns[i].setAttribute("title", light ? L("theme_switch_light") : L("theme_switch_dark"));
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
  applyLang();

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
