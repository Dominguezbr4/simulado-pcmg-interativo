const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root, "study-modules.js"), "utf8"), context);
const modules = vm.runInContext("PCMG_STUDY_MODULES", context);
const scopes = vm.runInContext("PCMG_TOPIC_LESSON_SCOPES", context);

test("labels inline lesson exercises as author-created", () => {
  assert.match(html, /<b>Questão autoral de fixação<\/b>/);
});

test("adds a detailed, source-based lesson and original question for treatment pronouns", () => {
  const lesson = modules.find(unit => unit.id === "portugues-tratamento");
  assert.ok(lesson);
  assert.equal(lesson.subject, 0);
  assert.match(lesson.content, /concordância gramatical na terceira pessoa/);
  assert.match(lesson.lesson, /Vossa ou Sua/);
  assert.match(lesson.lesson, /Magnificência.*Eminência.*Santidade/);
  assert.match(lesson.example, /delegada.*convocada/);
  assert.match(lesson.reference, /Manual de Redação da Presidência/);
  assert.ok(lesson.exercise.options[lesson.exercise.answer].includes("Vossa Senhoria analisou"));
  const scoped = scopes[0].find(([code]) => code === "1.1.4.2");
  assert.deepEqual(Array.from(scoped), ["1.1.4.2", "portugues-tratamento"]);
});

