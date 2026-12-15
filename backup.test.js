const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const B = require(path.join(__dirname, "..", "backup.js"));

function armazenamento(inicial = {}) {
  const dados = new Map(Object.entries(inicial));
  return {getItem: k => (dados.has(k) ? dados.get(k) : null), setItem: (k, v) => dados.set(k, String(v)), dados};
}
const historico = respostas => JSON.stringify({version: 1, answers: respostas});
const resposta = (id, quando, certa = true) => ({id, sessionId: "s", subjectIndex: 0, subjectName: "Língua Portuguesa", topic: "1.1 · X", exerciseId: id, source: "t", answered: true, correct: certa, neutral: false, answeredAt: quando});
const perfis = dono => JSON.stringify({version: 1, legacyOwner: dono, profiles: [{id: "p1", name: "Felipe"}, {id: "p2", name: "Caio"}, {id: "p3", name: "Amanda"}, {id: "p4", name: "Bianca"}]});

function sitioAntigo() {
  return armazenamento({
    pcmg_profiles_v1: perfis("p3"),
    pcmg_study_history_v1: historico([resposta("a1", 1), resposta("a2", 2, false)]),
    "pcmg_study_history_v1::profile:p1": historico([resposta("f1", 3)]),
    "pcmg_study_history_v1::profile:p2": historico([resposta("c1", 4), resposta("c2", 5)]),
    "pcmg_study_history_v1::profile:p4": historico([resposta("b1", 6)]),
    pcmg_academy_progress_v1: JSON.stringify({"0:topic-1-1": true}),
    "pcmg_academy_progress_v1::profile:p1": JSON.stringify({"2:topic-3-1": true})
  });
}

test("exportar traz os quatro perfis com os nomes, mesmo quando um deles guarda os dados sem sufixo", () => {
  const backup = B.exportar(sitioAntigo(), "https://exemplo.github.io");
  assert.equal(backup.app, "pcmg-estudos");
  assert.deepEqual(Object.keys(backup.perfis).sort(), ["p1", "p2", "p3", "p4"]);
  assert.equal(backup.perfis.p3.nome, "Amanda");
  assert.equal(JSON.parse(backup.perfis.p3.dados.pcmg_study_history_v1).answers.length, 2);
  assert.equal(JSON.parse(backup.perfis.p2.dados.pcmg_study_history_v1).answers.length, 2);
  assert.equal(JSON.parse(backup.perfis.p1.dados.pcmg_study_history_v1).answers[0].id, "f1");
});

test("importar num navegador vazio devolve os dados de cada aluno ao perfil certo", () => {
  const backup = B.exportar(sitioAntigo());
  const analise = B.analisar(JSON.stringify(backup));
  assert.equal(analise.ok, true);
  assert.deepEqual(analise.resumo.map(r => [r.nome, r.respostas]), [["Felipe", 1], ["Caio", 2], ["Amanda", 2], ["Bianca", 1]]);
  const novo = armazenamento();
  const relatorio = B.importar(novo, analise.backup);
  assert.equal(relatorio.length, 4);
  const lido = (perfil, base = "pcmg_study_history_v1") => JSON.parse(novo.getItem(B.chave(novo, perfil, base)));
  assert.equal(lido("p3").answers.length, 2, "Amanda continua dona dos dados sem sufixo");
  assert.equal(lido("p1").answers[0].id, "f1");
  assert.deepEqual(lido("p2").answers.map(r => r.id), ["c1", "c2"]);
  assert.equal(lido("p4").answers[0].id, "b1");
  assert.deepEqual(lido("p1", "pcmg_academy_progress_v1"), {"2:topic-3-1": true});
  assert.equal(JSON.parse(novo.getItem("pcmg_profiles_v1")).legacyOwner, "p3");
});

test("importar num navegador que já tem outro dono dos dados não troca os perfis de lugar", () => {
  const novo = armazenamento({pcmg_profiles_v1: perfis("p1"), pcmg_study_history_v1: historico([resposta("novo-felipe", 10)])});
  B.importar(novo, B.analisar(JSON.stringify(B.exportar(sitioAntigo()))).backup);
  const historicoDe = perfil => JSON.parse(novo.getItem(B.chave(novo, perfil, "pcmg_study_history_v1"))).answers.map(r => r.id);
  assert.ok(historicoDe("p1").includes("novo-felipe") && historicoDe("p1").includes("f1"));
  assert.deepEqual(historicoDe("p3").sort(), ["a1", "a2"]);
  assert.deepEqual(historicoDe("p2").sort(), ["c1", "c2"]);
});

