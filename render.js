"use strict";
(function(){
const LETTERS="ABCDE";

function diagramHtml(diagram){
  if(!diagram||!diagram.title)return "";
  if(diagram.type==="flow"&&Array.isArray(diagram.steps)){
    return `<figure class="oc-diagram"><figcaption>${diagram.title}</figcaption><ol class="oc-flow">${diagram.steps.map(step=>`<li>${step}</li>`).join("")}</ol></figure>`;
  }
  if(diagram.type==="table"&&Array.isArray(diagram.head)&&Array.isArray(diagram.rows)){
    const head=diagram.head.map(cell=>`<th scope="col">${cell}</th>`).join("");
    const rows=diagram.rows.map(row=>`<tr>${row.map((cell,index)=>index===0?`<th scope="row">${cell}</th>`:`<td>${cell}</td>`).join("")}</tr>`).join("");
    return `<figure class="oc-diagram"><figcaption>${diagram.title}</figcaption><div class="oc-scroll"><table class="oc-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div></figure>`;
  }
  return "";
}

function optionsHtml(entry,correct,chosen){
  if(!entry.options)return "";
  return `<ul class="oc-options">${LETTERS.split("").map(letter=>{
    const text=entry.options[letter];
    if(!text)return "";
    const state=letter===correct?"ok":letter===chosen?"bad":"";
    const badge=letter===correct?`<span class="oc-badge">Gabarito</span>`:letter===chosen?`<span class="oc-badge">Sua resposta</span>`:"";
    return `<li class="${state}"><b>${letter}</b><div>${badge}${text}</div></li>`;
  }).join("")}</ul>`;
}

globalThis.PCMG_OFFICIAL_COMMENTARY_HTML=function(number,correct,chosen){
  const store=globalThis.PCMG_OFFICIAL_COMMENTARY;
  const entry=store&&store[number];
  if(!entry)return "";
  const section=(title,body)=>body?`<section class="oc-block"><h4>${title}</h4>${body}</section>`:"";
  return `<div class="oc">
    ${entry.core?`<p class="oc-core"><b>Ideia central.</b> ${entry.core}</p>`:""}
    ${section(correct?`Por que a resposta é ${correct}`:"Como resolver",`<p>${entry.why}</p>`)}
    ${section("Alternativa por alternativa",optionsHtml(entry,correct,chosen))}
    ${section("Exemplo para fixar",entry.example?`<p>${entry.example}</p>`:"")}
    ${diagramHtml(entry.diagram)}
    ${entry.tip?`<p class="oc-tip"><b>Dica de prova.</b> ${entry.tip}</p>`:""}
    ${entry.law?`<p class="oc-law"><b>Base legal.</b> ${entry.law}</p>`:""}
  </div>`;
};
})();