test("teaches interpretation and typology through worked distinctions before practice", () => {
  const start = html.indexOf("const PCMG_TOPIC_LESSONS_BY_CODE={");
  const end = html.indexOf('  "0:1.1.2":', start);
  assert.ok(start >= 0 && end > start);
  const lessonsContext = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}};this.lessons=PCMG_TOPIC_LESSONS_BY_CODE;`, lessonsContext);
  const reading = lessonsContext.lessons["0:1.1"];
  const typology = lessonsContext.lessons["0:1.1.1"];
  assert.match(reading.lesson, /Informação explícita.*Inferência.*Pressuposto e subentendido/s);
  assert.match(reading.lesson, /tempo em causa/);
  assert.match(reading.example, /não há informação suficiente/);
  assert.match(typology.lesson, /Narração.*Descrição.*Dissertação.*Injunção/s);
  assert.match(typology.lesson, /relatório pode narrar diligências e descrever/);
  assert.match(typology.answer, /descrição.*argumentativa/i);
});

test("provides an umbrella lesson for Portuguese linguistic knowledge", () => {
  const start = html.indexOf('PCMG_TOPIC_LESSONS_BY_CODE["0:1.2"]=');
  const end = html.indexOf("\nconst PCMG_ORGANIC_LAW_TOPIC_LESSONS", start);
  assert.ok(start >= 0 && end > start);
  const lessonContext = vm.createContext({PCMG_TOPIC_LESSONS_BY_CODE: {}});
  vm.runInContext(html.slice(start, end), lessonContext);
  const supplementalStart = html.indexOf("const PCMG_PORTUGUESE_TOPIC_LESSONS=");
  const supplementalEnd = html.indexOf("\nconst PCMG_SPECIAL_TOPIC_FACTS=", supplementalStart);
  assert.ok(supplementalStart >= 0 && supplementalEnd > supplementalStart);
  vm.runInContext(html.slice(supplementalStart, supplementalEnd), lessonContext);
  const lesson = lessonContext.PCMG_TOPIC_LESSONS_BY_CODE["0:1.2"];
  assert.equal(lesson.id, "portugues-conhecimentos-linguisticos");
  assert.match(lesson.lesson, /Padrão formal.*Texto e discurso.*Semântica.*Pontuação.*Sintaxe/s);
  assert.match(lesson.example, /concessão.*vírgula.*conectivo/);
  assert.match(lesson.reference, /Edital PCMG\/FGV.*Manual de Redação/);
  assert.ok(lesson.exercise.options[lesson.exercise.answer].startsWith("Concessão"));
});

test("provides topic-specific teaching for cohesion, percentages and digital threats", () => {
  const topicStart = html.indexOf("const PCMG_TOPIC_LESSONS_BY_CODE={");
  const topicEnd = html.indexOf("\n};", topicStart) + 3;
  const mathStart = html.indexOf("const PCMG_RLM_TOPIC_LESSONS={", topicEnd);
  const mathEnd = html.indexOf("\n};", mathStart) + 3;
  assert.ok(topicStart >= 0 && topicEnd > topicStart && mathStart > topicEnd && mathEnd > mathStart);
  const lessonContext = vm.createContext({});
  vm.runInContext(`${html.slice(topicStart, topicEnd)}\n${html.slice(mathStart, mathEnd)}\nthis.topics=PCMG_TOPIC_LESSONS_BY_CODE;this.math=PCMG_RLM_TOPIC_LESSONS;`, lessonContext);
  assert.match(lessonContext.topics["0:1.1.2"].lesson, /Referência.*Conectivos.*Coerência/s);
  assert.match(lessonContext.math["2.3"].lesson, /0,90.*Juros simples.*Juros compostos/s);
  assert.match(lessonContext.math["2.1"].lesson, /condicional.*contrapositiva.*Quantificadores/s);
  assert.match(lessonContext.math["2.3"].example, /19%/);
  assert.match(lessonContext.math["2.4"].lesson, /razão preço\/quantidade.*produto trabalhadores×tempo.*tarefas não divisíveis/s);
  assert.match(lessonContext.math["2.5"].lesson, /1 m²=.*10.000 cm².*1 m³=1.000 L.*1h30min são 90 minutos/s);
  assert.match(lessonContext.math["2.2"].lesson, /interseção.*união.*Complemento.*exatamente uma/is);
  assert.match(lessonContext.math["2.6"].lesson, /exclusividade.*imediatamente antes.*todas as soluções possíveis/is);
  assert.match(lessonContext.math["2.7"].lesson, /contraexemplo.*várias continuações.*orientação/is);
  assert.match(lessonContext.math["2.8"].lesson, /escala.*variação percentual.*pontos percentuais.*causa/is);
  assert.match(lessonContext.math["2.10"].lesson, /multiplicativo.*Ordem.*equiprováveis.*Sabendo que.*Sem reposição/is);
  assert.match(lessonContext.math["2.9"].lesson, /matriz.*mesma ordem.*escalar.*multiplicação/is);
  assert.match(lessonContext.math["2.11"].lesson, /ângulos.*pentágono.*Perímetro.*altura.*Pitágoras/is);
  assert.match(lessonContext.math["2.12"].lesson, /Média.*Mediana.*Moda.*Desvio padrão.*n−1/is);
  assert.match(lessonContext.math["2.13"].lesson, /Quadrantes.*distância.*catetos.*ponto médio/is);
  assert.match(lessonContext.math["2.14"].lesson, /premissas.*contraexemplo.*condicional.*Q segue.*Q verdadeiro não prova P/is);
  assert.match(lessonContext.topics["2:3.7.1"].lesson, /worm.*Ransomware.*Phishing.*HTTPS/s);
  assert.match(lessonContext.topics["2:3.7.1"].answer, /não confirma.*sem instalar vírus/i);
});

test("keeps instructional material available across all syllabus subjects", () => {
  assert.deepEqual([...new Set(modules.map(unit => unit.subject))].sort((a, b) => a - b), Array.from({length: 12}, (_, index) => index));
  assert.ok(modules.every(unit => unit.content && unit.example && unit.check && unit.answer && unit.reference));
});

test("keeps a study module's detailed lesson when building academy units", () => {
  const start = html.indexOf("function academyLessonUnits(subject){");
  const end = html.indexOf("\nfunction academyDisplayUnits", start);
  assert.ok(start >= 0 && end > start);
  const lessonContext = vm.createContext({
    ACADEMY_CURRICULUM: [],
    PCMG_STUDY_MODULES: [{subject:4,id:"sample",content:"Short summary",lesson:"Detailed lesson"}],
  });
  vm.runInContext(html.slice(start, end), lessonContext);
  const unit = lessonContext.academyLessonUnits(4)[0];
  assert.equal(unit.content, "Short summary");
  assert.equal(unit.lesson, "Detailed lesson");
});

test("connects detailed police-law modules to their glossary tags", () => {
  const start = html.indexOf("const PCMG_ORGANIC_LAW_MORE={");
  const end = html.indexOf("\nconst PCMG_ADMINISTRATIVE_MORE=", start);
  const relatedStart = html.indexOf("function academyRelatedLesson(subject,topic){");
  const relatedEnd = html.indexOf("\nfunction academyTopicTrail(", relatedStart);
  assert.ok(start >= 0 && end > start && relatedStart >= 0 && relatedEnd > relatedStart);
  const expected = {
    "4.1.1.1": "pcmg-escopo-disciplinar",
    "4.1.1.1.1": "pcmg-transgressions",
    "4.1.1.1.1.1": "pcmg-transgressions",
    "4.1.1.1.1.2": "pcmg-transgressions-circumstances",
    "4.1.1.1.2": "pcmg-penalidades",
    "4.1.1.1.8": "pcmg-revisao-disciplinar",
    "4.2.3.2.2": "pcmg-indenizacoes",
    "4.2.3.3": "pcmg-remocao",
    "4.2.4.2": "pcmg-ingresso",
    "4.2.4.3": "pcmg-estagio",
    "4.2.4.4": "pcmg-desenvolvimento",
    "4.2.6": "pcmg-anexo-i",
    "4.2.7": "pcmg-anexo-ii",
    "4.2.8": "pcmg-anexo-iii",
  };
  const topics = Object.keys(expected);
  const lessonContext = vm.createContext({
    PCMG_STUDY_MODULES: modules,
    PCMG_TOPIC_LESSONS_BY_CODE: {},
    PCMG_EDITAL_TOPICS: [null, null, null, {topics: topics.map(code => ({code, title: `Tag ${code}`}))}],
  });
  vm.runInContext(html.slice(start, end) + "\n" + html.slice(relatedStart, relatedEnd), lessonContext);
  topics.forEach(code => {
    const topic = {code, title: `Tag ${code}`};
    const lesson = lessonContext.academyRelatedLesson(3, topic);
    const module = modules.find(unit => unit.id === expected[code]);
    assert.equal(lesson.id, `pcmg-${code.replace(/\./g, "-")}`);
    assert.equal(lesson.title, topic.title);
    assert.equal(lesson.lesson, module.lesson);
    assert.equal(lesson.example, module.example);
    assert.equal(lesson.reference, module.reference);
  });
  assert.match(lessonContext.PCMG_TOPIC_LESSONS_BY_CODE["3:4.2.8"].lesson, /números do Anexo III não foram transcritos/);
});

test("connects administrative-law overview tags to their detailed lessons", () => {
  const start = html.indexOf("const PCMG_ADMINISTRATIVE_MORE={");
  const end = html.indexOf("\nconst PCMG_PORTUGUESE_TOPIC_LESSONS=", start);
  assert.ok(start >= 0 && end > start);
  const expected = {
    "1.1.1": "administrativo-administracao",
    "1.1.2": "administrativo-agentes",
    "1.1.4": "administrativo-poderes",
    "1.1.5": "administrativo-fatos-atos",
    "1.1.6": "administrativo-servicos-conceitos",
    "1.1.8": "administrativo-regime",
  };
  const topics = Object.keys(expected).map(code => ({code, title: `Tag ${code}`}));
  const lessonContext = vm.createContext({
    PCMG_STUDY_MODULES: modules,
    PCMG_TOPIC_LESSONS_BY_CODE: {},
    PCMG_EDITAL_TOPICS: [null, null, null, null, {topics}],
  });
  vm.runInContext(html.slice(start, end), lessonContext);
  for (const {code, title} of topics) {
    const lesson = lessonContext.PCMG_TOPIC_LESSONS_BY_CODE[`4:${code}`];
    const module = modules.find(unit => unit.id === expected[code]);
    assert.equal(lesson.id, `administrativo-${code.replace(/\./g, "-")}`);
    assert.equal(lesson.title, title);
    assert.equal(lesson.lesson, module.lesson);
    assert.equal(lesson.example, module.example);
    assert.equal(lesson.reference, module.reference);
  }
  assert.match(lessonContext.PCMG_TOPIC_LESSONS_BY_CODE["4:1.1.4.2"].content, /poder disciplinar/i);
});

test("provides topic-specific practice for disciplinary legal distinctions", () => {
  const marker = '<script type="application/json" id="pcmg-question-bank">';
  const start = html.indexOf(marker);
  const end = html.indexOf("</script>", start);
  assert.ok(start >= 0 && end > start);
  const bank = JSON.parse(html.slice(start + marker.length, end));
  const findQuestion = (code, label) => bank.topics.find(topic => topic.subject === 3 && topic.code === code).questions.find(question => question.label === label);
  const justificante = findQuestion("4.1.1.1.1.2", "Causa justificante");
  const atenuante = findQuestion("4.1.1.1.1.2", "Justificante e atenuante");
  const demissao = findQuestion("4.1.1.1.2", "Hipóteses de demissão");
  const prazo = findQuestion("4.1.1.1.2", "Prazo e forma da ausência");
  const classificacao = findQuestion("4.1.1.1.1.1", "Classificação legal");
  const autoridade = findQuestion("4.1.1.1.1.1", "Classificação e consequência");
  const revisao = findQuestion("4.1.1.1.8", "Legitimidade após falecimento");
  assert.match(justificante.options[justificante.answer], /causa justificante/);
  assert.match(atenuante.options[atenuante.answer], /atenuantes/);
  assert.match(demissao.options[demissao.answer], /atividade remunerada durante licença/);
  assert.match(prazo.options[prazo.answer], /mais de 30 dias consecutivos.*mais de 45 dias interpolados durante um ano/);
  assert.match(classificacao.options[classificacao.answer], /leves, médias e graves/);
  assert.match(autoridade.options[autoridade.answer], /autoridade competente.*fato.*condições.*antecedentes/);
  assert.match(revisao.options[revisao.answer], /não cabe rejeitar.*legitimidade/i);
});

test("maps the police disciplinary syllabus to focused lessons", () => {
  const expected = {
    "4.1": "pcmg-escopo-disciplinar",
    "4.1.1": "pcmg-escopo-disciplinar",
    "4.1.1.1": "pcmg-escopo-disciplinar",
    "4.1.1.1.1": "pcmg-transgressions",
    "4.1.1.1.1.1": "pcmg-transgressions",
    "4.1.1.1.1.2": "pcmg-transgressions-circumstances",
    "4.1.1.1.2": "pcmg-penalidades",
    "4.1.1.1.3": "pcmg-competencia-disciplinar",
    "4.1.1.1.4": "pcmg-medidas-disciplinares",
    "4.1.1.1.5": "pcmg-processo-disciplinar",
    "4.1.1.1.5.1": "pcmg-instauracao-disciplinar",
    "4.1.1.1.5.2": "pcmg-sindicancia",
    "4.1.1.1.5.3": "pcmg-comissoes-disciplinares",
    "4.1.1.1.6": "pcmg-atos-termos-disciplinares",
    "4.1.1.1.7": "pcmg-abandono-cargo",
    "4.1.1.1.8": "pcmg-revisao-disciplinar",
  };
  const subjectScopes = new Map(scopes[3]);
  for (const [code, id] of Object.entries(expected)) {
    assert.equal(subjectScopes.get(code), id, code);
  }
  const moduleIds = [...new Set(Object.values(expected))];
  const lessons = moduleIds.map(id => modules.find(unit => unit.subject === 3 && unit.id === id));
  assert.ok(lessons.every(unit => unit?.lesson && unit.example && unit.exercise?.options?.length === 4));
  assert.equal(new Set(lessons.map(unit => unit.exercise.answer)).size, 4);

  const lessonById = new Map(lessons.map(unit => [unit.id, unit]));
  const introduction = lessonById.get("pcmg-escopo-disciplinar");
  const transgressions = lessonById.get("pcmg-transgressions");
  const circumstances = lessonById.get("pcmg-transgressions-circumstances");
  const penalties = lessonById.get("pcmg-penalidades");
  const competence = lessonById.get("pcmg-competencia-disciplinar");
  const measures = lessonById.get("pcmg-medidas-disciplinares");
  const review = lessonById.get("pcmg-revisao-disciplinar");
  assert.match(introduction.lesson, /art\. 142.*funções de natureza policial/s);
  assert.match(introduction.lesson, /art\. 143.*subordinação hierárquica e funcional/s);
  assert.match(introduction.lesson, /art\. 116 da LC nº 129\/2013 determina que.*arts\. 142 a 205/s);
  assert.match(introduction.lesson, /PLC nº 64\/2021.*arquivado/s);
  assert.match(transgressions.lesson, /leves, médias e graves/);
  assert.match(transgressions.lesson, /intensidade do dolo ou o grau da culpa/);
  assert.match(transgressions.lesson, /autoridade competente para impor a penalidade/);
  assert.match(transgressions.lesson, /art\. 149/);
  assert.match(transgressions.lesson, /35 hipóteses/);
  assert.match(transgressions.lesson, /sempre grave/);
  assert.match(circumstances.lesson, /força maior plenamente comprovado e justificado/);
  assert.match(circumstances.lesson, /confissão espontânea/);
  assert.match(penalties.lesson, /atividade remunerada durante licença para tratamento de saúde/);
  assert.match(penalties.lesson, /mais de 45 dias interpolados durante um ano/);
  assert.match(penalties.lesson, /mais de 30 dias consecutivos/);
  assert.match(penalties.lesson, /não há obrigação de aplicar essas penas na sequência/);
  assert.match(penalties.lesson, /demissão a bem do serviço público.*art\. 159/s);
  assert.match(penalties.lesson, /Cassação de aposentadoria ou disponibilidade.*art\. 160/s);
  assert.match(competence.lesson, /Governador do Estado.*em qualquer caso/s);
  assert.match(competence.lesson, /Superintendentes.*Diretor da Academia de Polícia/s);
  assert.match(competence.lesson, /pessoal diretamente subordinado/s);
  assert.match(measures.lesson, /não poderão exceder 90 dias/s);
  assert.match(measures.lesson, /Órgão Disciplinar da Polícia Civil e o Corregedor Geral de Polícia/s);
  assert.match(review.lesson, /PCMG\/FGV 2025, Q30/);
  assert.match(review.reference, /gabaritodefinitivo_pcgmpinvestigador\.pdf/);
  assert.equal(transgressions.exercise.answer, 0);
  assert.equal(penalties.exercise.answer, 3);
});

test("maps administrative law topics to dedicated lessons and varied practice", () => {
  const expectedScopes = {
    "1.1.1": "administrativo-administracao",
    "1.1.1.1": "administrativo-administracao",
    "1.1.1.2": "administrativo-administracao",
    "1.1.2": "administrativo-agentes",
    "1.1.2.1": "administrativo-agentes",
    "1.1.2.2": "administrativo-agentes",
    "1.1.2.3": "administrativo-agentes",
    "1.1.2.4": "administrativo-agentes",
    "1.1.2.5": "administrativo-agentes",
    "1.1.3": "administrativo-improbidade",
    "1.1.4": "administrativo-poderes",
    "1.1.4.1": "administrativo-poderes",
    "1.1.4.2": "administrativo-poderes",
    "1.1.4.3": "administrativo-poderes",
    "1.1.4.4": "administrativo-poderes",
    "1.1.5": "administrativo-fatos-atos",
    "1.1.5.1": "administrativo-fatos-atos",
    "1.1.5.2": "administrativo-fatos-atos",
    "1.1.5.3": "administrativo-fatos-atos",
    "1.1.5.4": "administrativo-fatos-atos",
    "1.1.5.5": "administrativo-fatos-atos",
    "1.1.6": "administrativo-servicos-conceitos",
    "1.1.6.1": "administrativo-servicos-conceitos",
    "1.1.6.2": "administrativo-servicos-conceitos",
    "1.1.7": "administrativo-responsabilidade",
    "1.1.8": "administrativo-regime",
  };
  const expected = {
    "1.1.1": "administrativo-administracao",
    "1.1.2": "administrativo-agentes",
    "1.1.4": "administrativo-poderes",
    "1.1.5": "administrativo-fatos-atos",
    "1.1.6": "administrativo-servicos-conceitos",
    "1.1.8": "administrativo-regime",
  };
  const subjectScopes = new Map(scopes[4]);
  for (const [code, id] of Object.entries(expectedScopes)) {
    assert.equal(subjectScopes.get(code), id, code);
  }
  for (const [code, id] of Object.entries(expected)) {
    const lesson = modules.find(unit => unit.id === id);
    assert.ok(lesson, id);
    assert.equal(lesson.subject, 4);
    assert.equal(lesson.exercise.options[lesson.exercise.answer].length > 0, true, id);
  }
  assert.match(modules.find(unit => unit.id === "administrativo-regime").lesson, /prerrogativas.*sujeições\/controles/i);
  const answerPositions = [...new Set(Object.values(expected))].map(id => modules.find(unit => unit.id === id).exercise.answer);
  assert.equal(new Set(answerPositions).size, 3);
});

test("teaches computing hardware topics with examples and distinct functions", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const lessonContext = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, lessonContext);
  assert.match(lessonContext.facts["3.1.1"][1], /CPU.*RAM.*Cache.*placa-mãe/s);
  assert.match(lessonContext.facts["3.1.2"][1], /Entrada.*Saída.*Entrada e saída.*multifuncional/s);
  assert.match(lessonContext.facts["3.1.3"][1], /HDD.*SSD.*RAM.*nuvem.*Backup/s);
  for (const code of ["3.1.1", "3.1.2", "3.1.3"]) assert.ok(lessonContext.facts[code][2], code);
});

test("teaches file operations and Linux permissions without conflating them", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const lessonContext = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, lessonContext);
  const facts = lessonContext.facts;
  assert.match(facts["3.1.4"][1], /processo.*escalonador.*kernel.*Aplicativos/is);
  assert.match(facts["3.2"][1], /Copiar.*mover.*Renomear.*backup/is);
  assert.match(facts["3.2.1"][1], /extensão.*não transforma.*enganosa/is);
  assert.ok(facts["3.2.2"][1].includes("C:\\Users\\Ana\\laudo.pdf"));
  assert.match(facts["3.2.2"][1], /relativo.*diretório pai/is);
  assert.match(facts["3.2.3"][1], /Copiar.*Mover.*conflitos de nome/is);
  assert.match(facts["3.2.4"][1], /atalho.*destino.*ligação simbólica/is);
  assert.match(facts["3.2.5"][1], /diretórios.*atravessar.*640.*r--.*grupo/is);
});

test("explains networking functions and corresponding question concepts", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, context);
  assert.match(context.facts["3.3"][1], /LAN.*WAN.*cliente-servidor/is);
  assert.match(context.facts["3.3.1"][1], /32 bits.*128 bits.*TCP.*UDP/is);
  assert.match(context.facts["3.3.2"][1], /fibra.*Wi-Fi.*Ethernet.*criptografia/is);
  assert.match(context.facts["3.3.3"][1], /192\.168\.1\.25\/24.*192\.168\.2\.10.*gateway.*DNS.*DHCP/is);
  assert.match(context.facts["3.3.4"][1], /hub.*bridge.*switch.*destinos ainda desconhecidos.*roteador/is);
  assert.match(context.facts["3.3.5"][1], /gerente.*agente.*OIDs.*MIBs.*traps/is);
  assert.match(context.facts["3.3.6"][1], /conta.*grupo.*compartilhamento.*sistema de arquivos.*menor privilégio/is);
});

test("teaches web addresses, browser privacy, cookies and proxies precisely", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, context);
  assert.match(context.facts["3.4"][1], /internet.*Web.*intranet.*HTTPS/is);
  assert.match(context.facts["3.4.1"][1], /esquema.*host.*caminho.*consulta.*fragmento/is);
  assert.match(context.facts["3.4.2"][1], /\.br é o domínio de topo.*gov.*subdomínio/is);
  assert.match(context.facts["3.4.3"][1], /navegador.*buscador.*favoritos.*anônima.*não torna/is);
  assert.match(context.facts["3.4.4"][1], /HTTP.*SMTP.*IMAP.*POP3.*DNS.*DHCP/is);
  assert.match(context.facts["3.4.5"][1], /Cookie.*sessão.*persistentes.*restauram sessões/is);
  assert.match(context.facts["3.4.6"][1], /multifator.*Phishing.*HTTPS/is);
  assert.match(context.facts["3.4.7"][1], /proxy direto.*proxy reverso.*porta.*PAC.*não garante anonimato/is);
  assert.doesNotMatch(html, /domínio de nível superior “\.gov\.br”/);
});

test("teaches email organization, recipient privacy and PGP before practice", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, context);
  const facts = context.facts;
  assert.match(facts["3.5"][1], /SMTP.*IMAP.*POP3.*anexos/is);
  assert.match(facts["3.5.1"][1], /parte local.*domínio.*não prova autoria/is);
  assert.match(facts["3.5.2"][1], /Para.*Cc.*Cco.*não criptografa/is);
  assert.match(facts["3.5.3"][1], /Arquivar.*Excluir.*busca.*backup/is);
  assert.match(facts["3.5.4"][1], /Backup.*restauração.*ZIP.*não cifra.*Sincronizar/is);
  assert.match(facts["3.5.5"][1], /Responder.*Responder a todos.*Encaminhar.*anexo/is);
  assert.match(facts["3.5.6"][1], /webmail.*Outlook 2016.*SMTP.*IMAP.*POP3/is);
  assert.match(facts["3.5.7"][1], /chave pública de João.*chave privada.*assinar.*chave privada.*assinatura.*chave pública.*metadados/is);
  for (const code of ["3.5", "3.5.1", "3.5.2", "3.5.3", "3.5.4", "3.5.5", "3.5.6", "3.5.7"]) {
    assert.ok(facts[code][2], code);
  }
});

test("teaches office suites, presentations, word processing and spreadsheets with focused sources", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, context);
  const facts = context.facts;
  assert.match(facts["3.6"][1], /Processador de texto.*planilha.*apresentação.*PDF.*CSV/s);
  assert.match(facts["3.6.1"][1], /tema.*layout.*slide mestre.*transição.*animação.*mídia incorporada/is);
  assert.match(facts["3.6.2"][1], /estilos de título.*sumário.*campos.*controlar alterações.*mala direta/is);
  assert.match(facts["3.6.3"][1], /referência relativa.*absoluta.*mista.*ordenar registros.*filtro/is);
  for (const code of ["3.6", "3.6.1", "3.6.2", "3.6.3"]) assert.ok(facts[code][2], code);

  const sourceStart = html.indexOf("function academyTopicSource(");
  const sourceEnd = html.indexOf("function filterAcademyTopics(", sourceStart);
  assert.ok(sourceStart >= 0 && sourceEnd > sourceStart);
  const sourceContext = vm.createContext({
    S: Array.from({length: 12}, (_, index) => [0, 0, `Matéria ${index}`])
  });
  vm.runInContext(html.slice(sourceStart, sourceEnd), sourceContext);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.6"}), /exportação para PDF.*LibreOffice — guia do Writer/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.6.1"}), /slide mestre.*transições.*mestres e modelos no Impress/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.6.2"}), /estilos de título.*sumário automático.*mala direta/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.6.3"}), /referências relativas.*ordenação de tabelas.*ordenação no Calc/);
});

test("teaches security controls, backups, digital certificates and PGP distinctions", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, context);
  const facts = context.facts;
  assert.match(facts["3.7"][1], /Confidencialidade.*Integridade.*Disponibilidade.*backup.*recuperação/s);
  assert.match(facts["3.7.1"][1], /Vírus.*Worm.*Cavalo de Troia.*Spyware.*Ransomware.*Phishing.*Pharming.*Spam/s);
  assert.match(facts["3.7.2"][1], /HTTPS.*não prova.*dispositivo compartilhado/is);
  assert.match(facts["3.7.3"][1], /completo.*incremental.*diferencial.*sincronizado.*restauração/is);
  assert.match(facts["3.7.4"][1], /Controlador.*operador.*Titular.*base legal.*art\. 46/is);
  assert.match(facts["3.8"][1], /chave pública.*identificação.*validade.*revogação/is);
  assert.match(facts["3.8.1"][1], /simétrica.*hash.*assinatura.*não esconde/is);
  assert.match(facts["3.8.2"][1], /A1.*A3.*validade limitada/is);
  assert.match(facts["3.8.3"][1], /Antivírus.*Firewall.*Atualizações.*multifator/is);
  assert.match(facts["3.8.4"][1], /chave de sessão.*assinar.*metadados/is);
  assert.match(facts["3.8.4.1"][1], /chave pública validada de João.*chave privada/is);
  assert.match(facts["3.8.4.2"][1], /impressão digital.*canal independente.*não garante/is);
  assert.match(facts["3.8.5"][1], /MP nº 2\.200-2\/2001.*autoridade raiz.*revogação.*assinatura eletrônica/is);
  for (const code of ["3.7", "3.7.1", "3.7.2", "3.7.3", "3.7.4", "3.8", "3.8.1", "3.8.2", "3.8.3", "3.8.4", "3.8.4.1", "3.8.4.2", "3.8.5"]) {
    assert.ok(facts[code][2], code);
  }

  const sourceStart = html.indexOf("function academyTopicSource(");
  const sourceEnd = html.indexOf("function filterAcademyTopics(", sourceStart);
  assert.ok(sourceStart >= 0 && sourceEnd > sourceStart);
  const sourceContext = vm.createContext({
    S: Array.from({length: 12}, (_, index) => [0, 0, `Matéria ${index}`])
  });
  vm.runInContext(html.slice(sourceStart, sourceEnd), sourceContext);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.7"}), /CISA.*ANPD/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.7.3"}), /backups offline.*ANPD/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.7.4"}), /medidas de segurança.*LGPD/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.8.1"}), /GnuPG.*criptografia de chave pública/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.8.2"}), /ITI.*fevereiro de 2029/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.8.5"}), /ITI.*Lei nº 14\.063\/2020.*MP nº 2\.200-2\/2001/);
});

test("teaches free-software freedoms, licenses and FSDG without conflating price or security", () => {
  const start = html.indexOf("const PCMG_INFORMATICS_TOPIC_FACTS=");
  const end = html.indexOf("\n};", start) + 3;
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.facts=PCMG_INFORMATICS_TOPIC_FACTS;`, context);
  const facts = context.facts;
  assert.match(facts["3.9"][1], /Liberdade 0.*Liberdade 1.*Liberdade 2.*Liberdade 3.*domínio público.*seguro/is);
  assert.match(facts["3.9.1"][1], /código-fonte.*avisos.*redistribuição.*uso interno/is);
  assert.match(facts["3.9.2"][1], /BSD.*GPLv2.*GPLv3.*compatibilidade/is);
  assert.match(facts["3.9.3"][1], /distribuição como um todo.*kernel Linux.*não garante.*seguro/is);
  for (const code of ["3.9", "3.9.1", "3.9.2", "3.9.3"]) assert.ok(facts[code][2], code);

  const sourceStart = html.indexOf("function academyTopicSource(");
  const sourceEnd = html.indexOf("function filterAcademyTopics(", sourceStart);
  assert.ok(sourceStart >= 0 && sourceEnd > sourceStart);
  const sourceContext = vm.createContext({
    S: Array.from({length: 12}, (_, index) => [0, 0, `Matéria ${index}`])
  });
  vm.runInNewContext(html.slice(sourceStart, sourceEnd), sourceContext);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.9"}), /quatro liberdades/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.9.2"}), /FAQ sobre GPLv2 e GPLv3.*BSD de 3 cláusulas/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.9.3"}), /diretrizes FSDG/);
});

