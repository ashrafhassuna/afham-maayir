#!/usr/bin/env node
/*
 * check-reconcile.js — reconciliation gate for the whole platform.
 *
 * Runs over the content data (not the rendered page) and fails loudly on the
 * first thing that does not close. Works for every standard, present and future:
 * it loads the same data files the site loads, then walks whatever topics and
 * exam questions those files define.
 *
 * Checks
 *   1. Every journal entry balances: total debits == total credits.
 *   2. Every arithmetic claim is true: any "a + b", "a - b", "a x n", "a / n"
 *      (also with parentheses and percentages, chained by "=" or "->") equals
 *      the figure it is claimed to produce, and equals the row's value cell.
 *   3. Every figure used in an entry appears in the example that produces it
 *      (the table, the explanation, or the question's own steps).
 *   4. Every figure in a table's total line appears in the topic's own figures.
 *   5. Arabic and English carry the same figures, and English has no Arabic.
 *
 * Usage: node check-reconcile.js
 * Exit:  0 = all clear, 1 = a check failed (the failure is printed and named).
 */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const problems = [];
let checksRun = 0;

function fail(where, message) {
  problems.push(where + ": " + message);
}

/* ------------------------------------------------------------------ */
/* Loading the content the same way the site does                      */
/* ------------------------------------------------------------------ */

function scriptList() {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const out = [];
  const re = /<script[^>]+src=["']([^"']+)["']/g;
  let m;
  while ((m = re.exec(html))) {
    const src = m[1];
    if (/^https?:/i.test(src)) continue;
    const file = src.replace(/^\.?\//, "");
    if (file === "app.js") continue;
    if (fs.existsSync(path.join(ROOT, file))) out.push(file);
  }
  return out;
}

function loadContent() {
  const sandbox = {
    window: {},
    console: { log: function () {} },
    document: { addEventListener: function () {}, querySelector: function () { return null; }, querySelectorAll: function () { return []; }, createElement: function () { return {}; }, body: {}, documentElement: {} },
    localStorage: { getItem: function () { return null; }, setItem: function () {} },
    location: { hash: "", href: "" },
    navigator: { language: "ar" },
    registerStandard: function () {},
    addEventListener: function () {}
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.document = sandbox.document;
  sandbox.window.localStorage = sandbox.localStorage;
  sandbox.window.location = sandbox.location;
  sandbox.window.navigator = sandbox.navigator;
  sandbox.window.registerStandard = sandbox.registerStandard;
  sandbox.window.addEventListener = function () {};
  const ctx = vm.createContext(sandbox);
  scriptList().forEach(function (file) {
    const code = fs.readFileSync(path.join(ROOT, file), "utf8");
    try {
      vm.runInContext(code, ctx, { filename: file });
    } catch (e) {
      fail(file, "could not be parsed: " + e.message);
    }
  });
  return sandbox.window;
}

/* ------------------------------------------------------------------ */
/* Figure and arithmetic helpers                                       */
/* ------------------------------------------------------------------ */

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function toAsciiDigits(s) {
  return String(s)
    .replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); })
    .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); });
}

function norm(s) {
  return toAsciiDigits(s)
    .replace(/−/g, "-")
    .replace(/–/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/,/g, ",");
}

function num(str) {
  return Number(String(str).replace(/,/g, ""));
}

function figuresIn(text) {
  const out = [];
  const re = /\d[\d,]*(?:\.\d+)?/g;
  let m;
  while ((m = re.exec(norm(text)))) {
    const v = num(m[0]);
    if (!isNaN(v)) out.push(v);
  }
  return out;
}

const OPS = ["+", "-", "*", "/"];

/* Evaluate an arithmetic expression with parentheses, percentages and the
 * usual precedence. Returns null when the text is not an expression. */
function evaluate(expr) {
  const src = norm(expr);
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9.,]/.test(src[j])) j++;
      let raw = src.slice(i, j);
      let pct = false;
      if (src[j] === "%") { pct = true; j++; }
      let v = num(raw);
      if (isNaN(v)) return null;
      tokens.push({ t: "num", v: pct ? v / 100 : v });
      i = j;
      continue;
    }
    if (OPS.indexOf(c) > -1) { tokens.push({ t: "op", v: c }); i++; continue; }
    if (c === "(" || c === ")") { tokens.push({ t: c }); i++; continue; }
    return null;
  }
  if (!tokens.some(function (t) { return t.t === "op"; })) return null;

  let pos = 0;
  function peek() { return tokens[pos]; }
  function expr2() {
    let left = term();
    if (left === null) return null;
    while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
      const op = tokens[pos++].v;
      const right = term();
      if (right === null) return null;
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }
  function term() {
    let left = factor();
    if (left === null) return null;
    while (peek() && peek().t === "op" && (peek().v === "*" || peek().v === "/")) {
      const op = tokens[pos++].v;
      const right = factor();
      if (right === null) return null;
      left = op === "*" ? left * right : left / right;
    }
    return left;
  }
  function factor() {
    const t = peek();
    if (!t) return null;
    if (t.t === "num") { pos++; return t.v; }
    if (t.t === "-") { pos++; const v = factor(); return v === null ? null : -v; }
    if (t.t === "(") {
      pos++;
      const v = expr2();
      if (!peek() || peek().t !== ")") return null;
      pos++;
      return v;
    }
    return null;
  }
  const value = expr2();
  if (value === null || pos !== tokens.length) return null;
  return value;
}

