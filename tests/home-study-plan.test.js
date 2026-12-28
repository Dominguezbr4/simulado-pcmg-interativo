const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const homeStart = html.indexOf("function home(){");
const homeEnd = html.indexOf("function start(){", homeStart);
assert.ok(homeStart >= 0 && homeEnd > homeStart);

test("home presents an actionable seven-day study sequence with sources and review guidance", () => {
  const app = {innerHTML: ""};
  const context = vm.createContext({
    clearInterval: () => {},
    clearOtherPdf: () => {},
    tick: null,
    load: () => null,
    studyProfiles: {current: () => ({name: "Pessoa 1"})},
    escapeAcademyHtml: value => value,
    document: {querySelectorAll: () => []},
    $: () => app,
    focusGuide: () => "",
    guide2: () => "",
    selUI: () => "",
    refreshStudyFilters: () => {}
  });
  vm.runInContext(html.slice(homeStart, homeEnd), context);
  context.home();
  const page = app.innerHTML;
  assert.ok(page.indexOf('id="plano-inicial"') < page.indexOf("Como você quer estudar?"));
  assert.match(page, /openReviewTopic\(0,'1\.1'\)/);
  assert.match(page, /openSubjectLessons\(0\)/);
  assert.match(page, /openStudyHistory\(\)/);
  assert.match(page, /openPlanner\(\)/);
  const priorityStart = page.indexOf("Primeiras prioridades");
  const priorityEnd = page.indexOf("home-plan-actions", priorityStart);
  const priorities = page.slice(priorityStart, priorityEnd);
  const links = [...priorities.matchAll(/openReviewTopic\((\d+),'([^']+)'\)/g)].map(match => `${match[1]}:${match[2]}`);
  assert.deepEqual(links, ["0:1.1", "0:1.1.2", "2:3.7.1", "3:4.2.1", "10:7.1", "11:8.1"]);
  assert.match(page, /Alterne as prioridades com Direito, Raciocínio Lógico e Direitos Humanos/i);
  assert.match(page, /Ver sequência sugerida para a primeira semana/);
  assert.equal((page.match(/<li><b>Dia \d:/g) || []).length, 7);
  assert.match(page, /Português representou 10 questões, Informática 8/);
  assert.match(page, /não garante a distribuição de uma prova futura/);
  assert.match(page, /pmc\.ncbi\.nlm\.nih\.gov\/articles\/PMC11078833/);
});

test("first lesson action initializes the glossary before opening the exact topic", () => {
  const events = [];
  const start = html.indexOf("function openReviewTopic(");
  const end = html.indexOf("function studyReviewHtml(", start);
  const context = vm.createContext({
    openGlossary: () => events.push("glossary"),
    openSyllabusGlossaryTag: (subject, code) => events.push(`${subject}:${code}`)
  });
  vm.runInContext(html.slice(start, end), context);
  context.openReviewTopic(0, "1.1");
  assert.deepEqual(events, ["glossary", "0:1.1"]);
});

test("crase lesson explains regency, counterexamples and cites the consulted teaching source", () => {
  const start = html.indexOf("const GLOSSARY_LESSONS=[");
  const end = html.indexOf("const PRACTICE_BANK=", start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.lessons=GLOSSARY_LESSONS;`, context);
  const lesson = context.lessons.find(entry => entry.term === "Crase");
  assert.match(lesson.lesson, /regência.*masculino.*Sem artigo.*àquela ocorrência/i);
  assert.match(lesson.application, /visitou a delegacia/);
  assert.match(lesson.sourceUrl, /^https:\/\/brasilescola\.uol\.com\.br\//);
});

test("planner opens the exact scheduled topic and its practice dialog", () => {
  const start = html.indexOf("function openPlanTopic(");
  const end = html.indexOf("function openExerciseGenerator(", start);
  const calls = [];
  const context = vm.createContext({
    PCMG_EDITAL_TOPICS: [{topics: [{code: "1.1.1"}]}],
    openSubjectLessons: subject => calls.push(["subject", subject]),
    openAcademyTopicPractice: (subject, code) => calls.push(["topic", subject, code])
  });
  vm.runInContext(html.slice(start, end), context);
  context.openPlanTopic(0, "1.1.1");
  assert.deepEqual(calls, [["subject", 0], ["topic", 0, "1.1.1"]]);
  context.openPlanTopic(0, "1.1.9");
  assert.equal(calls.length, 2);
  assert.match(html.slice(html.indexOf("function generateStudyPlan("), start), /openPlanTopic\(\$\{subjectIndex\}/);
  const dialogStart = html.indexOf("function renderAcademyPracticeDialog(");
  const dialogEnd = html.indexOf("function openAcademyTopicPractice(", dialogStart);
  const dialogSource = html.slice(dialogStart, dialogEnd);
  assert.match(dialogSource, /requestAnimationFrame\(\(\)=>\{/);
  assert.match(dialogSource, /target\.scrollIntoView\(\{block:"start",behavior:"auto"\}\)/);
  assert.match(dialogSource, /target\.focus\(\{preventScroll:true\}\)/);
});
