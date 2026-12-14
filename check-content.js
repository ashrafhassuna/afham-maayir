#!/usr/bin/env node
/* فحص تطابق الطبقة الإنجليزية مع العربية — بيفشل بصوت عالي.
   الاستخدام: node check-content.js
   بيراجع: نفس المفاتيح في نفس المستويات، نفس أطوال المصفوفات، مفيش نص إنجليزي
   فاضي، ومفيش أي حرف عربي في الطبقة الإنجليزية. وكمان مفاتيح STR في app.js. */

const fs = require("fs");
const path = require("path");
const root = __dirname;

global.window = {};
global.registerStandard = function () {};
const load = (f) => require(path.join(root, f));
["data-ias2", "data-ias2-t1", "data-ias2-t2", "data-ias2-t3", "data-ias2-exam",
 "data-ifrs15", "data-ifrs15-t1", "data-ifrs15-t2", "data-ifrs15-t3", "data-ifrs15-exam",
 "data-ias2-t1-en", "data-ias2-t2-en", "data-ias2-t3-en", "data-ias2-exam-en",
 "data-ifrs15-t1-en", "data-ifrs15-t2-en", "data-ifrs15-t3-en", "data-ifrs15-exam-en",
 "data-en"].forEach(load);

const AR = /[\u0600-\u06FF]/;
const problems = [];
const stats = { strings: 0, chars: 0 };

function walk(node, p, fn) {
  if (Array.isArray(node)) {
    node.forEach((v, i) => walk(v, p + "[" + i + "]", fn));
  } else if (node && typeof node === "object") {
    Object.keys(node).forEach((k) => walk(node[k], p ? p + "." + k : k, fn));
  } else {
    fn(node, p);
  }
}

function compare(arNode, enNode, label) {
  if (Array.isArray(arNode)) {
    if (!Array.isArray(enNode)) return problems.push(label + ": Arabic is an array, English is not");
    if (arNode.length !== enNode.length)
      return problems.push(label + ": array length " + arNode.length + " vs " + enNode.length);
    arNode.forEach((v, i) => compare(v, enNode[i], label + "[" + i + "]"));
    return;
  }
  if (arNode && typeof arNode === "object") {
    if (!enNode || typeof enNode !== "object" || Array.isArray(enNode))
      return problems.push(label + ": Arabic is an object, English is not");
    const ak = Object.keys(arNode), ek = Object.keys(enNode);
    ak.forEach((k) => {
      if (!(k in enNode)) problems.push(label + "." + k + ": missing in English");
      else compare(arNode[k], enNode[k], label + "." + k);
    });
    ek.forEach((k) => {
      if (!(k in arNode)) problems.push(label + "." + k + ": extra in English");
    });
    return;
  }
  if (typeof arNode === "number" || typeof arNode === "boolean") {
    if (enNode !== arNode) problems.push(label + ": value " + arNode + " vs " + enNode);
    return;
  }
  if (typeof arNode === "string") {
    if (typeof enNode !== "string") return problems.push(label + ": English is not a string");
    if (!enNode.trim()) problems.push(label + ": English string is empty");
    if (AR.test(enNode)) problems.push(label + ": English string contains Arabic characters");
    stats.strings++;
    stats.chars += enNode.length;
  }
}

const pairs = [
  ["ias2", window.IAS2, window.IAS2_EN],
  ["ifrs15", window.IFRS15, window.IFRS15_EN]
];
pairs.forEach(([slug, ar, en]) => {
  if (!en) return problems.push(slug + ": no English layer loaded");
  compare(ar, en, slug);
});

/* STR في app.js: كل مفتاح عربي لازم يكون له إنجليزي غير فاضي */
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const strBlock = app.slice(app.indexOf("var STR = {"), app.indexOf("};", app.indexOf("var STR = {")));
const re = /(\w+):\s*\{\s*ar:\s*"([^"]*)",\s*en:\s*"([^"]*)"\s*\}/g;
let m, keys = 0;
while ((m = re.exec(strBlock))) {
  keys++;
  if (m[2].trim() && !m[3].trim()) problems.push("STR." + m[1] + ": Arabic set, English empty");
}

if (problems.length) {
  console.error("FAIL: " + problems.length + " problem(s)");
  problems.slice(0, 60).forEach((p) => console.error("  - " + p));
  if (problems.length > 60) console.error("  ... and " + (problems.length - 60) + " more");
  process.exit(1);
}
console.log("OK: Arabic and English content trees match. " + stats.strings + " English strings, " + stats.chars + " characters. STR keys: " + keys + ".");
