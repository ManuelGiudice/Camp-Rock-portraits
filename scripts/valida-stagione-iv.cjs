// Controlli di regressione editoriale: non sostituiscono la lettura della bozza.
function validateEditorial(by,manifest){
 const errors=[];
 for(const [ch,section] of by){
  if(ch<163)continue;
  const prose=section.replace(/<[^>]*>/g," ").replace(/\s+/g," ");
  const forbidden=/(?:\bnarrativamente\b|\bfuori scena\b|\bcondizioni canoniche\b|\brequisiti canonici\b|\bbonus di combattimento\b|\bnon occorreva alcun sorteggio\b|\bnarrati qui\b|\bsenza inventare\b|\bcheckpoint\b|\bvalidatore\b|\bD100\b|\b(?:PV|PL|SV)\s*\d)/giu;
  for(const m of prose.matchAll(forbidden))errors.push("Cap. "+ch+": metanarrazione: "+m[0]);
 }
 for(const e of manifest.events){
  if(e.chapter<163)continue;
  // Controllo dell'esito fittizio, non grafico, già registrato.
  const expected=e.officiant+" sgozzò "+e.person+", sacrificandola ad Azmerys.";
  if(e.outcome!==expected)errors.push("Cap. "+e.chapter+": dicitura esito non conforme");
 }
 return errors;
}

// Ingressi ordinari: la tentazione soprannaturale non equivale a conferimento del rango.
function validateAdmissions(by,manifest){
 const errors=[];
 if(manifest.admissionStartChapter!==167||!Array.isArray(manifest.admissions))return ["Registro ingressi mancante"];
 const seen=new Set();
 for(const a of manifest.admissions){
  const sec=by.get(a.chapter)||"";
  if(!a.person||seen.has(a.person)){errors.push("Ingresso duplicato o senza nome");continue;}seen.add(a.person);
  const event=manifest.events.find(e=>e.chapter===a.chapter&&e.person===a.offering&&e.rankPortrait===a.rankPortrait);
  const scene=[...sec.matchAll(/<!--\s*rito:iniziazione:inizio\s*-->([\s\S]*?)<!--\s*rito:iniziazione:fine\s*-->/g)].find(m=>m[1].includes(a.evidence||""));
  if(a.method!=="iniziazione"||!event||!scene||!a.evidence||!a.evidence.includes(a.person)||!/(?:iniziò|iniziata|iniziato)/iu.test(a.evidence)||!a.evidence.includes("rango I")||scene[1].indexOf(a.evidence)<=scene[1].indexOf(event.outcome)||scene[1].indexOf('src="'+a.rankPortrait+'"')<=scene[1].indexOf(a.evidence))errors.push("Ingresso "+a.person+": esito rituale o registro non valido");
 }
 if(!manifest.admissions.some(a=>a.person==="Lydia"&&a.chapter===167&&a.method==="iniziazione"))errors.push("Ingresso Lydia non registrato");
 for(const [ch,sec] of by){if(ch<manifest.admissionStartChapter)continue;const prose=sec.replace(/<[^>]*>/g," ");if(/(?:accolse|entrò|ingress[oa]|divenne)[^.!?]{0,100}(?:Serva|rango I)[^.!?]{0,100}assoggettamento divino/iu.test(prose))errors.push("Cap. "+ch+": ingresso diretto al rango I da verificare");}
 return errors;
}

