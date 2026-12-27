const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const start = html.indexOf("function reviewDay(");
const end = html.indexOf("function openReviewTopic(", start);
assert.ok(start >= 0 && end > start);
const context = vm.createContext({
  PCMG_EDITAL_TOPICS: [{topics: [{code: "1.1"}, {code: "1.2"}]}],
  topicQuestionBank: (subject, code) =>
    subject === 0 && ["1.1", "1.2"].includes(code) ? {questions: [{}, {}, {}]} : null
});
vm.runInContext(html.slice(start, end), context);
const schedule = (answers, day) => context.reviewSchedule(answers, new Date(2026, 0, day, 12).getTime());
const session = (id, day, results, code = "1.1") => results.map((correct, index) => ({
  sessionId: id, subjectIndex: 0, topic: `${code} · Exemplo`, exerciseId: `glossary-${index}`,
  source: "Glossário explicado", answered: true, neutral: false, correct,
  answeredAt: new Date(2026, 0, day, 10, index).getTime()
}));
const dayOf = date => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

test("schedules only complete topic sessions and marks due dates", () => {
  const partial = session("first", 1, [true, false]);
  assert.equal(schedule(partial, 2).length, 0);
  const full = session("first", 1, [true, false, true]);
  const initial = schedule(full, 1)[0];
  assert.equal(dayOf(initial.due), "2026-1-2");
  assert.equal(initial.dueNow, false);
  assert.equal(initial.correct, 2);
  assert.equal(schedule(full, 2)[0].dueNow, true);
});

test("increases intervals only after a successful review on or after its due day", () => {
  const events = [
    ...session("first", 1, [true, true, true]),
    ...session("early", 1, [true, true, true]),
    ...session("review", 2, [true, true, true])
  ];
  assert.equal(dayOf(schedule(events.slice(0, 6), 1)[0].due), "2026-1-2");
  assert.equal(dayOf(schedule(events, 2)[0].due), "2026-1-5");
  events.push(...session("review2", 7, [true, true, true]));
  assert.equal(dayOf(schedule(events, 7)[0].due), "2026-1-14");
  events.push(...session("review3", 14, [true, true, true]));
  assert.equal(dayOf(schedule(events, 14)[0].due), "2026-1-28");
  events.push(...session("review4", 28, [true, true, true]));
  assert.equal(dayOf(schedule(events, 28)[0].due), "2026-2-27");
});

test("resets the interval after errors but ignores partial and unrelated attempts", () => {
  const events = [
    ...session("first", 1, [true, true, true]),
    ...session("good", 2, [true, true, true]),
    ...session("partial", 3, [false, false]),
    ...session("bad", 5, [true, false, true]),
    {...session("other", 6, [false])[0], source: "Simulado PCMG"},
    {...session("unknown", 6, [false])[0], topic: "9.9 · Outro"}
  ];
  const result = schedule(events, 6);
  assert.equal(result.length, 1);
  assert.equal(dayOf(result[0].due), "2026-1-6");
  assert.equal(result[0].correct, 2);
  assert.equal(result[0].dueNow, true);
});

test("keeps topics independent and ignores duplicate question attempts", () => {
  const first = session("first", 1, [true, true, true]);
  const second = session("second", 2, [false, false, false], "1.2");
  const result = schedule([...second, ...first, first[0]], 3);
  assert.equal(result.length, 2);
  assert.equal(result[0].code, "1.1");
  assert.equal(result[1].code, "1.2");
  assert.equal(result[0].correct, 3);
  assert.equal(result[1].correct, 0);
});

test("opens the subject topic for spaced reviews of generated exercises", () => {
  const ui = fs.readFileSync(path.join(__dirname, "..", "smart-schedule-ui.js"), "utf8");
  const start = ui.indexOf("function smartRedoScheduledQuestion(");
  const end = ui.indexOf("function smartRedoWrong(", start);
  assert.ok(start >= 0 && end > start);
  const calls = [];
  const context = vm.createContext({
    S: [[], ["", "", "Raciocínio Lógico"]],
    PCMG_EDITAL_TOPICS: [null, {topics: [{code: "1.1.1"}]}],
    AN: [],
    openPlanTopic: (subject, code) => calls.push("topic:" + subject + ":" + code),
    openSubjectLessons: subject => calls.push("subject:" + subject),
    openStudyHistory: () => calls.push("history")
  });
  vm.runInContext(ui.slice(start, end), context);
  const id = "app:1:" + encodeURIComponent("glossary-1|1.1.1 · Tipos textuais");
  context.smartRedoScheduledQuestion(id);
  assert.deepEqual(calls, ["topic:1:1.1.1"]);
});

test("opens the subject when a generated review has no resolvable syllabus topic", () => {
  const ui = fs.readFileSync(path.join(__dirname, "..", "smart-schedule-ui.js"), "utf8");
  const start = ui.indexOf("function smartRedoScheduledQuestion(");
  const end = ui.indexOf("function smartRedoWrong(", start);
  const calls = [];
  const context = vm.createContext({
    S: [[], ["", "", "Raciocínio Lógico"]],
    PCMG_EDITAL_TOPICS: [null, {topics: []}],
    AN: [],
    openPlanTopic: (subject, code) => calls.push("topic:" + subject + ":" + code),
    openSubjectLessons: subject => calls.push("subject:" + subject),
    openStudyHistory: () => calls.push("history")
  });
  vm.runInContext(ui.slice(start, end), context);
  context.smartRedoScheduledQuestion("app:1:" + encodeURIComponent("exercise-123|Tema sem código"));
  assert.deepEqual(calls, ["subject:1"]);
});

