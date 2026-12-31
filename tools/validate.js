/* Content integrity checks — run with `npm test` or `node tools/validate.js` */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const load = (file) => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), ctx, { filename: file });
  return ctx.window;
};

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

// 1. MEB exam bank
const { MEB_EXAMS } = load("meb-exams.js");
const grades = [5, 6, 7, 8, 9, 10, 11, 12];
const seen = new Set();
let questionCount = 0;

for (const grade of grades) {
  const exams = MEB_EXAMS.list(grade);
  check(exams.length === 5, `Grade ${grade}: expected 5 exams, found ${exams.length}`);
  for (const meta of exams) {
    const qs = MEB_EXAMS.getExam(grade, meta.no);
    check(qs.length === 10, `Grade ${grade} exam ${meta.no}: expected 10 questions, found ${qs.length}`);
    const levels = qs.reduce((acc, q) => ((acc[q.level] = (acc[q.level] || 0) + 1), acc), {});
    check(levels.easy === 3 && levels.medium === 3 && levels.hard === 4,
      `Grade ${grade} exam ${meta.no}: level distribution ${JSON.stringify(levels)}`);
    for (const q of qs) {
      questionCount++;
      check(q.options.length === 4 && new Set(q.options).size === 4,
        `Grade ${grade} exam ${meta.no}: duplicate options in "${q.text}"`);
      check(q.options.includes(q.correct), `Grade ${grade} exam ${meta.no}: correct answer missing in "${q.text}"`);
      check(Boolean(q.text && q.explanation), `Grade ${grade} exam ${meta.no}: missing text/explanation`);
      check(/^[\x20-\x7E\u00C0-\u024F\u2000-\u206F\u20AC\u2018-\u201DıİşŞğĞçÇöÖüÜ…–—→]+$/.test(q.text + q.explanation),
        `Grade ${grade} exam ${meta.no}: unexpected character in "${q.text}"`);
      check(!seen.has(q.text), `Duplicate question text: "${q.text}"`);
      seen.add(q.text);
    }
  }
}

// 2. Yazılı data
const { YAZILI } = load("yazili-data.js");
for (const [grade, d] of Object.entries(YAZILI)) {
  const words = Object.values(d.themes).flat();
  for (const w of words) {
    check(w.length === 4, `Yazılı grade ${grade}: expected 4 fields for "${w[0]}", found ${w.length}`);
    check(w[3] && w[3].includes("___"), `Yazılı grade ${grade}: missing blank for "${w[0]}"`);
  }
  check(Array.isArray(d.readings), `Yazılı grade ${grade}: readings missing`);
  check(Array.isArray(d.writing), `Yazılı grade ${grade}: writing missing`);
}

// 3. Random question generator
const { EXAM_BANK } = load("questions.js");
for (const grade of grades) {
  for (const mode of ["easy", "medium", "hard"]) {
    const qs = EXAM_BANK.getExam(grade, mode);
    check(qs.length === 10, `EXAM_BANK grade ${grade} ${mode}: expected 10 questions`);
    for (const q of qs) {
      check(new Set(q.options).size === 4 && q.options.includes(q.correct),
        `EXAM_BANK grade ${grade} ${mode}: broken options in "${q.text}"`);
    }
  }
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  errors.forEach((e) => console.error(" -", e));
  process.exit(1);
}
console.log(`OK: ${grades.length} grades × 5 MEB exams (${questionCount} unique questions), yazılı data, and EXAM_BANK.`);