// Gate prospettico degli impegni narrativi.
const ARC_LIMITS={investitura:3,preparazione:3,iniziazione:3,manifestazione:6};
function validateArcs(by,checkpoint,manifest){
 const errors=[], fail=s=>errors.push("Archi: "+s);
 const last=Math.max(0,...by.keys()), start=manifest.arcStartChapter;
 if(start!==172||!Array.isArray(manifest.arcs))return ["Archi: configurazione obbligatoria mancante"];
 const block=checkpoint.match(/<!-- ARCHI:INIZIO -->([\s\S]*?)<!-- ARCHI:FINE -->/);
 if(!block)return ["Archi: registro checkpoint mancante"];
 let snapshot;try{snapshot=JSON.parse(block[1]);}catch{return ["Archi: registro checkpoint non valido"];}
 const expected=manifest.arcs.map(a=>({id:a.id,status:a.status,due:a.due}));
 if(JSON.stringify(snapshot)!==JSON.stringify(expected))fail("checkpoint e registro non coincidono");
 const pinned=manifest.arcs.find(a=>a.id==="fringilla-III");
 if(!pinned||pinned.kind!=="investitura"||pinned.person!=="Fringilla"||pinned.opened!==159||pinned.due!==174||pinned.rank!=="III")fail("impegno Fringilla alterato o rimosso");
 const ids=new Set();
 for(const a of manifest.arcs){
  if(typeof a.id!=="string"||!a.id||ids.has(a.id)){fail("ID mancante o duplicato");continue;}ids.add(a.id);
  if(!Object.hasOwn(ARC_LIMITS,a.kind)&&!["prova","celebrazione"].includes(a.kind)){fail(a.id+" tipo sconosciuto");continue;}
  if(!Number.isInteger(a.opened)||!Number.isInteger(a.due)||a.opened>last||a.due<a.opened){fail(a.id+" date non valide");continue;}
  if(a.id!=="fringilla-III"&&ARC_LIMITS[a.kind]&&a.due>a.opened+ARC_LIMITS[a.kind])fail(a.id+" scadenza oltre limite");
  if(a.status==="open"){
   if(a.closed!==undefined||a.evidence!==undefined)fail(a.id+" aperto con esito");
   if(last>=a.due)fail(a.id+" scaduto al capitolo "+a.due);
   continue;
  }
  if(a.status!=="resolved"){fail(a.id+" stato non ammesso");continue;}
  if(!Number.isInteger(a.closed)||a.closed<a.opened||a.closed>a.due||a.closed>last){fail(a.id+" capitolo di risoluzione non valido");continue;}
  const section=by.get(a.closed)||"";
  const evidence=typeof a.evidence==="string"?a.evidence:"";
  if(evidence.length<20||!section.includes(evidence)||!a.person||!evidence.includes(a.person)){fail(a.id+" evidenza narrativa nominativa assente");continue;}
  if(a.kind==="investitura"){
   const rite=[...section.matchAll(/<!--\s*rito:investitura:inizio\s*-->([\s\S]*?)<!--\s*rito:investitura:fine\s*-->/g)].some(m=>m[1].includes(evidence));
   if(!rite||!/(?:conferì|concesse|ricevette|ottenne|fu\s+promossa|divenne)(?!\p{L})/iu.test(evidence)||!a.rank||!evidence.includes(a.rank)||/\b(?:non|ancora|futura|promessa|candidatura)\b/i.test(evidence))fail(a.id+" avanzamento effettivo non dimostrato");
  }
  if(a.kind==="iniziazione"&&!/(?:iniziata|divenne|accolse|rifiutò|fallì)/iu.test(evidence))fail(a.id+" esito non dimostrato");
  if(a.kind==="celebrazione"&&(!a.rite||!section.includes("<!-- rito:"+a.rite+":inizio -->")))fail(a.id+" celebrazione mancante");
  if(a.kind==="prova"&&!/(?:superò|fallì|superata|fallita|giudicò|decretò)/iu.test(evidence))fail(a.id+" giudizio mancante");
  if(a.kind==="manifestazione"&&/(?:promette di|rinvia|rimanda|attende)/i.test(evidence))fail(a.id+" sviluppo soltanto promesso");
 }
 return errors;
}