test("importar duas vezes não duplica respostas, aulas nem tentativas", () => {
  const backup = B.analisar(JSON.stringify(B.exportar(sitioAntigo()))).backup;
  const novo = armazenamento();
  B.importar(novo, backup);
  const antes = JSON.stringify([...novo.dados.entries()].sort());
  const relatorio = B.importar(novo, backup);
  assert.equal(JSON.stringify([...novo.dados.entries()].sort()), antes);
  assert.ok(relatorio.every(r => r.adicionadas === 0));
});

test("o histórico mesclado fica ordenado e nenhuma resposta existente se perde", () => {
  const novo = armazenamento({pcmg_profiles_v1: perfis("p1"), pcmg_study_history_v1: historico([resposta("x", 100), resposta("y", 200)])});
  const fonte = armazenamento({pcmg_profiles_v1: perfis("p1"), pcmg_study_history_v1: historico([resposta("a", 50), resposta("x", 100)])});
  B.importar(novo, B.analisar(JSON.stringify(B.exportar(fonte))).backup);
  assert.deepEqual(JSON.parse(novo.getItem("pcmg_study_history_v1")).answers.map(r => r.id), ["a", "x", "y"]);
});

test("cronogramas, tentativas e aulas são mesclados e o cronograma ativo atual é preservado", () => {
  const cronograma = id => ({id, nome: "N", criadoEm: "2026-12-15T00:00:00Z", dataProva: "2027-03-15", horasPorDia: 2, diasDaSemana: [1, 2], disciplinas: [0], itens: [{id: "it-1", data: "2026-12-16", aulaId: "0:1.1", tipo: "estudo", status: "pendente"}], arquivado: false});
  const tent = id => ({id, questaoId: "q", aulaId: "0:1.1", disciplina: "D", tema: "T", respostaDada: "A", correta: true, data: "2026-12-15T10:00:00.000Z", tempoSeg: null});
  const novo = armazenamento({pcmg_profiles_v1: perfis("p1"), cronogramas: JSON.stringify([cronograma("cr-atual")]), cronogramaAtivoId: JSON.stringify("cr-atual"), tentativas: JSON.stringify([tent("t1")]), aulas: JSON.stringify([{aulaId: "0:1.1", concluida: false, dataConclusao: null}])});
  const fonte = armazenamento({pcmg_profiles_v1: perfis("p1"), cronogramas: JSON.stringify([cronograma("cr-antigo")]), cronogramaAtivoId: JSON.stringify("cr-antigo"), tentativas: JSON.stringify([tent("t1"), tent("t2")]), aulas: JSON.stringify([{aulaId: "0:1.1", concluida: true, dataConclusao: "2026-12-10"}])});
  B.importar(novo, B.analisar(JSON.stringify(B.exportar(fonte))).backup);
  assert.deepEqual(JSON.parse(novo.getItem("cronogramas")).map(c => c.id), ["cr-atual", "cr-antigo"]);
  assert.equal(JSON.parse(novo.getItem("cronogramaAtivoId")), "cr-atual");
  assert.equal(JSON.parse(novo.getItem("tentativas")).length, 2);
  assert.deepEqual(JSON.parse(novo.getItem("aulas")), [{aulaId: "0:1.1", concluida: true, dataConclusao: "2026-12-10"}]);
});

test("arquivos inválidos ou perigosos são recusados ou higienizados", () => {
  assert.equal(B.analisar("").ok, false);
  assert.equal(B.analisar("não é json").ok, false);
  assert.equal(B.analisar(JSON.stringify({app: "outro", versao: 1, perfis: {}})).ok, false);
  assert.equal(B.analisar(JSON.stringify({app: "pcmg-estudos", versao: 1, perfis: {}})).ok, false);
  const malicioso = {app: "pcmg-estudos", versao: 1, perfis: {p1: {nome: "x", dados: {
    cronogramas: JSON.stringify([{id: "cr-1", dataProva: "2027-01-01", itens: [{id: "');alert(1);('", data: "2026-12-16", aulaId: "0:1", tipo: "estudo", status: "pendente"}, {id: "ok-1", data: "2026-12-16", aulaId: "0:1", tipo: "estudo", status: "pendente"}]}]),
    chaveDesconhecida: "1"
  }}}};
  const novo = armazenamento();
  B.importar(novo, B.analisar(JSON.stringify(malicioso)).backup);
  assert.deepEqual(JSON.parse(novo.getItem("cronogramas"))[0].itens.map(i => i.id), ["ok-1"]);
  assert.equal(novo.getItem("chaveDesconhecida"), null);
});