test("criminology lessons distinguish major approaches and their limits", () => {
  const start = html.indexOf("const PCMG_CRIMINOLOGY_TOPIC_LESSONS=");
  const end = html.indexOf("Object.entries(PCMG_CRIMINOLOGY_TOPIC_LESSONS)", start);
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({});
  vm.runInContext(`${html.slice(start, end)}\nthis.lessons=PCMG_CRIMINOLOGY_TOPIC_LESSONS;`, context);
  assert.match(context.lessons["8.1"].lesson, /empírico.*vitimização/i);
  assert.match(context.lessons["8.2"].lesson, /Clássica.*Positivismo.*Lombroso.*deterministas/is);
  assert.match(context.lessons["8.3"].lesson, /biológicos.*psicológicos.*sociológicos.*indivíduo/is);
  assert.match(context.lessons["8.3"].lesson, /Sutherland.*aprendizagem/i);
  assert.match(context.lessons["8.4"].lesson, /Conformidade.*inovação.*Ritualismo.*Retraimento.*Rebelião/is);
  assert.match(context.lessons["8.4"].lesson, /Durkheim.*normas sociais/is);
  assert.match(context.lessons["8.5"].lesson, /normas.*grupo.*Cohen.*anomia.*labeling/is);
  assert.match(context.lessons["8.5"].lesson, /Cloward e Ohlin.*oportunidades diferenciais/i);
  assert.match(context.lessons["8.6"].lesson, /labeling.*rótulo.*primário e secundário.*crítica/is);
  assert.match(context.lessons["8.7"].lesson, /Criminalização primária.*secundária.*seletiva/is);
  assert.match(context.lessons["8.8"].lesson, /Prisionização.*não é sinônimo de reincidência/is);
  assert.match(context.lessons["8.9"].lesson, /restaurativa.*Voluntariedade.*processual/is);
  assert.match(context.lessons["8.11"].lesson, /Subnotificação.*fontes.*não revela/is);
  assert.match(context.lessons["8.13"].lesson, /Triangulação.*fontes.*proteção/is);
  assert.match(context.lessons["8.14"].lesson, /resultado pretendido.*atividade realizada.*direitos/is);
});