function close(a, b) {
  const tol = Math.abs(b) >= 100 ? 1 : 0.005;
  return Math.abs(a - b) <= tol;
}

/* Check every arithmetic claim inside one string.
 *  - a segment containing an operator is evaluated;
 *  - the next segment after "=" or "->" must start with its result;
 *  - when expected is given, the last evaluated segment must equal it too. */
function checkArithmetic(text, expected, where) {
  const clauses = norm(text).split("،");
  if (clauses.length > 1) {
    clauses.forEach(function (clause) { checkArithmetic(clause, null, where); });
    if (expected !== null && expected !== undefined) {
      const last = figuresIn(clauses[clauses.length - 1]);
      if (last.length) {
        checksRun++;
        if (!close(last[last.length - 1], expected)) {
          fail(where, "last clause figure " + last[last.length - 1] + " does not match " + expected);
        }
      }
    }
    return;
  }
  const s = norm(text);
  const parts = s.split(/=|→|->/);
  const hasOp = function (x) { return evaluate(x) !== null; };
  if (parts.length < 2) {
    if (expected !== null && expected !== undefined) {
      const only = evaluate(s);
      if (only !== null) {
        checksRun++;
        if (!close(only, expected)) {
          fail(where, "arithmetic " + s.trim() + " = " + only + " but the figure is " + expected);
        }
      }
    }
    return;
  }
  let lastValue = null;
  for (let k = 0; k < parts.length - 1; k++) {
    const value = evaluate(parts[k]);
    if (value === null) continue;
    lastValue = value;
    if (hasOp(parts[k + 1])) continue;
    const next = parts[k + 1];
    const nextNums = figuresIn(next);
    if (!nextNums.length) continue;
    checksRun++;
    const pct = /%/.test(next.slice(0, 24));
    const claimed = pct && value <= 1 ? nextNums[0] / 100 : nextNums[0];
    if (!close(value, claimed)) {
      fail(where, "'" + parts[k].trim() + "' = " + value + " but the text claims " + nextNums[0] + (pct ? "%" : ""));
    }
  }
  if (expected !== null && expected !== undefined && lastValue !== null) {
    checksRun++;
    if (!close(lastValue, expected)) {
      fail(where, "arithmetic result " + lastValue + " does not match the figure " + expected);
    }
  }
}

/* ------------------------------------------------------------------ */
/* Walking a section                                                   */
/* ------------------------------------------------------------------ */

function strings(value, out, skipKeys) {
  if (value === null || value === undefined) return out;
  if (typeof value === "string") { out.push(value); return out; }
  if (Array.isArray(value)) { value.forEach(function (v) { strings(v, out, skipKeys); }); return out; }
  if (typeof value === "object") {
    Object.keys(value).forEach(function (k) {
      if (skipKeys && skipKeys.indexOf(k) > -1) return;
      strings(value[k], out, skipKeys);
    });
  }
  return out;
}

function entryAmount(row) {
  const raw = row && row.amt !== undefined ? row.amt : row;
  const nums = figuresIn(String(raw));
  return nums.length ? nums[0] : null;
}

/* A figure counts as explained when the example's own numbers can produce it:
 * it is printed there, or it is a sum, difference, product or exact quotient
 * of two of them. Derived totals such as 264,000 = 224,000 + 40,000 pass. */
function derivable(base) {
  const out = new Set(base);
  const arr = Array.from(new Set(base));
  const add = function (v) {
    if (!isFinite(v)) return;
    if (Math.abs(v - Math.round(v)) < 0.005) out.add(Math.round(v));
  };
  arr.forEach(function (a) {
    arr.forEach(function (b) {
      add(a + b);
      add(Math.abs(a - b));
      if (Math.abs(a * b) < 1e12) add(a * b);
      if (b !== 0 && Math.abs(a / b) < 1e9 && Math.abs(a / b - Math.round(a / b)) < 1e-9) add(a / b);
    });
  });
  return out;
}

