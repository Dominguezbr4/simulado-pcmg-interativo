const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const S = require(path.join(__dirname, "smart-schedule.js"));

const HOJE = new Date(2026, 11, 15);
const TODOS_OS_DIAS = [0, 1, 2, 3, 4, 5, 6];
const catalogo = [];
for (const [subjectIndex, nome] of ["Português", "Direito Penal", "Informática"].entries()) {
  for (let n = 1; n <= 6; n++) catalogo.push({aulaId: `${subjectIndex}:${n}`, subjectIndex, disciplina: nome, code: String(n), title: `Aula ${n}`});
}
const pesos = [10, 5, 8];

function armazenamento() {
  const dados = new Map();
  return {get: chave => (dados.has(chave) ? dados.get(chave) : null), set: (chave, valor) => dados.set(chave, valor), dados};
}
function parametros(extra = {}) {
  return {dataProva: "2027-03-15", horasPorDia: 2, diasDaSemana: TODOS_OS_DIAS, disciplinas: [], ...extra};
}
function tentativa(i, correta, aulaId = "0:1") {
  return {questaoId: `q${i}`, aulaId, disciplina: "Português", tema: "Aula 1", respostaDada: "A", correta, data: new Date(2026, 11, 15, 10, i).toISOString(), tempoSeg: null};
}

test("a) um cronograma criado reaparece idêntico ao reabrir", () => {
  const adaptador = armazenamento();
  const repo = S.criarRepositorio(adaptador);
  const resultado = S.refazerCronograma(repo, parametros({nome: "Meu plano"}), catalogo, pesos, HOJE);
  assert.ok(resultado.cronograma);
  const antes = repo.ativo();
  assert.equal(antes.nome, "Meu plano");
  assert.equal(repo.ativoId(), antes.id);
  const reaberto = S.criarRepositorio(adaptador).ativo();
  assert.deepEqual(reaberto, antes);
  assert.ok(reaberto.itens.length > 0 && reaberto.itens.every(i => i.status === "pendente" && i.tipo === "estudo"));
  assert.ok(reaberto.itens.every(i => i.data >= "2026-12-15" && i.data < "2027-03-15"));
});

test("b) três questões respondidas aparecem em Meu Desempenho", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.registrarTentativa(repo, {...tentativa(1, true), id: "t1"});
  S.registrarTentativa(repo, {...tentativa(2, false), id: "t2"});
  S.registrarTentativa(repo, {...tentativa(3, true), id: "t3"});
  assert.equal(S.registrarTentativa(repo, {...tentativa(3, true), id: "t3"}), false);
  const resumo = S.desempenho(repo.tentativas(), repo.aulas(), HOJE);
  assert.equal(resumo.total, 3);
  assert.equal(resumo.acertos, 2);
  assert.ok(Math.abs(resumo.taxa - 2 / 3) < 1e-9);
  assert.equal(resumo.porDisciplina[0].nome, "Português");
  assert.equal(resumo.semanas.at(-1).total, 3);
  assert.deepEqual(S.questoesErradas(repo.tentativas()).map(t => t.questaoId), ["q2"]);
});

test("c) concluir uma aula agenda revisões em +1, +3, +7, +15 e +30 dias", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  const aulaId = repo.ativo().itens[0].aulaId;
  const {revisoes} = S.concluirAula(repo, aulaId, HOJE);
  assert.deepEqual(revisoes, ["2026-12-16", "2026-12-18", "2026-12-22", "2026-12-30", "2027-01-14"]);
  const cronograma = repo.ativo();
  assert.equal(cronograma.itens.find(i => i.aulaId === aulaId && i.tipo === "estudo").status, "feito");
  assert.equal(cronograma.itens.filter(i => i.aulaId === aulaId && i.tipo === "revisao").length, 5);
  assert.equal(repo.aulas().find(a => a.aulaId === aulaId).concluida, true);
  S.concluirAula(repo, aulaId, HOJE);
  assert.equal(repo.ativo().itens.filter(i => i.aulaId === aulaId && i.tipo === "revisao").length, 5, "concluir de novo não duplica");
});

test("c) perto da prova as revisões são comprimidas e nunca passam da data da prova", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros({dataProva: "2026-12-25"}), catalogo, pesos, HOJE);
  const {revisoes} = S.concluirAula(repo, "0:1", HOJE);
  assert.deepEqual(revisoes, ["2026-12-16", "2026-12-17", "2026-12-20", "2026-12-24"]);
  assert.ok(revisoes.every(data => data < "2026-12-25"));
  assert.deepEqual(S.datasDeRevisao("2026-12-24", "2026-12-25", TODOS_OS_DIAS), []);
});