test("provides subject-specific authoritative teaching references", () => {
  const start = html.indexOf("function academyTopicSource(");
  const end = html.indexOf("function filterAcademyTopics(", start);
  assert.ok(start >= 0 && end > start);
  const sourceContext = vm.createContext({
    S: Array.from({length: 12}, (_, index) => [0, 0, `Matéria ${index}`])
  });
  vm.runInContext(html.slice(start, end), sourceContext);
  const topics = ["1.1.4.2", "2.12", "3.7", "4.2.1", "1.1.3", "2.1", "3.7.1", "4.5.1", "5.7.7", "6.3", "7.1", "8.1"];
  const references = topics.map((code, subject) => sourceContext.academyTopicSource(subject, {code}));
  for (const reference of references) assert.match(reference, /<a href="https:\/\//);
  assert.match(references[0], /Manual de Redação/);
  assert.match(references[1], /IBGE Educa/);
  assert.match(references[2], /CERT\.br.*ANPD/);
  assert.match(references[3], /ALMG/);
  assert.match(references[7], /cadeia de custódia/);
  assert.match(references[9], /Convenção Americana/);
  assert.match(references[11], /Revista Brasileira de Ciências Policiais/);
  assert.match(sourceContext.academyTopicSource(0, {code:"1.1"}), /Toda Matéria.*plano de aula/);
  assert.match(sourceContext.academyTopicSource(0, {code:"1.1.1"}), /Brasil Escola — tipologia textual/);
  assert.match(sourceContext.academyTopicSource(0, {code:"1.1.2"}), /Estudativa — coesão e coerência/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.3"}), /Khan Academy — percentuais sucessivos/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.1"}), /Uninter — fundamentos de lógica/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.4"}), /Khan Academy — grandezas proporcionais/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.5"}), /HUBMAT — conversão de unidades/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.2"}), /Khan Academy — diagramas de Venn/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.6"}), /Concursos DF — associação e ordenação/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.10"}), /Khan Academy — probabilidade e diagramas/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.14"}), /Uninter — fundamentos de lógica/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.9"}), /OpenStax — matrizes/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.11"}), /OpenStax — ângulos.*Pitágoras/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.12"}), /OpenStax — média.*desvio padrão/);
  assert.match(sourceContext.academyTopicSource(1, {code:"2.13"}), /OpenStax — plano cartesiano/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.7.1"}), /CERT\.br — ransomware.*CISA — phishing/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.1"}), /Microsoft Learn.*Red Hat.*fim do suporte regular ao Windows 10/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.1.1"}), /IBM — CPU e memória/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.1.2"}), /IBM — hardware e periféricos/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.1.3"}), /IBM — HDD e SSD/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.2.2"}), /Microsoft — nomes e caminhos/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.2.3"}), /Microsoft — mover e substituir/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.2.4"}), /Microsoft — atalhos/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.2.5"}), /GNU Coreutils — permissões/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.3.1"}), /Microsoft — IPv4 e IPv6/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.3.3"}), /Microsoft — DNS.*Microsoft — DHCP/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.3.5"}), /Net-SNMP — comandos e agente/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.4.1"}), /MDN — partes de uma URL/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.4.3"}), /Chromium — limites da navegação anônima/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.4.5"}), /MDN — cookies HTTP/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.4.8"}), /Planalto — Marco Civil/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.5.2"}), /Microsoft — destinatários To, Cc e Bcc/);
  assert.match(sourceContext.academyTopicSource(2, {code:"3.5.7"}), /GnuPG — FAQ/);
  assert.match(sourceContext.academyTopicSource(11, {code:"8.4"}), /OpenStax — teorias sociológicas sobre desvio/);
  assert.match(sourceContext.academyTopicSource(11, {code:"8.13"}), /OpenStax — registros e pesquisa de vitimização/);
});

