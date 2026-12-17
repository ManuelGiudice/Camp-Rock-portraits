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
   for(const re of rule[1])if(!re.test(body))errors.push("Cap. "+chapter+": "+rule[0]+" — elemento narrativo da verificare: "+re.source);
   if(["offerta","riparazione"].includes(key)&&!manifest.events.some(e=>e.chapter===chapter)&&!/interrott|fallit/i.test(body))errors.push("Cap. "+chapter+": evento concluso senza registro");
  }
  if(tagKeys.has("calice")!==tagKeys.has("gruppo"))errors.push("Cap. "+chapter+": celebrazione della Lussuria incompleta");
  if(tagKeys.has("calice")&&tagKeys.has("gruppo")&&tags.findIndex(m=>m[1]==="calice")>tags.findIndex(m=>m[1]==="gruppo"))errors.push("Cap. "+chapter+": ordine Lussuria invertito");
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
 const sv=checkpoint.match(/\bSV(\d+(?:[,.]\d+)?)\/200/);
 const total=manifest.baseSV+manifest.events.reduce((sum,e)=>sum+e.sv,0);
 if(!sv||Math.abs(Number(sv[1].replace(",","."))-total)>1e-8)fail("SV checkpoint non coincide col registro: atteso "+total);
 return errors;
}

const fs=require("node:fs"), cp=require("node:child_process");
const read=p=>fs.readFileSync(p,"utf8");
const files=cp.execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0").filter(Boolean);
const errors=validate(read("stagione-iv-il-regno-del-caos.html"),read("04_CHECKPOINT.md"),read("INDICE_RITRATTI.md"),files,JSON.parse(read("VALIDAZIONE_STAGIONE_IV.json")));
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}else{console.log("PASS: struttura, immagini, registro eventi, checkpoint e controlli liturgici");}
