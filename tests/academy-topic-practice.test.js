const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const bank = JSON.parse(html.match(/<script[^>]*id=["']pcmg-question-bank["'][^>]*>([\s\S]*?)<\/script>/)[1]);
const topicContext = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root, "curriculum-topics.js"), "utf8") + ";this.topics=PCMG_EDITAL_TOPICS", topicContext);
const topics = topicContext.topics;
const subjectRows = JSON.parse(html.match(/const S=(\[\[.*?\]\]);/)[1]);

test("every syllabus topic opens three specific authored exercises in the faculty dialog", () => {
  const body = {innerHTML: ""};
  const dialog = {opened: false, showModal() { this.opened = true; }};
  const bankByKey = new Map(bank.topics.map(entry => [`${entry.subject}:${entry.code}`, entry]));
  const context = vm.createContext({
    PCMG_EDITAL_TOPICS: topics,
    S: subjectRows,
    L: "ABCDE",
    document: {activeElement: null},
    $: id => id === "academyTopicPracticeDialog" ? dialog : id === "academyTopicPracticeBody" ? body : null,
    topicQuestionBank: (subject, code) => bankByKey.get(`${subject}:${code}`) || null,
    academyTopicLesson: () => ({content: "Aula", reference: "Fonte"}),
    academyTopicSource: () => "Fonte",
    escapeAcademyHtml: String,
    newStudySessionId: () => "test-session",
    glossaryOfficialQuestionsHtml: () => '<section id="official">Questões oficiais</section>',
    shufflePracticeQuestions: questions => questions,
    glossaryDialogReturnFocus: null,
    glossaryDialogHistorySessionId: "",
    glossaryDialogHistorySubject: -1,
    glossaryDialogHistoryTopic: "",
    glossaryDialogHistorySource: "",
    glossaryDialogQuestions: []
  });
  let start = html.indexOf("function glossaryTagQuestionPool(");
  let end = html.indexOf("function academyLessonQuestionPool(", start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext(html.slice(start, end), context);
  start = html.indexOf("function renderAcademyPracticeDialog(");
  end = html.indexOf("function openAcademyLessonPractice(", start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext(html.slice(start, end), context);

  let count = 0;
  topics.forEach((group, subject) => group.topics.forEach(topic => {
    const key = `${subject}:${topic.code}`;
    const entry = bankByKey.get(key);
    assert.ok(entry, `banco ausente: ${key}`);
    assert.equal(entry.questions.length, 3, key);
    for (const question of entry.questions) {
      assert.equal(question.options.length, 5, key);
      assert.equal(new Set(question.options).size, 5, key);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 5, key);
      assert.ok(question.question && question.explanation, key);
    }
    dialog.opened = false;
    context.openAcademyTopicPractice(subject, topic.code);
    assert.ok(dialog.opened, key);
    assert.equal((body.innerHTML.match(/class="study-exercise"/g) || []).length, 3, key);
    assert.equal((body.innerHTML.match(/class="opt"/g) || []).length, 15, key);
    assert.match(body.innerHTML, /Exercícios autorais/);
    assert.ok(body.innerHTML.indexOf("Exercícios autorais") < body.innerHTML.indexOf('id="official"'), key);
    count++;
  }));
  assert.equal(count, 339);
});