test("chemical-energy lesson uses PCMG Resolution 8160 and not the Espírito Santo manual", () => {
  const lessonStart = html.indexOf("const PCMG_MEDICAL_LEGAL_MORE={");
  const lessonEnd = html.indexOf("Object.entries(PCMG_MEDICAL_LEGAL_MORE)", lessonStart);
  assert.ok(lessonStart >= 0 && lessonEnd > lessonStart);
  const lessonContext = vm.createContext({});
  vm.runInContext(`${html.slice(lessonStart, lessonEnd)}\nthis.lessons=PCMG_MEDICAL_LEGAL_MORE;`, lessonContext);
  const lesson = lessonContext.lessons["7.3.3"];
  assert.match(lesson.lesson, /Resolução PCMG nº 8\.160\/2021/);
  assert.match(lesson.lesson, /Ficha de Acompanhamento de Vestígio/);
  assert.match(lesson.lesson, /vapores tóxicos.*vedar totalmente/i);
  assert.match(lesson.lesson, /inflamáveis.*protegidos do calor/i);
  assert.match(lesson.reference, /Resolução nº 8\.240\/2022/);

  const sourceStart = html.indexOf("function academyTopicSource(");
  const sourceEnd = html.indexOf("function filterAcademyTopics(", sourceStart);
  const sourceContext = vm.createContext({
    S: Array.from({length: 12}, (_, index) => [0, 0, `Matéria ${index}`])
  });
  vm.runInContext(html.slice(sourceStart, sourceEnd), sourceContext);
  const source = sourceContext.academyTopicSource(10, {code:"7.3.3"});
  assert.match(source, /Resolução PCMG nº 8\.160/);
  assert.match(source, /Resolução nº 8\.240\/2022/);
  assert.doesNotMatch(source, /pci\.es\.gov\.br/);
});