test("as revisões caem em dias disponíveis e respeitam o limite da prova", () => {
  const apenasSegundas = [1];
  const datas = S.datasDeRevisao("2026-12-15", "2027-03-15", apenasSegundas).map(r => r.data);
  assert.ok(datas.every(data => S.fromYmd(data).getDay() === 1));
  const apertado = S.datasDeRevisao("2026-12-15", "2026-12-24", apenasSegundas).map(r => r.data);
  assert.ok(apertado.every(data => data < "2026-12-24"));
});

test("d) refazer o cronograma mantém histórico e aulas concluídas e arquiva o anterior", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  const primeiro = repo.ativo();
  S.concluirAula(repo, "0:1", HOJE);
  S.registrarTentativa(repo, {...tentativa(1, true), id: "t1"});
  S.registrarTentativa(repo, {...tentativa(2, false), id: "t2"});
  const revisoesPendentes = repo.ativo().itens.filter(i => i.tipo === "revisao").length;
  const resultado = S.refazerCronograma(repo, parametros({dataProva: "2027-06-01"}), catalogo, pesos, HOJE);
  assert.ok(resultado.cronograma);
  const segundo = repo.ativo();
  assert.notEqual(segundo.id, primeiro.id);
  assert.equal(repo.ativoId(), segundo.id);
  const antigo = repo.cronogramas().find(c => c.id === primeiro.id);
  assert.equal(antigo.arquivado, true);
  assert.equal(repo.tentativas().length, 2);
  assert.equal(repo.aulas().filter(a => a.concluida).length, 1);
  assert.ok(!segundo.itens.some(i => i.tipo === "estudo" && i.aulaId === "0:1"), "aula concluída não volta a ser agendada");
  assert.equal(segundo.itens.filter(i => i.tipo === "revisao").length, revisoesPendentes, "revisões pendentes são herdadas");
});

test("e) recarregar não perde nenhum dado", () => {
  const adaptador = armazenamento();
  const repo = S.criarRepositorio(adaptador);
  S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  S.concluirAula(repo, "1:1", HOJE);
  S.registrarTentativa(repo, {...tentativa(1, false), id: "t1"});
  const depois = S.criarRepositorio(adaptador);
  assert.deepEqual(depois.ativo(), repo.ativo());
  assert.deepEqual(depois.tentativas(), repo.tentativas());
  assert.deepEqual(depois.aulas(), repo.aulas());
  assert.deepEqual(Object.keys(Object.fromEntries(adaptador.dados)).sort(), ["aulas", "cronogramaAtivoId", "cronogramas", "tentativas"]);
});

test("disciplinas prioritárias aparecem antes e em maior quantidade", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros({disciplinas: [1], horasPorDia: 1}), catalogo, pesos, HOJE);
  const primeiros = repo.ativo().itens.filter(i => i.tipo === "estudo").slice(0, 6).map(i => i.aulaId.split(":")[0]);
  const naPrioritaria = primeiros.filter(s => s === "1").length;
  const semPrioridade = S.criarRepositorio(armazenamento());
  S.refazerCronograma(semPrioridade, parametros({horasPorDia: 1}), catalogo, pesos, HOJE);
  const base = semPrioridade.ativo().itens.filter(i => i.tipo === "estudo").slice(0, 6).filter(i => i.aulaId.startsWith("1:")).length;
  assert.ok(naPrioritaria > base, `${naPrioritaria} deveria superar ${base}`);
});

test("itens vencidos viram atrasados e a visão separa hoje, atrasados e próximos 7 dias", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  const cronograma = repo.ativo();
  const depois = new Date(2026, 11, 18);
  assert.equal(S.atualizarStatus(cronograma, depois), true);
  const visao = S.visoes(cronograma, depois);
  assert.ok(visao.atrasados.length > 0 && visao.atrasados.every(i => i.status === "atrasado" && i.data < "2026-12-18"));
  assert.ok(visao.hoje.every(i => i.data === "2026-12-18"));
  assert.ok(visao.proximos.every(i => i.data > "2026-12-18" && i.data <= "2026-12-25"));
});

test("tema com menos de 70% e ao menos 5 questões ganha uma revisão extra, sem duplicar", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  for (let i = 1; i <= 4; i++) S.registrarTentativa(repo, {...tentativa(i, false), id: `t${i}`});
  assert.equal(S.adaptar(repo, HOJE), 0, "com 4 questões não adapta");
  S.registrarTentativa(repo, {...tentativa(5, true), id: "t5"});
  assert.equal(S.adaptar(repo, HOJE), 1);
  const extra = repo.ativo().itens.filter(i => i.origem === "adaptacao");
  assert.equal(extra.length, 1);
  assert.equal(extra[0].tipo, "revisao");
  assert.ok(extra[0].data > "2026-12-15" && extra[0].data < "2027-03-15");
  assert.equal(S.adaptar(repo, HOJE), 0, "não duplica enquanto a extra está pendente");
});