function checkEntries(entries, label, where) {
  (entries || []).forEach(function (entry, i) {
    const name = where + " entry " + (i + 1) + (entry && entry.title ? " (" + entry.title + ")" : "");
    const rows = (entry && entry.rows) || [];
    if (!rows.length) { fail(name, "has no rows"); return; }
    let dr = 0;
    let cr = 0;
    rows.forEach(function (row) {
      const amt = entryAmount(row);
      if (amt === null) { fail(name, "row '" + (row.acct || "?") + "' has no figure"); return; }
      const side = String(row.side || "").toLowerCase();
      if (side === "dr") dr += amt;
      else if (side === "cr") cr += amt;
      else fail(name, "row '" + (row.acct || "?") + "' has no Dr/Cr side");
    });
    checksRun++;
    if (!close(dr, cr)) {
      fail(name, "does not balance: Dr " + dr + " vs Cr " + cr);
    }
  });
}

function practicalList(section) {
  const p = section && section.quiz ? section.quiz.practical : null;
  if (!p) return [];
  const list = Array.isArray(p) ? p : [p];
  return list.filter(function (x) { return x && typeof x === "object"; });
}

function calcList(section) {
  const c = section ? section.calc : null;
  if (!c) return [];
  const list = Array.isArray(c) ? c : [c];
  return list.filter(function (x) { return x && typeof x === "object"; });
}

function checkSection(section, where) {
  const body = strings(section, [], ["entries"]);
  const bodyText = body.join(" \n ");
  const proseText = strings(section, [], ["rows"]).join(" \n ");

  /* 2. arithmetic claims in the table and in the steps */
  calcList(section).forEach(function (calc, ci) {
    if (!calc || !Array.isArray(calc.rows)) return;
    const cwhere = where + " table" + (calcList(section).length > 1 ? " " + (ci + 1) : "");
    calc.rows.forEach(function (row, i) {
      const label = String(row[0] || "");
      const valueNums = figuresIn(String(row[1] || ""));
      checkArithmetic(label, valueNums.length ? valueNums[0] : null, cwhere + " row " + (i + 1));
    });
  });
  (section.steps || []).forEach(function (step, i) {
    checkArithmetic(String(step), null, where + " step " + (i + 1));
  });

  /* 1. entries balance (topic entries and the practical answers).
     A topic may carry one practical question or a list of them (a topic that
     gathers several of the standard's sections carries several), so both shapes
     are walked: never skip a practical just because it is not the single shape. */
  const practs = practicalList(section);
  checkEntries(section.entries, "entries", where);
  checkEntries(section.concept, "concept", where);
  practs.forEach(function (pr, pi) {
    const tag = where + " practical" + (practs.length > 1 ? " " + (pi + 1) : "");
    checkEntries(pr.entries, "entries", tag);
    (pr.steps || []).forEach(function (step, i) {
      checkArithmetic(String(step), null, tag + " step " + (i + 1));
    });
  });

  /* 3. every entry figure comes from the example */
  const exampleFigures = derivable(figuresIn(bodyText));
  const allEntries = (section.entries || []).concat(section.concept || []).concat(
    practs.reduce(function (acc, pr) { return acc.concat(pr.entries || []); }, [])
  );
  allEntries.forEach(function (entry) {
    ((entry && entry.rows) || []).forEach(function (row) {
      const amt = entryAmount(row);
      if (amt === null) return;
      checksRun++;
      if (!exampleFigures.has(amt) && !new Set(figuresIn(proseText)).has(amt)) {
        fail(where, "entry uses " + amt + " which the example never produces ('" + (row.acct || "?") + "')");
      }
    });
  });

  /* 4. the table's total line is made of figures the topic already has */
  calcList(section).forEach(function (calc, ci) {
    if (!calc || !calc.total) return;
    const cwhere = where + " table" + (calcList(section).length > 1 ? " " + (ci + 1) : "");
    const totalNums = figuresIn(String(calc.total[1] || ""));
    const rowFigures = new Set();
    (calc.rows || []).forEach(function (row) {
      figuresIn(String(row[0] || "")).forEach(function (v) { rowFigures.add(v); });
      figuresIn(String(row[1] || "")).forEach(function (v) { rowFigures.add(v); });
    });
    totalNums.forEach(function (v) {
      checksRun++;
      if (!rowFigures.has(v) && !exampleFigures.has(v)) {
        fail(cwhere, "total line figure " + v + " appears nowhere in the topic");
      }
    });
  });
}