test("uses a lesson's original exercise when no topic question bank exists", () => {
  const start = html.indexOf("function glossaryTagQuestionPool(");
  const end = html.indexOf("function academyLessonQuestionPool(", start);
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({
    topicQuestionBank: () => null,
    academyTopicLesson: () => ({reference: "Fonte da aula", exercise: {question: "Questão autoral", options: ["A", "B"], answer: 0}})
  });
  vm.runInContext(html.slice(start, end), context);
  const authored = context.glossaryTagQuestionPool(0, {code: "1.1.4.2"});
  assert.equal(authored.length, 1);
  assert.equal(authored[0].label, "Exercício autoral da aula");
  assert.equal(authored[0].source, "Fonte da aula");
  context.academyTopicLesson = () => ({exercise: {question: "Aplicação específica — tema", options: ["A"], answer: 0}});
  assert.equal(context.glossaryTagQuestionPool(0, {code: "1.1.4.3"}).length, 0);
});

test("does not turn a generic topic prompt into a fake multiple-choice question", () => {
  const start = html.indexOf("function academyTopicFocus(");
  const end = html.indexOf("function academyTopicLesson(", start);
  const fallback = html.slice(start, end);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(fallback, /exerciseOptions|exercise:\s*\{/);
  assert.match(fallback, /check:/);
  assert.match(fallback, /application:/);
});

test("renders the lesson before authored practice and official questions last", () => {
  const start = html.indexOf("function openGlossaryStudyDialog(");
  const end = html.indexOf("function answerGlossaryTagExercise(", start);
  const dialog = html.slice(start, end);
  assert.ok(dialog.indexOf("Aula passo a passo") < dialog.indexOf("glossaryOfficialQuestionsHtml"));
  assert.ok(dialog.indexOf("glossaryOfficialQuestionsHtml") < dialog.indexOf("Exercícios autorais para fixar"));
  const practiceStart = html.indexOf("function renderAcademyPracticeDialog(");
  const practiceEnd = html.indexOf("function openAcademyTopicPractice(", practiceStart);
  const practiceDialog = html.slice(practiceStart, practiceEnd);
  assert.ok(practiceDialog.indexOf("Aula antes de praticar") < practiceDialog.indexOf("glossaryDialogQuestions.forEach"));
  assert.ok(practiceDialog.indexOf("glossaryDialogQuestions.forEach") < practiceDialog.indexOf("html+=officialPractice"));
  assert.match(html.slice(practiceEnd, html.indexOf("function openAcademyLessonPractice(", practiceEnd)), /topicCode:topic\.code/);
});

test("base lessons use explicit topic matches for FGV questions", () => {
  const start = html.indexOf("const ACADEMY_LESSON_FGV_CODES=");
  const end = html.indexOf("function renderAcademyPracticeDialog(", start);
  const context = vm.createContext({
    PCMG_TOPIC_LESSONS_BY_CODE: {},
    PCMG_TOPIC_LESSON_SCOPES: Array.from({length: 12}, () => []),
    glossaryOfficialQuestions: (subject, code) => subject === 0 && code === "1.1.1" ? [{}] : []
  });
  vm.runInContext(html.slice(start, end), context);
  assert.deepEqual(Array.from(context.academyLessonOfficialCodes(0, {id: "focus-1"})), ["1.1.1"]);
  assert.deepEqual(Array.from(context.academyLessonOfficialCodes(0, {id: "unmapped"})), []);
  assert.deepEqual(Array.from(context.academyLessonOfficialCodes(10, {id: "focus-0"})), []);
  assert.match(html, /academyDisplayUnits\(subject\)\.find\(item=>item\.id===id\)/);
});

test("adds step-by-step lessons for PCMG law, administrative law, criminal law and procedure", () => {
  const lessonById = new Map(modules.map(unit => [unit.id, unit]));
  const constitutional = lessonById.get("constitucional-justica");
  assert.ok(constitutional);
  assert.match(constitutional.lesson, /Ministério Público.*Advocacia Pública.*Defensoria Pública/s);
  assert.match(constitutional.reference, /constituicaocompilado\.htm/);
  assert.ok(constitutional.example && constitutional.exercise);

  const organicLaw = lessonById.get("pcmg-estrutura");
  assert.ok(organicLaw);
  assert.match(organicLaw.lesson, /art\. 1º.*art\. 2º.*arts\. 3º e 4º.*art\. 14/s);
  assert.match(organicLaw.reference, /almg\.gov\.br/);
  assert.match(organicLaw.example, /art\. 1º.*art\. 2º.*art\. 4º.*art\. 14/s);

  const administrative = lessonById.get("administrativo-atos");
  assert.ok(administrative);
  assert.match(administrative.lesson, /competência, finalidade, forma, motivo e objeto/);
  assert.match(administrative.lesson, /anulação.*revogação.*convalidação/s);
  assert.match(administrative.reference, /14\.184\/2002.*almg\.gov\.br/);

  const criminal = lessonById.get("penal-teoria");
  assert.ok(criminal);
  assert.match(criminal.lesson, /art\. 13, § 2º.*art\. 18, I/s);
  assert.match(criminal.lesson, /tentativa.*desistência voluntária.*arrependimento eficaz.*crime impossível/s);
  assert.match(criminal.reference, /del2848compilado\.htm/);
  const principles = lessonById.get("penal-principios");
  assert.ok(principles);
  assert.match(principles.lesson, /legalidade.*irretroatividade.*lei benéfica.*pessoalidade/is);
  assert.match(principles.reference, /constituicaocompilado\.htm.*del2848compilado\.htm/);
  const timeAndPlace = lessonById.get("penal-tempo-lugar");
  assert.ok(timeAndPlace);
  assert.match(timeAndPlace.lesson, /atividade.*ubiquidade.*extraterritorialidade/is);
  assert.match(timeAndPlace.reference, /del2848compilado\.htm/);
  const coauthors = lessonById.get("penal-concurso");
  assert.ok(coauthors);
  assert.match(coauthors.lesson, /arts\. 29–31/s);
  assert.match(coauthors.reference, /del2848compilado\.htm/);

  const inquiry = lessonById.get("processo-inquerito");
  assert.ok(inquiry);
  assert.match(inquiry.lesson, /arts\. 17, 18 e 28 do CPP/);
  assert.match(inquiry.reference, /del3689\.htm/);

  const evidence = lessonById.get("processo-provas");
  assert.ok(evidence);
  assert.match(evidence.lesson, /158-A a 158-F/);
  assert.match(evidence.lesson, /art\. 167/);
  const specialInvestigation = lessonById.get("especial-investigacao");
  assert.ok(specialInvestigation);
  assert.match(specialInvestigation.lesson, /ação controlada.*Infiltração.*seis meses.*720 dias/is);
  assert.match(specialInvestigation.reference, /l11343\.htm.*l12850\.htm/s);
  const specialCrimes = lessonById.get("especial-crimes-especies");
  assert.ok(specialCrimes);
  assert.match(specialCrimes.lesson, /Roubo \(art\. 157\).*extorsão \(art\. 158\)/is);
  assert.match(specialCrimes.reference, /del2848compilado\.htm/);
  assert.ok([organicLaw, administrative, criminal, principles, timeAndPlace, coauthors, inquiry, evidence, specialInvestigation, specialCrimes].every(unit => unit.example && unit.exercise));
});

test("maps PCMG rights, functional regime and career topics to dedicated lessons", () => {
  const lessonById = new Map(modules.map(unit => [unit.id, unit]));
  const expected = new Map([
    ["4.2.3.1", "pcmg-prerrogativas"],
    ["4.2.3.2", "pcmg-direitos"],
    ["4.2.3.2.1", "pcmg-direitos"],
    ["4.2.3.2.2", "pcmg-indenizacoes"],
    ["4.2.3.3", "pcmg-remocao"],
    ["4.2.3.4", "pcmg-regime-trabalho"],
    ["4.2.3.5.1", "pcmg-licencas-afastamentos"],
    ["4.2.3.5.2", "pcmg-licencas-afastamentos"],
    ["4.2.3.6.1", "pcmg-aposentadoria"],
    ["4.2.3.6.2", "pcmg-aposentadoria"],
    ["4.2.3.6.3", "pcmg-aposentadoria"],
    ["4.2.4.1", "pcmg-carreiras-gerais"],
    ["4.2.4.2", "pcmg-ingresso"],
    ["4.2.4.3", "pcmg-estagio"],
    ["4.2.4.4", "pcmg-desenvolvimento"],
    ["4.2.4.5", "pcmg-adicional-desempenho"],
    ["4.2.5", "pcmg-disposicoes-finais"],
    ["4.2.6", "pcmg-anexo-i"],
    ["4.2.7", "pcmg-anexo-ii"],
    ["4.2.8", "pcmg-anexo-iii"]
  ]);
  for (const [code, id] of expected) {
    const scope = scopes[3].find(([prefix]) => prefix === code);
    assert.deepEqual(Array.from(scope || []), [code, id], `missing scope for ${code}`);
    const lesson = lessonById.get(id);
    assert.ok(lesson, `missing lesson ${id}`);
    assert.ok(lesson.lesson && lesson.example && lesson.exercise, `incomplete lesson ${id}`);
    assert.match(lesson.reference, /almg\.gov\.br/);
  }
  const mappedLessonIds = [...new Set(expected.values())];
  const answerCounts = [0, 0, 0, 0];
  for (const id of mappedLessonIds) {
    const lesson = lessonById.get(id);
    answerCounts[lesson.exercise.answer]++;
    assert.ok(lesson.exercise.options[lesson.exercise.answer]);
  }
  assert.deepEqual(answerCounts, [4, 4, 4, 4]);
  assert.match(lessonById.get("pcmg-indenizacoes").example, /40%.*abril/);
  assert.match(lessonById.get("pcmg-remocao").example, /maioria simples/);
  assert.match(lessonById.get("pcmg-ingresso").example, /primeiro grau.*nível inicial/);
  assert.match(lessonById.get("pcmg-direitos").example, /gestação.*amamentação.*qualificação e acompanhamento/);
  assert.match(lessonById.get("pcmg-anexo-ii").lesson, /funções gerais.*atribuições específicas/s);
  assert.match(lessonById.get("pcmg-anexo-iii").lesson, /não foram transcritos.*não foi possível verificar/s);
});

test("teaches proportional reasoning and medical-legal source limits", () => {
  const lessonById = new Map(modules.map(unit => [unit.id, unit]));
  const percentages = lessonById.get("rlm-porcentagem");
  assert.ok(percentages);
  assert.match(percentages.lesson, /base.*percentual/s);
  assert.match(percentages.lesson, /P\(A\|B\).*P\(B\|A\)/);
  assert.match(percentages.example, /200×0,9×1,1=198/);

  const medicalLegal = lessonById.get("medlegal-pericia-identificacao");
  assert.ok(medicalLegal);
  assert.match(medicalLegal.lesson, /Resoluções nº 2\.381\/2024.*2\.430\/2025/);
  assert.match(medicalLegal.lesson, /Lei nº 12\.037\/2009/);
  assert.match(medicalLegal.reference, /l12037\.htm.*portal\.cfm\.org\.br/s);

  const sexology = lessonById.get("medlegal-sexologia-psique");
  assert.ok(sexology);
  assert.match(sexology.lesson, /escuta especializada.*depoimento especial/s);
  assert.match(sexology.reference, /l13431\.htm.*d9603\.htm/s);
  const humanRights = lessonById.get("dh-grupos-agenda");
  assert.ok(humanRights);
  assert.match(humanRights.lesson, /igualdade material.*barreira.*acessibilidade/s);
  assert.match(humanRights.lesson, /Agenda 2030.*nem cria, por si só, tipos penais/is);
  assert.match(humanRights.reference, /d7037\.htm.*l13431\.htm.*l13146\.htm.*sdgs\/16/s);
  assert.ok([percentages, medicalLegal, sexology, humanRights].every(unit => unit.example && unit.exercise));
});
