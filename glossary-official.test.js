const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const context = vm.createContext({L: "ABCDE", escapeAcademyHtml: String});
vm.runInContext(fs.readFileSync(path.join(root, "curriculum-topics.js"), "utf8"), context);
const start = html.indexOf("const FGV_TAG_EXAMS=");
const end = html.indexOf("function shufflePracticeQuestions(", start);
assert.ok(start >= 0 && end > start);
vm.runInContext(html.slice(start, end), context);
const tags = vm.runInContext("FGV_TAG_QUESTIONS", context);
const exams = vm.runInContext("FGV_TAG_EXAMS", context);
const topics = vm.runInContext("PCMG_EDITAL_TOPICS", context);
const subjectRows = JSON.parse(html.match(/const S=(\[\[.*?\]\]);/)[1]);
const pcmgKey = html.match(/const K="([A-E]+)"/)[1];
const questionBankElement = html.match(/<script[^>]*id=["']pcmg-question-bank["'][^>]*>([\s\S]*?)<\/script>/);
assert.ok(questionBankElement);
const questionBank = JSON.parse(questionBankElement[1]);
const glossaryDataContext = vm.createContext({});
const glossaryStart = html.indexOf("const GL=[");
const glossaryEnd = html.indexOf("const PRACTICE_BANK=", glossaryStart);
assert.ok(glossaryStart >= 0 && glossaryEnd > glossaryStart);
vm.runInContext(`${html.slice(glossaryStart, glossaryEnd)}\nthis.GL=GL;this.GLOSSARY_LESSONS=GLOSSARY_LESSONS;`, glossaryDataContext);
const authoredStart = html.indexOf("const PRACTICE_BANK=");
const authoredEnd = html.indexOf("const PRACTICE_LESSONS=", authoredStart);
assert.ok(authoredStart >= 0 && authoredEnd > authoredStart);
vm.runInContext(`${html.slice(authoredStart, authoredEnd)}\nthis.PRACTICE_BANK=PRACTICE_BANK;`, glossaryDataContext);
const conceptContext = vm.createContext({
  GL: glossaryDataContext.GL,
  GLOSSARY_LESSONS: glossaryDataContext.GLOSSARY_LESSONS,
  PRACTICE_BANK: glossaryDataContext.PRACTICE_BANK,
  S: subjectRows
});
const conceptMapStart = html.indexOf("function normalizeGlossaryText(");
const conceptMapEnd = html.indexOf("function glossaryExplanation(", conceptMapStart);
assert.ok(conceptMapStart >= 0 && conceptMapEnd > conceptMapStart);
vm.runInContext(html.slice(conceptMapStart, conceptMapEnd), conceptContext);
const concepts = conceptContext.glossaryEntries();
const questionPoolContext = vm.createContext({
  topicQuestionBank: (subject, code) => questionBank.topics.find(entry => entry.subject === subject && entry.code === code) || null
});
const poolStart = html.indexOf("function glossaryTagQuestionPool(");
const poolEnd = html.indexOf("function academyLessonQuestionPool(", poolStart);
assert.ok(poolStart >= 0 && poolEnd > poolStart);
vm.runInContext(html.slice(poolStart, poolEnd), questionPoolContext);

test("police-law concepts teach their own distinctions and cite relevant sources", () => {
  const lesson = term => concepts.find(entry => entry.area === "Lei Orgânica da PCMG" && entry.term === term);
  const removal = lesson("Remoção");
  const misconduct = lesson("Transgressão disciplinar");
  const inspectorate = lesson("Corregedoria");
  const defense = lesson("Ampla defesa");
  for (const entry of [removal, misconduct, inspectorate, defense]) {
    assert.ok(entry?.lesson && entry.example && entry.application && entry.sourceUrl);
  }
  assert.match(removal.lesson, /permuta.*departamento.*Superintendência/s);
  assert.match(misconduct.lesson, /força maior.*justificante.*atenuantes/s);
  assert.match(inspectorate.lesson, /orientação.*inspeção.*apuração/s);
  assert.match(defense.lesson, /art\. 5º, LV.*administrativo.*contraditório/is);
});

test("official questions use exact existing syllabus tags and the right FGV source", () => {
  const usedQuestions = new Set();
  for (const [key, questions] of Object.entries(tags)) {
    const [subject, code] = key.split(":");
    assert.ok(topics[Number(subject)].topics.some(topic => topic.code === code), key);
    for (const question of questions) {
      const exam = exams[question.exam];
      const uniqueQuestion = `${question.exam}:${question.number}`;
      assert.ok(!usedQuestions.has(uniqueQuestion), `${uniqueQuestion} must not be assigned to multiple tags`);
      usedQuestions.add(uniqueQuestion);
      assert.match(exam.name, /Investigador.*FGV.*tipo 1/);
      assert.match(exam.paper, /^https:\/\/conhecimento\.fgv\.br\//);
      assert.match(exam.key, /^https:\/\/conhecimento\.fgv\.br\//);
      if (question.exam === "pcmg2025" && !question.neutral) assert.equal(question.answer, pcmgKey[question.number - 1]);
    }
  }
  assert.ok(usedQuestions.size >= 50);
});

test("only exact subject and topic matches produce official questions", () => {
  assert.equal(context.glossaryOfficialQuestions(1, "2.4")[0].number, 14);
  assert.equal(context.glossaryOfficialQuestions(0, "2.4").length, 0);
  assert.equal(context.glossaryOfficialQuestions(1, "2.40").length, 0);
  assert.equal(context.glossaryOfficialQuestions(0, "1.2.5").length, 0);
  assert.match(context.glossaryOfficialQuestionsHtml(1, {code: "2.4"}), /questão 14/);
  assert.match(context.glossaryOfficialQuestionsHtml(1, {code: "2.40"}), /Ainda não há questão oficial conferida/);
});

test("a specific lesson selects only its explicitly matched FGV question", () => {
  const rendered = context.glossaryOfficialQuestionsHtml(0, {
    officialQuestionCodes: ["1.1"],
    officialQuestionRefs: [{exam: "pcmg2025", number: 6}]
  });
  assert.match(rendered, /questão 6/);
  assert.doesNotMatch(rendered, /questão 1(?:<|\s)/);
  assert.equal((rendered.match(/id="fgvTagExercise-/g) || []).length, 1);
});

test("every concept tag opens its syllabus topic and only explicitly matched author-created practice", () => {
  const clickIndex = html.indexOf("function openGlossaryConceptTag(");
  const clickEnd = html.indexOf("function openGlossaryStudyDialog(", clickIndex);
  const clickContext = vm.createContext({glossaryEntries: () => concepts, S: subjectRows, PCMG_EDITAL_TOPICS: topics, openGlossaryStudyDialog: (...args) => { clickContext.opened = args; }});
  vm.runInContext(html.slice(clickIndex, clickEnd), clickContext);
  for (let index = 0; index < concepts.length; index++) {
    const concept = concepts[index];
    clickContext.openGlossaryConceptTag(index);
    const [subject, topic, title] = clickContext.opened;
    assert.equal(title, concept.term);
    assert.ok(concept.syllabusCode, `${concept.area}: ${concept.term} needs an exact syllabus code`);
    assert.equal(topic.code, concept.syllabusCode);
    const expectedSubject = subjectRows.findIndex(row => row[2] === concept.area);
    assert.equal(subject, expectedSubject);
    assert.ok(topics[subject].topics.some(item => item.code === topic.code), `${concept.term}: ${topic.code}`);
    const practice = questionPoolContext.glossaryTagQuestionPool(subject, topic);
    assert.deepEqual(Array.from(practice, question => question.label), [...concept.conceptQuestionLabels, ...concept.conceptExtraQuestions.map(question => question.label)], concept.term);
    assert.ok(practice.length >= 3, `${concept.term} needs at least three specific exercises`);
    for (const question of practice) {
      assert.ok(Array.isArray(question.options) && question.options.length >= 2, question.label);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, question.label);
      assert.ok(question.explanation, question.label);
    }
  }
});

test("Tipologia textual shows its confirmed FGV questions while Crase shows its author exercises", () => {
  let opened;
  const clickContext = vm.createContext({
    glossaryEntries: () => concepts,
    S: subjectRows,
    PCMG_EDITAL_TOPICS: topics,
    openGlossaryStudyDialog: (...args) => { opened = args; }
  });
  const start = html.indexOf("function openGlossaryConceptTag(");
  const end = html.indexOf("function openGlossaryStudyDialog(", start);
  vm.runInContext(html.slice(start, end), clickContext);

  const typologyIndex = concepts.findIndex(entry => entry.term === "Tipologia textual");
  clickContext.openGlossaryConceptTag(typologyIndex);
  assert.equal(opened[0], 0);
  assert.equal(opened[1].code, "1.1.1");
  assert.match(opened[1].title, /tipos textuais/i);
  assert.equal(opened[2], "Tipologia textual");
  const questionsHtml = context.glossaryOfficialQuestionsHtml(opened[0], opened[1]);
  assert.match(questionsHtml, /questão 3/);
  assert.match(questionsHtml, /questão 1/);

  const craseIndex = concepts.findIndex(entry => entry.term === "Crase");
  clickContext.openGlossaryConceptTag(craseIndex);
  assert.equal(opened[1].code, "1.2.5");
  assert.match(context.glossaryOfficialQuestionsHtml(opened[0], opened[1]), /Ainda não há questão oficial conferida/);
  const crasePractice = questionPoolContext.glossaryTagQuestionPool(opened[0], opened[1]);
  assert.equal(crasePractice.length, 3);
  assert.ok(crasePractice.some(question => question.label === "Regência e crase"));
  assert.ok(crasePractice.every(question => /crase/i.test(question.label)));
});

test("composite concept tags show only their explicitly matched FGV codes with unique answer controls", () => {
  const phishingCrypto = concepts.find(entry => entry.term === "Phishing e criptografia");
  assert.equal(phishingCrypto.syllabusCode, "3.7");
  assert.deepEqual(Array.from(phishingCrypto.officialQuestionCodes), ["3.7.1", "3.8.4.1"]);
  const rendered = context.glossaryOfficialQuestionsHtml(2, {
    code: phishingCrypto.syllabusCode,
    officialQuestionCodes: phishingCrypto.officialQuestionCodes,
    officialQuestionRefs: phishingCrypto.officialQuestionRefs
  });
  assert.doesNotMatch(rendered, /questão 21/);
  assert.match(rendered, /questão 22/);
  assert.match(rendered, /questão 23/);
  assert.equal((rendered.match(/id="fgvTagExercise-/g) || []).length, 2);
  assert.equal(new Set([...rendered.matchAll(/id="fgvTagExercise-(\d+)"/g)].map(match => match[1])).size, 2);
});

test("an annulled official question is available for consultation but cannot be scored", () => {
  const rendered = context.glossaryOfficialQuestionsHtml(9, {code: "6.3"});
  const annulledCard = rendered.match(/<article class="box" id="fgvTagExercise-1">[\s\S]*?<\/article>/)[0];
  assert.match(annulledCard, /questão 59/);
  assert.match(annulledCard, /Questão anulada/);
  assert.doesNotMatch(annulledCard, /<button/);
  const recorded = [];
  context.$ = () => ({dataset: {}, innerHTML: ""});
  context.recordStudyAnswers = entries => recorded.push(...entries);
  context.answerGlossaryOfficialQuestion(9, "6.3", 1, 2, 1);
  assert.equal(recorded.length, 0);
});

test("the criminal-law concepts have their own lessons and three author-created questions", () => {
  for (const term of ["Tipicidade", "Imputabilidade", "Causa de aumento de pena"]) {
    const entry = concepts.find(concept => concept.term === term);
    assert.ok(entry.lesson, term);
    assert.match(entry.sourceUrl, /planalto\.gov\.br/);
    assert.equal(entry.conceptExtraQuestions.length, 3, term);
  }
});

test("criminology concepts select FGV questions about their own subjects", () => {
  const crimeFigures = concepts.find(entry => entry.term === "Cifra amarela");
  const prevention = concepts.find(entry => entry.term === "Prevenção primária, secundária e terciária");
  const figuresHtml = context.glossaryOfficialQuestionsHtml(11, crimeFigures);
  const preventionHtml = context.glossaryOfficialQuestionsHtml(11, prevention);
  assert.match(figuresHtml, /questão 66/);
  assert.match(preventionHtml, /questão 69/);
  assert.doesNotMatch(preventionHtml, /questão 68/);
});

test("official questions are not shown under unrelated narrow syllabus topics", () => {
  assert.match(context.glossaryOfficialQuestionsHtml(0, {code: "1.1"}), /questão 6/);
  assert.doesNotMatch(context.glossaryOfficialQuestionsHtml(0, {code: "1.1.2"}), /questão 6/);
  assert.match(context.glossaryOfficialQuestionsHtml(6, {code: "3.7.1"}), /questão 46/);
  assert.doesNotMatch(context.glossaryOfficialQuestionsHtml(6, {code: "3.7.4"}), /questão 46/);
  assert.match(context.glossaryOfficialQuestionsHtml(7, {code: "4.4"}), /questão 48/);
  assert.doesNotMatch(context.glossaryOfficialQuestionsHtml(7, {code: "4.4.1"}), /questão 48/);
});

test("PCMG Q64 sits under mechanical energies with the key confirmed in the definitive FGV answer sheet", () => {
  const [question] = context.glossaryOfficialQuestions(10, "7.3.2");
  assert.equal(question.number, 64);
  assert.equal(question.answer, "C");
  assert.equal(pcmgKey[63], "C");
  assert.match(context.glossaryOfficialQuestionsHtml(10, {code: "7.3.2", officialQuestionCodes: ["7.3.2"]}), /questão 64/);
  assert.equal(Object.values(tags).flat().filter(item => item.exam === "pcmg2025" && item.number === 64).length, 1);
});

test("official answer is recorded separately, corrected once and reports storage warnings", () => {
  const recorded = [], buttons = [{disabled: false}, {disabled: false}];
  const card = {dataset: {}, querySelectorAll: () => buttons};
  const feedback = {innerHTML: ""};
  context.$ = id => id === "fgvTagExercise-0" ? card : feedback;
  context.recordStudyAnswers = entries => recorded.push(...entries);
  context.glossaryDialogHistorySessionId = "lesson";
  context.glossaryDialogHistoryTopic = "2.4 · Proporcionalidade";
  context.studyHistoryWarning = "Histórico indisponível.";
  context.E = Array(70).fill("Comentário da questão.");
  context.answerGlossaryOfficialQuestion(1, "2.4", 0, 4);
  context.answerGlossaryOfficialQuestion(1, "2.4", 0, 0);
  assert.equal(recorded.length, 1);
  assert.equal(recorded[0].sessionId, "fgv-lesson");
  assert.equal(recorded[0].correct, true);
  assert.ok(buttons.every(button => button.disabled));
  assert.match(feedback.innerHTML, /Você acertou.*Gabarito cadastrado: E.*Histórico indisponível.*Comentário da questão/);
});
