const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const bankStart = html.indexOf("const K=");
const bankEnd = html.indexOf("const LS=", bankStart);
const bank = vm.createContext({});
vm.runInContext(`${html.slice(bankStart, bankEnd)}\nthis.K=K;this.Q=Q;this.AN=AN;`, bank);

const sandbox = vm.createContext({});
sandbox.globalThis = sandbox;
for (const file of ["part-1.js", "part-2.js", "part-3.js", "part-4.js", "render.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, "official-commentary", file), "utf8"), sandbox);
}
const commentary = sandbox.PCMG_OFFICIAL_COMMENTARY;
const render = sandbox.PCMG_OFFICIAL_COMMENTARY_HTML;

const NEGATIVE_QUESTIONS = new Set([6, 7, 9, 19, 20, 30, 49, 63]);
const LETTERS = "ABCDE";

test("every one of the 70 official questions has a complete commentary", () => {
  for (let number = 1; number <= 70; number++) {
    const entry = commentary[number];
    assert.ok(entry, `question ${number} has no commentary`);
    for (const field of ["core", "why"]) {
      assert.ok(typeof entry[field] === "string" && entry[field].length > 40, `question ${number}: ${field}`);
    }
    for (const letter of LETTERS) {
      assert.ok(entry.options?.[letter]?.length > 8, `question ${number}: option ${letter}`);
    }
    assert.ok(entry.diagram || entry.example, `question ${number} needs an example or a diagram`);
  }
  assert.equal(Object.keys(commentary).length, 70);
});

test("each commentary marks the same answer as the official key", () => {
  for (let number = 1; number <= 70; number++) {
    const key = bank.K[number - 1];
    const options = commentary[number].options;
    const negative = NEGATIVE_QUESTIONS.has(number);
    for (const letter of LETTERS) {
      const text = options[letter];
      if (letter === key) {
        const wrongStart = negative ? /^(Correta|Adequada|Corretamente)/ : /^Errada/;
        assert.doesNotMatch(text, wrongStart, `question ${number}: key ${key} reads as wrong`);
      } else {
        const wrongStart = negative ? /^Errada/ : /^Correta\./;
        assert.doesNotMatch(text, wrongStart, `question ${number}: option ${letter} contradicts key ${key}`);
      }
    }
  }
});

test("diagrams are well formed and the renderer marks key and chosen options", () => {
  for (let number = 1; number <= 70; number++) {
    const diagram = commentary[number].diagram;
    if (!diagram) continue;
    assert.ok(diagram.title, `question ${number}: diagram title`);
    if (diagram.type === "flow") {
      assert.ok(Array.isArray(diagram.steps) && diagram.steps.length >= 2, `question ${number}: flow steps`);
    } else {
      assert.equal(diagram.type, "table", `question ${number}: diagram type`);
      for (const row of diagram.rows) assert.equal(row.length, diagram.head.length, `question ${number}: table row width`);
    }
  }
  const rendered = render(1, "E", "A");
  assert.match(rendered, /Por que a resposta é E/);
  assert.match(rendered, /class="ok"[^>]*><b>E<\/b>/);
  assert.match(rendered, /class="bad"[^>]*><b>A<\/b>/);
  assert.match(rendered, /oc-diagram/);
  assert.equal(render(999, "A", "B"), "");
});

test("the annulled question and every official question tag remain consistent", () => {
  assert.deepEqual(Array.from(bank.AN), [58]);
  const tagged = new Set([...html.matchAll(/\{exam:"pcmg2025",number:(\d+)/g)].map(match => Number(match[1])));
  for (let number = 1; number <= 70; number++) assert.ok(tagged.has(number), `question ${number} is not inside any subject tag`);
});