test("tema com 70% ou mais não ganha revisão extra", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  for (let i = 1; i <= 10; i++) S.registrarTentativa(repo, {...tentativa(i, i <= 7), id: `t${i}`});
  assert.equal(S.adaptar(repo, HOJE), 0);
});

test("desfazer a conclusão reabre o estudo e remove as revisões pendentes", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  S.concluirAula(repo, "0:1", HOJE);
  S.desfazerConclusao(repo, "0:1", HOJE);
  const cronograma = repo.ativo();
  assert.equal(cronograma.itens.filter(i => i.aulaId === "0:1" && i.tipo === "revisao").length, 0);
  assert.notEqual(cronograma.itens.find(i => i.aulaId === "0:1" && i.tipo === "estudo").status, "feito");
  assert.equal(repo.aulas().find(a => a.aulaId === "0:1").concluida, false);
});

test("a migração importa o histórico e as aulas já concluídas uma única vez", () => {
  const repo = S.criarRepositorio(armazenamento());
  const eventos = [
    {id: "e1", answered: true, neutral: false, correct: true},
    {id: "e2", answered: false},
    {id: "e3", answered: true, neutral: true},
    {id: "e4", answered: true, neutral: false, correct: false}
  ];
  const paraTentativa = evento => ({questaoId: evento.id, aulaId: null, disciplina: "X", tema: "Y", respostaDada: null, correta: evento.correct, data: new Date(2026, 11, 14).toISOString(), tempoSeg: null});
  S.migrar(repo, eventos, ["0:1", "1:2"], paraTentativa);
  assert.deepEqual(repo.tentativas().map(t => t.id), ["e1", "e4"]);
  assert.equal(repo.aulas().length, 2);
  S.migrar(repo, [{id: "e9", answered: true, correct: true}], [], paraTentativa);
  assert.equal(repo.tentativas().length, 2, "não importa de novo");
});

test("entradas inválidas são recusadas com mensagem", () => {
  const repo = S.criarRepositorio(armazenamento());
  assert.match(S.refazerCronograma(repo, parametros({dataProva: "2026-12-15"}), catalogo, pesos, HOJE).erro, /depois de hoje/);
  assert.match(S.refazerCronograma(repo, parametros({diasDaSemana: []}), catalogo, pesos, HOJE).erro, /dia da semana/);
  assert.match(S.refazerCronograma(repo, parametros({horasPorDia: 20}), catalogo, pesos, HOJE).erro, /horas/);
  assert.equal(repo.ativo(), null);
});

test("disponibilidade variável por dia distribui aulas conforme as horas informadas", () => {
  const repo = S.criarRepositorio(armazenamento());
  const horasPorDiaSemana = [0, 4, 2, 0, 3, 1, 0];
  const resultado = S.refazerCronograma(repo, parametros({horasPorDia: 2, horasPorDiaSemana, diasDaSemana: [1,2,4,5]}), catalogo, pesos, HOJE);
  assert.ok(resultado.cronograma);
  assert.deepEqual(resultado.cronograma.diasDaSemana, [1,2,4,5]);
  assert.deepEqual(resultado.cronograma.horasPorDiaSemana, horasPorDiaSemana);
  const aulasPorData = new Map();
  for (const item of repo.ativo().itens.filter(i => i.tipo === "estudo")) aulasPorData.set(item.data, (aulasPorData.get(item.data)||0)+1);
  for (const [data, total] of aulasPorData) {
    const dia = S.fromYmd(data).getDay();
    const capacidade = Math.floor(horasPorDiaSemana[dia] * 60 / 40);
    assert.ok(total <= capacidade);
  }
  assert.ok(repo.ativo().itens.every(i => i.tipo !== "estudo" || horasPorDiaSemana[S.fromYmd(i.data).getDay()] > 0));
});

test("disponibilidade zero em todos os dias é recusada sem substituir cronograma", () => {
  const repo = S.criarRepositorio(armazenamento());
  const resultado = S.refazerCronograma(repo, parametros({horasPorDiaSemana: [0,0,0,0,0,0,0], diasDaSemana: []}), catalogo, pesos, HOJE);
  assert.match(resultado.erro, /dia da semana|disponibilidade/);
  assert.equal(repo.ativo(), null);
});

