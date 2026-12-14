const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const start = html.indexOf("function academyTopicSource(");
const end = html.indexOf("function filterAcademyTopics(", start);
assert.ok(start >= 0 && end > start);
const context = vm.createContext({});
vm.runInContext(html.slice(start, end), context);

test("links each special-law syllabus item to its own official source", () => {
  const paths = [
    "/leis/l7210.htm",
    "/leis/l8072compilada.htm",
    "/leis/l8137.htm",
    "/leis/l9296.htm",
    "/leis/l9503.htm",
    "/leis/2003/l10.826.htm",
    "/_ato2004-2006/2006/lei/l11340.htm",
    "/_ato2004-2006/2006/lei/l11343.htm",
    "/_ato2011-2014/2013/lei/l12850.htm",
    "/_ato2019-2022/2019/lei/l13869.htm",
    "/_ato2019-2022/2019/lei/l13964.htm"
  ];
  paths.forEach((url, index) => {
    const source = context.academyTopicSource(8, {code: `5.7.${index + 1}`, title: "Tema do edital"});
    assert.ok(source.includes(`https://www.planalto.gov.br/ccivil_03${url}`), source);
  });
});

test("links penal and procedural topics to the correct code rather than the general portal", () => {
  for (const code of ["5.1", "5.1.4", "5.2", "5.3.1", "5.4.7"]) {
    assert.match(context.academyTopicSource(8, {code}), /del2848compilado\.htm/);
  }
  for (const code of ["5.5", "5.5.15", "5.6", "5.6.13"]) {
    assert.match(context.academyTopicSource(8, {code}), /del3689\.htm/);
  }
  assert.match(context.academyTopicSource(4, {code: "1.1.3"}), /l8429compilada\.htm/);
  assert.match(context.academyTopicSource(4, {code: "1.1.3"}), /constituicao\/constituicao\.htm/);
});

test("organic-law lessons explain institutional principles and limits of competence", () => {
  const start = html.indexOf("const PCMG_ORGANIC_LAW_TOPIC_LESSONS={");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const lessonContext = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.lessons=PCMG_ORGANIC_LAW_TOPIC_LESSONS;`, lessonContext);
  const general = lessonContext.lessons["4.2.1"];
  const preliminary = lessonContext.lessons["4.2.1.1"];
  const competence = lessonContext.lessons["4.2.1.2"];
  assert.match(general.lesson, /art\. 2º.*art\. 4º.*art\. 14/s);
  assert.match(preliminary.lesson, /sigilo.*direitos/s);
  assert.match(competence.lesson, /competência da União.*militares/s);
  assert.match(competence.lesson, /Representar significa formular o pedido.*não equivale a decretar/s);
  assert.match(competence.lesson, /primazia do Perito Criminal.*preservação/s);
  for (const lesson of [general, preliminary, competence]) {
    assert.match(lesson.reference, /almg\.gov\.br\/legislacao-mineira\/texto\/LCP\/129\/2013\/atualizado/);
    assert.equal(lesson.practiceQuestions.length, 3);
  }
});

test("highlights 2026 changes only in the relevant topics", () => {
  for (const [subject, code] of [[6, "3.7.1"], [8, "5.4"], [8, "5.7.2"], [8, "5.7.7"]]) {
    assert.match(context.academyTopicSource(subject, {code}), /l15384\.htm/);
  }
  assert.match(context.academyTopicSource(8, {code: "5.7.7"}), /l15411\.htm/);
  assert.match(context.academyTopicSource(8, {code: "5.7.7"}), /l15412\.htm/);
  assert.match(context.academyTopicSource(8, {code: "5.7.7"}), /l15380\.htm/);
  assert.match(context.academyTopicSource(8, {code: "5.7.7"}), /l15438\.htm/);
  assert.match(context.academyTopicSource(6, {code: "3.6.1"}), /l15438\.htm/);
  assert.match(context.academyTopicSource(7, {code: "4.3"}), /l15438\.htm/);
  for (const [subject, code] of [[6, "3.7.2"], [8, "5.4.1"]]) {
    assert.match(context.academyTopicSource(subject, {code}), /l15397\.htm/);
  }
  for (const [subject, code] of [[6, "3.7.3"], [8, "5.4.3"], [8, "5.7.2"], [8, "5.7.9"]]) {
    assert.match(context.academyTopicSource(subject, {code}), /l15487\.htm/);
  }
  for (const code of ["5.7.1", "5.7.2", "5.7.6", "5.7.8", "5.7.9"]) {
    assert.match(context.academyTopicSource(8, {code}), /l15358\.htm/);
  }
  assert.doesNotMatch(context.academyTopicSource(8, {code: "5.7.8"}), /l15411\.htm/);
});

test("the Maria da Penha question and lesson cover violence vicária", () => {
  const marker = '<script type="application/json" id="pcmg-question-bank">';
  const begin = html.indexOf(marker) + marker.length;
  assert.ok(begin >= marker.length);
  const bank = JSON.parse(html.slice(begin, html.indexOf("</script>", begin)));
  const topic = bank.topics.find(entry => entry.subject === 8 && entry.code === "5.7.7");
  assert.equal(topic.questions.length, 3);
  const exercise = topic.questions.find(question => question.label === "Violência vicária");
  assert.ok(exercise);
  assert.match(exercise.options[exercise.answer], /vicária/i);
  assert.match(exercise.explanation, /15\.384\/2026/);
  assert.match(html, /física, psicológica, sexual, patrimonial, moral e vicária/);
});
