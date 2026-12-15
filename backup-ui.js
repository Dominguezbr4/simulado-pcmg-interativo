"use strict";

/* Backup e recuperação dos dados dos perfis. Autossuficiente: funciona no site antigo e no novo. */

const BACKUP_ENDERECO_ANTIGO="https://dominguezbr4.github.io/simulado-pcmg-interativo/";
let backupPendente=null,backupAviso="";

function backupEscapar(texto){
  return String(texto).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function backupCardHtml(){
  const noEnderecoAntigo=location.host==="dominguezbr4.github.io";
  const aviso=backupAviso;backupAviso="";
  return `<section class="card" id="backupCard" aria-labelledby="backupTitulo"><h2 id="backupTitulo">Backup e recuperação dos dados</h2>
    <p>${noEnderecoAntigo
      ?"Baixe um arquivo com o histórico, as aulas concluídas e os cronogramas de todos os perfis deste navegador. Depois, importe esse arquivo no novo endereço do aplicativo."
      :"Se os resultados dos alunos sumiram, eles ainda estão guardados no navegador do <b>endereço antigo</b>: cada endereço tem seus próprios dados. Abra o endereço antigo no mesmo aparelho, use <b>Baixar backup</b> lá e importe o arquivo aqui."}</p>
    ${noEnderecoAntigo?"":`<p><a href="${BACKUP_ENDERECO_ANTIGO}" target="_blank" rel="noopener noreferrer">Abrir o endereço antigo</a></p>`}
    <div class="row"><button type="button" onclick="backupBaixar()">Baixar backup</button>
    <label class="backup-arquivo">Importar backup <input type="file" id="backupArquivo" accept="application/json,.json" onchange="backupImportarArquivo(this)"></label></div>
    <div id="backupMsg" role="status" aria-live="polite">${aviso?`<p class="history-disclaimer">${aviso}</p>`:""}</div>
    <p class="mut">O backup é um arquivo seu: nada é enviado a servidores. Importar combina os dados com os que já existem e não apaga nem duplica nada.</p></section>`;
}

function backupMensagem(html){
  const alvo=document.getElementById("backupMsg");
  if(alvo)alvo.innerHTML=html;
}

function backupBaixar(){
  const dados=PCMGBackup.exportar(localStorage,location.origin);
  if(!Object.keys(dados.perfis).length){
    backupMensagem(`<p class="history-disclaimer">Este navegador não tem dados de nenhum perfil neste endereço. Se os alunos usavam outro endereço, abra aquele endereço para baixar o backup.</p>`);
    return;
  }
  const blob=new Blob([JSON.stringify(dados)],{type:"application/json"});
  const link=document.createElement("a"),hoje=new Date().toISOString().slice(0,10);
  link.href=URL.createObjectURL(blob);link.download=`pcmg-backup-${hoje}.json`;
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  const linhas=Object.entries(dados.perfis).map(([,perfil])=>backupEscapar(perfil.nome)).join(", ");
  backupMensagem(`<p class="history-disclaimer">Backup baixado com os perfis: ${linhas}. Guarde o arquivo em um lugar seguro.</p>`);
}

async function backupImportarArquivo(campo){
  const arquivo=campo.files&&campo.files[0];
  campo.value="";
  if(!arquivo)return;
  if(arquivo.size>15*1024*1024){backupMensagem(`<p class="history-disclaimer" role="alert">O arquivo é grande demais para ser um backup deste aplicativo.</p>`);return}
  let texto;
  try{texto=await arquivo.text()}catch(erro){backupMensagem(`<p class="history-disclaimer" role="alert">Não foi possível ler o arquivo.</p>`);return}
  const analise=PCMGBackup.analisar(texto);
  if(!analise.ok){backupPendente=null;backupMensagem(`<p class="history-disclaimer" role="alert">${backupEscapar(analise.erro)}</p>`);return}
  backupPendente=analise;
  const linhas=analise.resumo.map(r=>`<li><b>${backupEscapar(r.nome)}</b>: ${r.respostas} resposta(s), ${r.aulas} aula(s) concluída(s)</li>`).join("");
  backupMensagem(`<div class="box"><b>Importar este backup?</b><ul>${linhas}</ul><p class="mut">Os dados serão combinados com os que já existem neste navegador. Nada é apagado.</p><div class="row"><button type="button" class="p" onclick="backupConfirmar()">Importar</button><button type="button" onclick="backupCancelar()">Cancelar</button></div></div>`);
}

function backupCancelar(){backupPendente=null;backupMensagem("")}

function backupConfirmar(){
  if(!backupPendente)return;
  let relatorio;
  try{relatorio=PCMGBackup.importar(localStorage,backupPendente.backup)}
  catch(erro){backupMensagem(`<p class="history-disclaimer" role="alert">Não foi possível salvar os dados neste navegador. Confira o espaço disponível e as permissões de armazenamento.</p>`);return}
  for(const item of relatorio)if(typeof smartResyncProfile==="function")smartResyncProfile(item.perfil);
  backupPendente=null;
  const resumo=relatorio.map(r=>`${backupEscapar(r.nome)}${r.adicionadas?` (+${r.adicionadas} registro(s))`:" (já estava completo)"}`).join(", ");
  backupAviso=`Importação concluída: ${resumo}. Escolha um perfil para ver o histórico.`;
  if(typeof openProfileSelector==="function")openProfileSelector();
  else backupMensagem(`<p class="history-disclaimer">${backupAviso}</p>`);
}
