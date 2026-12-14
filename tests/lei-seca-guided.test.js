const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const data = html.slice(html.indexOf("const LS=["), html.indexOf("const GL=["));
const functions = html.slice(html.indexOf("function startLeiSeca(){"), html.indexOf("function redo(){"));

function setup() {
  const elements = new Map();
  const records = [];
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      innerHTML: "", textContent: "", className: "",
      buttons: [{disabled: false}, {disabled: false}, {disabled: false}],
      querySelectorAll() { return this.buttons; }
    });
    return elements.get(id);
  };
  const context = vm.createContext({
    $: element, records, clearInterval() {}, tick: null,
    window: {scrollTo() {}}, practiceShuffle: items => [...items].reverse(),
    newStudySessionId: () => "guided-session", studyHistoryWarning: "",
    recordStudyAnswers: entries => records.push(...entries)
  });
  vm.runInContext(`${data}
    let lsOrder=[],lsState=Array(LS.length).fill(null),lsChoiceOrder=[],leiSecaSessionId="";
    ${functions}
    this.inspect = () => ({LS, LS_GUIDES, LS_GUIDED, lsOrder, lsState, lsChoiceOrder});`, context);
  return {context, element, records};
}

test("cada dispositivo tem explicação, exemplo resolvido, alternativas específicas e fonte oficial", () => {
  const {context, element} = setup();
  context.startLeiSeca();
  const {LS, LS_GUIDES, LS_GUIDED, lsChoiceOrder} = context.inspect();
  assert.equal(LS_GUIDES.length, LS.length);
  assert.equal(LS_GUIDED.length, LS.length);
  for (let i = 0; i < LS.length; i++) {
    const item = LS_GUIDED[i];
    assert.ok(item.prompt && LS_GUIDES[i]);
    assert.equal(item.wrong.length, 2);
    assert.equal(new Set([item.correct || LS[i].answers[0], ...item.wrong]).size, 3);
    assert.deepEqual(Array.from(lsChoiceOrder[i]).sort(), [0, 1, 2]);
  }
  const page = element("app").innerHTML;
  assert.match(page, /<details open><summary>2\. Exemplo resolvido/);
  assert.match(page, /1\. Entenda:/);
  assert.match(page, /3\. Pratique:/);
  assert.match(page, /prática guiada, não um simulado/);
  assert.match(page, /almg\.gov\.br\/legislacao-mineira/);
  assert.match(page, /planalto\.gov\.br\/ccivil_03\/decreto-lei\/del3689\.htm/);
  assert.doesNotMatch(page, /placeholder="Digite a expressão/);
});

test("primeira resposta é corrigida, registrada uma vez e preservada na rodada", () => {
  const {context, element, records} = setup();
  context.startLeiSeca();
  context.answerLeiSeca(0, 1);
  assert.equal(records.length, 1);
  assert.equal(records[0].correct, false);
  assert.match(records[0].source, /prática guiada/);
  assert.match(element("lei-feedback-0").textContent, /Ainda não.*imparcialidade/);
  assert.ok(element("lei-options-0").buttons.every(button => button.disabled));
  assert.match(element("lei-score").textContent, /0\/21 corretas · 1 respondidas/);
  context.answerLeiSeca(0, 0);
  assert.equal(records.length, 1);
  assert.equal(context.inspect().lsState[0], false);
  context.answerLeiSeca(20, 0);
  assert.equal(records.length, 2);
  assert.equal(records[1].correct, true);
  assert.match(element("lei-feedback-20").textContent, /exame de corpo de delito/);
  assert.match(element("lei-score").textContent, /1\/21 corretas · 2 respondidas/);
  context.leiSecaUI();
  assert.match(element("app").innerHTML, /Ainda não\. Resposta: imparcialidade/);
  context.startLeiSeca();
  assert.equal(context.inspect().lsState[0], null);
});

test("falhas do histórico são exibidas sem ocultar a correção", () => {
  const {context, element} = setup();
  context.startLeiSeca();
  context.recordStudyAnswers = () => { context.studyHistoryWarning = "Não foi possível salvar."; };
  context.answerLeiSeca(0, 0);
  assert.match(element("lei-history-warning").textContent, /Não foi possível salvar/);
  assert.match(element("lei-feedback-0").textContent, /Correto/);
});