// Controlli lessicali di completezza narrativa; non sostituiscono la revisione semantica.
const RITES={
 corona:["Omaggio alla Corona",[/statua/i,/inno|coro|cant/i,/preghier|pregò/i]],
 vanita:["Contesa della Vanità",[/Azmerys/i,/merit|ambizion|rivendic|confront/i,/verdetto|vincitrice|vittoria|giudic|giudizi/i,/inno conclusiv|canto conclusiv/i]],
 tributo:["Tributo all'Imperatrice",[/fior[ei]|vino|incenso|oro|gioiell|pietr[ae] prezios/i,/altare/i,/preghier|pregò|ringrazi|chies|invoc/i]],
 sangue:["Invocazione del Sangue",[/simbolic/i,/supplic|preghier|chies|richiest/i]],
 udienza:["Udienza divina",[/Azmerys/i,/ordin|chies|rispos|giudic|giudizi|concess|negò|rifiut|assegn|pretese|decis|annunci|disse|tacque/i]],
 calice:["Tributo del Calice d'Oro",[/convoc|riun/i,/design|scels|chiam|nomin/i,/accett|volontar|consens|liberamente/i,/present|mostr/i,/consacr|invoc/i,/inno|coro|cant/i,/flaut/i,/tambur/i,/statu/i,/giudic|giudizi|verdetto|approv|rispos/i,/depos|ripose|posò/i,/inno conclusiv|canto conclusiv/i]],
 gruppo:["Orgia rituale",[/volontar|consens|liberamente|scelt|accett/i,/music|cant|flaut|tambur/i,/vino/i,/gruppo|collettiv|insieme|partecipanti/i]],
 iniziazione:["Iniziazione",[/autorizz|approv/i,/iniziat[ao]|iniziazione fallit|rifiut|interrott|serva|rango I\b/i]],
 investitura:["Investitura",[/autorizz|approv/i,/rango|prediletta|adepta|sacerdotessa|interrott/i]],
 offerta:["Offerta sacrificale alla Dea",[/sacrific|interrott|fallit/i]],
 riparazione:["Sacrificio Riparatore",[/sacrific|interrott|fallit/i]]
};
function validateRites(sections,manifest){
 const errors=[],start=manifest.riteStartChapter;
 if(!Number.isInteger(start)||start<1)return ["Configurazione riteStartChapter mancante"];
 for(const [chapter,section] of sections){
  if(chapter<start)continue;
  const plain=s=>s.replace(/<[^>]*>/g," ").replace(/[’‘]/g,"'").replace(/\s+/g," ");
  const prose=plain(section);
  const tags=[...section.matchAll(/<!--\s*rito:(\w+):inizio\s*-->([\s\S]*?)<!--\s*rito:\1:fine\s*-->/g)];
  const tagKeys=new Set(tags.map(m=>m[1]));
  for(const [key,[name]] of Object.entries(RITES)){
   if(prose.toLowerCase().includes(name.toLowerCase())&&!tagKeys.has(key))errors.push("Cap. "+chapter+": "+name+" — delimitare la scena o verificare il riferimento");
  }
  for(const m of tags){
   const key=m[1],rule=RITES[key];
   if(!rule){errors.push("Cap. "+chapter+": rito sconosciuto "+key);continue;}
   const body=plain(m[2]);
   const checks=chapter>=236&&key==="gruppo"?[/convoc|riun/i,/invoc|consacr/i,/volontar|consens|liberamente|scelt|accett/i,/guerrier/i,/fedel|congregaz/i,/sala/i,/statu/i,/music|cant|coro|inno/i,/flaut/i,/tambur/i,/vino/i,/gruppo|collettiv|insieme|partecipanti/i]:chapter>=236&&key==="calice"?[/calice/i,/offerta|tribut/i,/present|mostr|sollev/i,/consacr|invoc/i,/altare/i,/Azmerys/i,/giudic|giudizi|verdetto|approv|rispos|dichiar|proclam|disse|silenz/i,/depos|ripose|posò/i,/inno conclusiv|canto conclusiv/i]:rule[1];
   for(const re of checks)if(!re.test(body))errors.push("Cap. "+chapter+": "+rule[0]+" — elemento narrativo da verificare: "+re.source);
   if(["offerta","riparazione"].includes(key)&&!manifest.events.some(e=>e.chapter===chapter)&&!/interrott|fallit/i.test(body))errors.push("Cap. "+chapter+": evento concluso senza registro");
  }
  if(tagKeys.has("calice")!==tagKeys.has("gruppo"))errors.push("Cap. "+chapter+": celebrazione della Lussuria incompleta");
  if(tagKeys.has("calice")&&tagKeys.has("gruppo")){
   const c=tags.findIndex(m=>m[1]==="calice"),g=tags.findIndex(m=>m[1]==="gruppo");
   if(chapter<236?c>g:g>c)errors.push("Cap. "+chapter+": ordine Lussuria invertito");
  }
 }
 return errors;
}