function sectionsOf(content, standardKey) {
  const out = [];
  const std = content[standardKey];
  if (!std) return out;
  (std.topics || []).forEach(function (t, i) {
    out.push({ section: t, where: standardKey + " topic " + (t.n || i + 1) + " (" + (t.title || "?") + ")" });
  });
  if (std.exam) {
    (std.exam.theory || []).forEach(function (q, i) {
      out.push({ section: q, where: standardKey + " exam theory " + (i + 1) });
    });
    (std.exam.practical || []).forEach(function (q, i) {
      out.push({ section: q, where: standardKey + " exam practical " + (i + 1) });
    });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Run                                                                 */
/* ------------------------------------------------------------------ */

const win = loadContent();
const standards = Object.keys(win).filter(function (k) {
  return /^[A-Z0-9_]+$/.test(k) && win[k] && Array.isArray(win[k].topics);
});

if (!standards.length) {
  console.log("FAIL: no standard content found. Nothing was checked.");
  process.exit(1);
}

let sectionsChecked = 0;
standards.forEach(function (key) {
  const list = sectionsOf(win, key);
  if (!list.length) fail(key, "has no topics; a standard with no topics cannot pass");
  list.forEach(function (item) {
    sectionsChecked++;
    checkSection(item.section, item.where);
  });
});

/* 5. Arabic/English parity of figures, and no Arabic in English */
standards.forEach(function (key) {
  if (!/_EN$/.test(key)) return;
  const baseKey = key.replace(/_EN$/, "");
  const ar = win[baseKey];
  const en = win[key];
  if (!ar) { fail(key, "has no Arabic counterpart " + baseKey); return; }
  const arTopics = ar.topics || [];
  const enTopics = en.topics || [];
  checksRun++;
  if (arTopics.length !== enTopics.length) {
    fail(key, "topic count " + enTopics.length + " does not match Arabic " + arTopics.length);
    return;
  }
  arTopics.forEach(function (t, i) {
    const a = figuresIn(strings(t, []).join(" ")).sort(function (x, y) { return x - y; });
    const b = figuresIn(strings(enTopics[i], []).join(" ")).sort(function (x, y) { return x - y; });
    checksRun++;
    const aStr = a.join(",");
    const bStr = b.join(",");
    if (aStr !== bStr) {
      const missingInEn = a.filter(function (v) { return b.indexOf(v) === -1; });
      const missingInAr = b.filter(function (v) { return a.indexOf(v) === -1; });
      fail(
        key + " topic " + (t.n || i + 1),
        "figures differ between Arabic and English" +
          (missingInEn.length ? "; only in Arabic: " + missingInEn.join(", ") : "") +
          (missingInAr.length ? "; only in English: " + missingInAr.join(", ") : "") +
          (!missingInEn.length && !missingInAr.length ? "; same figures but a different number of uses" : "")
      );
    }
  });
  const arabic = strings(en, []).join(" ").match(/[\u0600-\u06FF]/g);
  checksRun++;
  if (arabic) {
    fail(key, "English content contains Arabic characters (" + arabic.length + ")");
  }
});

/* 6. the official text panel: lint and completeness against the canonical copy */
const paras = win.PARAS || {};
let canonical = {};
try {
  canonical = JSON.parse(fs.readFileSync(path.join(ROOT, "paras.canonical.json"), "utf8"));
} catch (e) {
  fail("paras.canonical.json", "missing or unreadable: " + e.message);
}
Object.keys(paras).forEach(function (key) {
  const text = String((paras[key] && paras[key].text) || "");
  checksRun++;
  const hyphen = text.match(/[A-Za-z]-\s+[A-Za-z]/);
  if (hyphen) fail("paras " + key, "space after a hyphen inside a phrase: '" + hyphen[0] + "'");
  checksRun++;
  const dash = text.match(/[A-Za-z]\u2013\s+\d/);
  if (dash) fail("paras " + key, "space after an en dash: '" + dash[0] + "'");
  checksRun++;
  const punct = text.match(/\s+[.,)]/);
  if (punct) fail("paras " + key, "space before punctuation: '" + punct[0] + "'");
  checksRun++;
  if (!canonical[key]) {
    fail("paras " + key, "has no canonical copy; add it to paras.canonical.json");
    return;
  }
  if (text.length < canonical[key].length) {
    fail("paras " + key, "is truncated: " + text.length + " characters against the canonical " + canonical[key].length);
  } else if (text !== canonical[key]) {
    fail("paras " + key, "differs from the canonical copy");
  }
});
Object.keys(canonical).forEach(function (key) {
  checksRun++;
  if (!paras[key]) fail("paras " + key, "is missing from paras.js");
});

if (problems.length) {
  console.log("FAIL: " + problems.length + " reconciliation problem(s)\n");
  problems.slice(0, 60).forEach(function (p) { console.log("  - " + p); });
  if (problems.length > 60) console.log("  ... and " + (problems.length - 60) + " more");
  process.exit(1);
}

console.log(
  "OK: everything reconciles. " +
    standards.length +
    " standard(s), " +
    sectionsChecked +
    " section(s), " +
    checksRun +
    " checks, 0 problems."
);
