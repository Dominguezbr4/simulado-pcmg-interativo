const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {create} = require("../profiles.js");

function storage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.has(key) ? data.get(key) : null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: key => data.delete(key),
    data
  };
}

test("first chosen profile keeps legacy data; other profiles remain isolated across reloads", () => {
  const store = storage({pcmg_study_history_v1: "old history", pcmg_sim_v1: "old exam"});
  const first = create(store);
  assert.deepEqual(first.list().map(profile => profile.name), ["Felipe", "Caio", "Amanda", "Bianca"]);
  assert.throws(() => first.key("pcmg_study_history_v1"), /Selecione/);
  first.select("p3", "Ana");
  assert.equal(store.getItem(first.key("pcmg_study_history_v1")), "old history");
  assert.equal(store.getItem(first.key("pcmg_sim_v1")), "old exam");
  first.select("p1", "Bia");
  assert.equal(store.getItem(first.key("pcmg_study_history_v1")), null);
  store.setItem(first.key("pcmg_study_history_v1"), "Bia history");
  first.select("p2", "Caio");
  assert.equal(store.getItem(first.key("pcmg_study_history_v1")), null);
  first.select("p4", "Dani");
  assert.equal(store.getItem(first.key("pcmg_study_history_v1")), null);

  const reload = create(store);
  assert.equal(reload.current(), null);
  assert.deepEqual(reload.list().map(profile => profile.name), ["Bia", "Caio", "Ana", "Dani"]);
  reload.select("p3", "Ana");
  assert.equal(store.getItem(reload.key("pcmg_study_history_v1")), "old history");
  reload.select("p1", "Beatriz");
  assert.equal(store.getItem(reload.key("pcmg_study_history_v1")), "Bia history");
  assert.equal(store.getItem("pcmg_study_history_v1"), "old history");
});

test("invalid or inaccessible profile configuration never replaces existing data", () => {
  const store = storage({pcmg_profiles_v1: "broken", pcmg_study_history_v1: "preserve"});
  const profiles = create(store);
  assert.throws(() => profiles.list());
  assert.throws(() => profiles.select("p1", "Ana"));
  assert.equal(store.getItem("pcmg_profiles_v1"), "broken");
  assert.equal(store.getItem("pcmg_study_history_v1"), "preserve");
  const failing = create({getItem: () => null, setItem: () => { throw new Error("quota"); }});
  assert.throws(() => failing.select("p1", "Ana"), /quota/);
  assert.equal(failing.current(), null);
  assert.throws(() => create(storage()).select("p5", "Ana"));
  assert.throws(() => create(storage()).select("p1", "   "));
});

test("actual performance recording and saved state are isolated by selected profile", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const start = html.indexOf("function loadStudyHistory(){");
  const end = html.indexOf("function studyHistoryStats(){", start);
  assert.ok(start >= 0 && end > start);
  const store = storage();
  const profiles = create(store);
  const context = vm.createContext({
    localStorage: store, profileStorageKey: key => profiles.key(key),
    STUDY_HISTORY_KEY: "pcmg_study_history_v1", MAX_STUDY_HISTORY: 10000,
    S: [[0, 0, "Português"]], studyHistoryWarning: "", studyHistoryReadFailed: false
  });
  vm.runInContext(html.slice(start, end), context);
  profiles.select("p1", "Ana");
  context.recordStudyAnswers([{sessionId:"s1", subjectIndex:0, exerciseId:"q1", answered:true, correct:true}]);
  profiles.select("p2", "Bia");
  assert.equal(context.loadStudyHistory().answers.length, 0);
  context.recordStudyAnswers([{sessionId:"s2", subjectIndex:0, exerciseId:"q1", answered:true, correct:false}]);
  assert.equal(context.loadStudyHistory().answers[0].correct, false);
  profiles.select("p1", "Ana");
  assert.equal(context.loadStudyHistory().answers.length, 1);
  assert.equal(context.loadStudyHistory().answers[0].correct, true);
  const keys = ["KEY", "PLAN_DONE_KEY", "PLAN_SETTINGS_KEY", "PRACTICE_KEY", "OTHER_ANSWERS_KEY", "ACADEMY_PROGRESS_KEY", "STUDY_HISTORY_KEY"];
  for (const key of keys) {
    assert.match(html, new RegExp(`localStorage\\.(?:getItem|setItem|removeItem)\\(profileStorageKey\\(${key}\\)`));
    assert.doesNotMatch(html, new RegExp(`localStorage\\.(?:getItem|setItem|removeItem)\\(${key}[,)]`));
  }
});