// Controllo prospettico delle formule liturgiche non sessuali.
function validateHomage(sections,manifest){
 const errors=[];
 const start=manifest.homageStartChapter;
 if(!Number.isInteger(start)||start<1)return ["Configurazione homageStartChapter mancante o non valida"];
 const explicit=/(?:inginocchi\p{L}*|(?:si\s+)?mise\s+in\s+ginocchio|(?:si\s+)?misero\s+in\s+ginocchio|(?:piegò|piegarono)\s+le\s+ginocchia)[^.!?]{0,180}\bbaci\p{L}*[^.!?]{0,80}\bpiedi\b/iu;
 for(const [chapter,section] of sections){
  if(chapter<start)continue;
  const prose=section.replace(/<[^>]*>/g," ").replace(/&nbsp;/gi," ").replace(/\s+/g," ");
  const rites=[...prose.matchAll(/(?<!\p{L})(Omaggio alla Corona|Contesa della Vanità)(?!\p{L})/giu)];
  for(let i=0;i<rites.length;i++){
   const rite=rites[i], passage=prose.slice(rite.index,rites[i+1]?.index??prose.length);
   if(!explicit.test(passage))errors.push("Cap. "+chapter+": "+rite[0]+" — gesto religioso esplicito mancante (inginocchiarsi e baciare i piedi); verificare se scena effettiva o semplice riferimento.");
  }
 }
 return errors;
}