test("revisão de questão nunca é agendada depois da prova nem duplicada", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros({dataProva: "2026-12-20"}), catalogo, pesos, new Date(2026,11,15));
  const cronograma = repo.ativo();
  cronograma.dataProva = "2026-12-20";
  repo.atualizarCronograma(cronograma);
  const tentativa = {questaoId:"q-fim", correta:false, data:"2026-12-19", subjectIndex:0, disciplina:"Português", tema:"Teste"};
  assert.equal(S.agendarRevisaoQuestao(repo, tentativa, new Date(2026,11,19)), false);
  assert.ok(repo.ativo().itens.every(i => i.tipo !== "revisao-questao" || i.data < "2026-12-20"));
});


test("capacidade diária reconhece 1h, 1h30 e 5h no sábado sem usar média semanal", () => {
  const repo = S.criarRepositorio(armazenamento());
  const horasPorDiaSemana = [0, 1, 1.5, 0, 1, 0, 5];
  const diasDaSemana = [1, 2, 4, 6];
  const resultado = S.refazerCronograma(repo, parametros({horasPorDiaSemana, diasDaSemana}), catalogo, pesos, HOJE);
  assert.ok(resultado.cronograma);
  const porDia = new Map();
  for (const item of repo.ativo().itens.filter(i => i.tipo === "estudo")) {
    porDia.set(item.data, (porDia.get(item.data) || 0) + 1);
  }
  assert.equal(porDia.get("2026-12-15"), 2, "terça com 1h30 recebe duas aulas");
  assert.equal(porDia.get("2026-12-17"), 1, "quinta com 1h recebe uma aula");
  assert.equal(porDia.get("2026-12-19"), 7, "sábado com 5h recebe até sete aulas de 40 minutos");
  assert.equal(porDia.get("2026-12-21"), 1, "segunda com 1h recebe uma aula");
});

test("refazer preserva aulas de estudo pendentes, datas e IDs sem duplicar ou exceder a capacidade", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), [catalogo[0]], pesos, HOJE);
  const anterior = repo.ativo();
  const aulaOriginal = anterior.itens.find(i => i.tipo === "estudo");
  aulaOriginal.id = "estudo-preservado-1";
  aulaOriginal.data = "2026-12-21";
  repo.atualizarCronograma(anterior);

  const resultado = S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  assert.ok(resultado.cronograma);
  const novo = repo.ativo();
  const preservada = novo.itens.filter(i => i.tipo === "estudo" && i.aulaId === aulaOriginal.aulaId);
  assert.equal(preservada.length, 1, "a aula pendente aparece uma única vez");
  assert.equal(preservada[0].id, "estudo-preservado-1");
  assert.equal(preservada[0].data, "2026-12-21");
  assert.equal(preservada[0].status, "pendente");

  const porData = new Map();
  for (const item of novo.itens.filter(i => i.tipo === "estudo")) porData.set(item.data, (porData.get(item.data) || 0) + 1);
  for (const [data, total] of porData) {
    const capacidade = Math.floor(2 * 60 / 40);
    assert.ok(total <= capacidade, `data ${data}: ${total} aulas excedem ${capacidade}`);
  }
  assert.ok(!novo.itens.some(i => i.tipo === "estudo" && i.aulaId === aulaOriginal.aulaId && i.id !== "estudo-preservado-1"));
});

test("recupera aula pendente que ficou apenas no cronograma arquivado mais recente", () => {
  const repo = S.criarRepositorio(armazenamento());
  S.refazerCronograma(repo, parametros(), catalogo.slice(1), pesos, HOJE);
  const ativo = repo.ativo();
  const arquivado = {
    ...ativo,
    id: "cronograma-arquivado-com-aula",
    arquivado: true,
    arquivadoEm: "2026-12-20T12:00:00.000Z",
    itens: [{id: "aula-portugues-original", data: "2026-12-21", aulaId: "0:1", tipo: "estudo", status: "pendente"}]
  };
  const todos = repo.cronogramas();
  todos.push(arquivado);
  repo.salvarCronogramas(todos);

  const resultado = S.refazerCronograma(repo, parametros(), catalogo, pesos, HOJE);
  assert.ok(resultado.cronograma);
  const recuperada = repo.ativo().itens.filter(i => i.tipo === "estudo" && i.aulaId === "0:1");
  assert.equal(recuperada.length, 1);
  assert.equal(recuperada[0].id, "aula-portugues-original");
  assert.equal(recuperada[0].data, "2026-12-21");
  assert.equal(recuperada[0].status, "pendente");
});