// Controllo strutturale; non sostituisce la revisione narrativa.
function validate(html,checkpoint,index,files,manifest){
 const errors=[], fail=s=>errors.push(s);
 const sections=[...html.matchAll(/<section id="capitolo-(\d+)">[\s\S]*?<\/section>/g)];
 const by=new Map(sections.map(m=>[Number(m[1]),m[0]]));
 sections.forEach((m,i)=>{if(Number(m[1])!==i+1)fail("Numerazione non consecutiva: "+m[1]);});
 if(!sections.length)fail("Nessun capitolo");
 const last=sections.length;
 const match=checkpoint.match(/Ultimo capitolo:\s*(\d+)\.\s*Prossimo:\s*(\d+)/);
 if(!match||+match[1]!==last||+match[2]!==last+1)fail("Checkpoint non allineato alla numerazione");
 const assets=new Set(files), authorized=new Set([...index.matchAll(/`([^`]+)`/g)].map(m=>m[1]));
 for(const [chapter,s] of by){if(chapter<manifest.startChapter)continue;for(const m of s.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){if(!assets.has(m[1]))fail("Cap. "+chapter+": asset inesistente "+m[1]);if(!authorized.has(m[1]))fail("Cap. "+chapter+": asset non indicizzato "+m[1]);}}
 const ceremonial=new Set([...index.split("\n").filter(l=>/cerimoniale|cerimoniali/i.test(l)).flatMap(l=>[...l.matchAll(/`([^`]+\.(?:png|webp|jpg))`/gi)].map(m=>m[1]).filter(p=>/cerimoniale|cerimoniali/i.test(p)||/\|\s*Cerimoniale\s*\|/i.test(l)))]);
 for(const [chapter,s] of by){if(chapter<38)continue;for(const m of s.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){if(!ceremonial.has(m[1]))continue;const allowed=manifest.events.filter(e=>e.chapter===chapter&&e.portrait===m[1]&&s.indexOf("accetta in tuo nome il sacrificio di "+e.person)>=0&&m.index>s.indexOf("accetta in tuo nome il sacrificio di "+e.person)&&m.index<s.indexOf(e.outcome));if(allowed.length!==1)fail("Ritratto cerimoniale fuori contesto: "+chapter+" "+m[1]);}}
 const keys=new Set();
 for(const event of manifest.events){
 const {chapter,person,officiant,portrait,sv,outcome,rankPortrait}=event;
 const key=chapter+":"+person;if(keys.has(key))fail("Evento duplicato "+key);keys.add(key);
 const s=by.get(chapter);if(!s){fail("Evento senza capitolo "+key);continue;}
 if(!Number.isFinite(sv)||sv<0)fail("SV non valido "+key);
 const invocation="accetta in tuo nome il sacrificio di "+person;
 const at=s.indexOf(invocation), end=s.indexOf(outcome);
 if(at<0)fail("Invocazione nominativa mancante "+key);
 if(!outcome||!outcome.includes(officiant)||!outcome.includes(person)||!outcome.includes("Azmerys")||end<0||end<=at)fail("Esito dichiarato mancante o fuori ordine "+key);
 const img=s.indexOf('src="'+portrait+'"');
 if(!portrait||img<0||img>=end||(chapter>=38&&img<=at)||!authorized.has(portrait)||!assets.has(portrait))fail("Ritratto cerimoniale assente, non autorizzato o fuori ordine "+key);
 if(rankPortrait&&s.indexOf('src="'+rankPortrait+'"',Math.max(0,end))<0)fail("Variante del nuovo rango assente dopo esito "+key);
 if(!/processione/i.test(s)||!/fior[ei]/i.test(s)||!/flaut/i.test(s)||!/tambur/i.test(s)||!/cant|coro/i.test(s)||!/avorio/i.test(s))fail("Elementi liturgici da verificare "+key);
 }
 for(const [chapter,s] of by){if(chapter<manifest.startChapter)continue;for(const m of s.matchAll(/accetta in tuo nome il sacrificio di\s+([^\s<.,;:»]+)/gi)){if(!keys.has(chapter+":"+m[1]))fail("Invocazione senza evento nel registro: "+chapter+":"+m[1]);}}
 errors.push(...validateHomage(by,manifest));
 errors.push(...validateRites(by,manifest));
 errors.push(...validateArcs(by,checkpoint,manifest));
 errors.push(...validateAdmissions(by,manifest));
 errors.push(...validateEditorial(by,manifest));
 const sv=checkpoint.split(/\r?\n/).slice(0,3).join("\n").match(/\bSV(\d+(?:[,.]\d+)?)\/1000\b/);
 const total=manifest.baseSV+manifest.events.reduce((sum,e)=>sum+e.sv,0);
 if(!sv||Math.abs(Number(sv[1].replace(",","."))-total)>1e-8)fail("SV checkpoint non coincide col registro o con la soglia corrente: atteso "+total+"/1000");
 return errors;
}

const fs=require("node:fs"), cp=require("node:child_process");
const read=p=>fs.readFileSync(p,"utf8");
const files=cp.execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0").filter(Boolean);
const errors=validate(read("stagione-iv-il-regno-del-caos.html"),read("04_CHECKPOINT.md"),read("INDICE_RITRATTI.md"),files,JSON.parse(read("VALIDAZIONE_STAGIONE_IV.json")));
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}else{console.log("PASS: struttura, immagini, registro eventi, checkpoint, controlli liturgici e scadenze narrative");}
