# Il Culto di Azmerys — v6.1 leggera
Stagione IV «Il Regno del Caos». Romanzo dark fantasy adulto in italiano. Le regole sostanziali v6 restano in vigore: 01_CANONE.md, 02_PERSONAGGI.md, 03_NARRAZIONE.md e INDICE_RITRATTI.md, oltre a 07_BESTIARIO.md per le creature. Questa procedura sostituisce ogni precedente obbligo di rilettura integrale.

## Ripresa rapida
1. Leggere questo file e 04_CHECKPOINT.md: prossimo capitolo, stato corrente, priorità aperte.
2. Consultare solo le sezioni pertinenti di 01 (regole), 02 (personaggi coinvolti), 03 (forma narrativa e visiva) e INDICE_RITRATTI (immagini da usare). Non caricare sistematicamente l'intero roster, tutti i civili o tutti i ritratti. Prima di ogni blocco consultare obbligatoriamente le direttive linguistiche, stilistiche e di caratterizzazione in 03 e le schede dei personaggi in scena. Per ogni cerimonia consultare integralmente le sezioni liturgiche pertinenti di 01 e 03 e le varianti visive autorizzate nell'indice. La consultazione selettiva non autorizza omissioni o modifiche dei protocolli. In caso di dubbio sostanziale verificare la fonte competente.
3. Per la storia passata basta «Storia essenziale» in 01; le stagioni I–III sono archivio storico, non letture obbligatorie. Non rileggere i finali precedenti, backup, vecchie regole o schede superate. Non cancellare immagini referenziate. Consultare l'archivio solo per una lacuna concreta non risolta dalle fonti attive.
4. Consultare il finale dell'ultimo capitolo corrente solo se serve alla continuità. Usare il modello HTML ufficiale stagione-iv-il-regno-del-caos.html, senza ridisegnarlo. Numerazione araba indipendente. Nessun evento retroattivo.

## Scrittura
Pubblicare su richiesta, normalmente tre capitoli; blocchi più piccoli ammessi per completare realmente il lavoro nel turno. Priorità: azione, iniziativa autonoma di Azmerys e delle fazioni, crescita graduale, relazioni credibili, dialoghi naturali, continuità e scene religiose non grafiche. Nessuna pianificazione ripetitiva in chat. Non chiedere conferme su decisioni già approvate. Rispettare gerarchie, conoscenze individuali, poteri, PV/PL/SV, patti, condizioni rituali e riposo. D100 reale soltanto ove previsto, soglia fissata prima, un solo risultato registrato. Niente meccaniche nel testo narrativo.

## Pubblicazione
Controllare una volta la bozza effettiva: coerenza narrativa e degli esiti, ancore univoche consecutive, titoli anti-spoiler, ritratti autorizzati esistenti, indice e navigazione, layout esistente. Aggiornare 04 con stato corrente compatto (non cronologia), 02 solo per cambiamenti duraturi, indice solo per asset approvati nuovi. Conservare SV e conseguenze permanenti. Commit atomico su main senza forzare cambi concorrenti; verificare HEAD e contenuti. Se una capacità tecnica impedisce il commit atomico, non dichiarare pubblicazione riuscita. Link anti-cache al primo capitolo nuovo usando il commit effettivo; distinguere Git da deployment. Non ripetere briefing, verifiche o riletture già svolti senza necessità. Nessun controllo dichiarato se non svolto.

## Vincoli permanenti di resa
Registri individuali naturali, anche volgari quando coerenti; niente retorica ricorrente, moralismi, edulcorazione arbitraria delle personalità o riconciliazioni forzate. Azmerys attiva, crudele, capricciosa, superba ed esigente; rispettare ambizioni, rivalità, lutti e conseguenze. Libertà sugli sviluppi, non sulle regole. Cerimonie: rispettare ordine delle fasi simboliche, ruoli e autorizzazioni, preparazione e abiti, processione e accompagnamento liturgico, invocazione nominativa, ritratto cerimoniale nel punto prescritto, esito chiaro non grafico e conseguenze; distinguere iniziazione, investitura, celebrazione spontanea e patto. Non saltare fasi per accelerare, non inventare condizioni, premi o esiti. Applicare i dettagli dei protocolli vigenti senza aggiungere procedure di violenza reale.

## Priorità correttiva attiva
Dal capitolo 34 applicare anche la sezione finale «Correzione di ritmo e qualità» di 03_NARRAZIONE.md prima della pubblicazione di ogni blocco. È una precisazione operativa, non un nuovo motore né una revisione retroattiva. Conservare la ripresa selettiva v6.1.

## Precisione dell'esito rituale
Applicare la sezione «Dicitura vincolante dell'esito sacrificale» in 03_NARRAZIONE.md: esito nominativo, diretto, non grafico, senza dettagli pratici. Controllarlo prima del commit.

## Gate automatico di pubblicazione (dal capitolo 40)
Prima di creare tree/commit o aggiornare main, aggiornare VALIDAZIONE_STAGIONE_IV.json con gli eventi realmente conclusi nel nuovo blocco (capitolo, nomi, ritratto autorizzato, SV, frase di esito approvata; variante nuova di rango se pertinente). Eseguire il validatore scripts/valida-stagione-iv.cjs sulla bozza HTML, checkpoint e indice effettivi: in un checkout usare `node scripts/valida-stagione-iv.cjs`; in chat con accesso API riprodurre la funzione validate del file sulla bozza e sui percorsi del tree. Non chiamare create_tree/create_commit/update_ref se il risultato contiene errori; correggere e rieseguire. Non modificare il registro per mascherare errori. Il controllo strutturale non certifica la qualità letteraria o le autorizzazioni narrative: verificare anche quelle. Non riportare il registro nella pagina di lettura. Nessuna modifica alle protezioni di main. Conservare la procedura v6.1.


## Gate vincolante di risoluzione narrativa — dal capitolo 172
Registrare in VALIDAZIONE_STAGIONE_IV.json, campo arcs, ogni nuovo impegno concreto all'apertura: id univoco, kind, person, opened, due, status=open; rank per avanzamenti, rite per celebrazioni. Limiti in capitoli: investitura, preparazione e iniziazione 3; manifestazione 6 per sviluppo sostanziale; prova entro scadenza canonica e celebrazione nella sera prevista, da tradurre in capitolo limite. Conservare gli impegni precedenti e le scadenze senza cancellarli o posticiparli; al completamento status=resolved, closed e evidence (frase nominativa effettiva nella scena). Aggiornare in 04_CHECKPOINT.md il blocco ARCHI con id/status/due identici al registro. Una scadenza raggiunta senza esito blocca la pubblicazione. Fringilla III, aperta al 159, eccezione di migrazione con termine inderogabile 174. Non contano promesse, nuove autorizzazioni o grazie sostitutive. Rispettare il canone e la rappresentazione non grafica e non operativa; non forzare esiti incompatibili. Il controllo automatico verifica scadenze, evidenza testuale e alcuni esiti, mentre la registrazione completa degli impegni, la qualità e le scadenze in giorni necessitano ancora revisione narrativa. Nessuna modifica retroattiva. Il gate è obbligatorio nella procedura editoriale, non una protezione del branch GitHub.


## Ingressi religiosi ordinari — correzione Lydia
La tentazione e corruzione soprannaturale precedono o accompagnano l'ingresso, non sostituiscono il rito ordinario delle candidate. Registrare ogni nuova iniziata in admissions nel manifest con capitolo, persona, method=iniziazione, offerta già registrata, ritratto di rango e frase di esito nominativa. Il validatore controlla le corrispondenze con la scena e il registro; verificare manualmente che nessun ingresso sia omesso. Le eccezioni canoniche distinte non sono scorciatoie per le candidate ordinarie. La correzione autorizzata riguarda i capitoli 167–168 e la continuità dei registri; la celebrazione del giorno59 è l'iniziazione, non il Calice. Rappresentazione non grafica e non operativa.


## Procedura unica di revisione prepubblicazione — dal capitolo 175
Non aggiungere ulteriori documenti di controllo per ogni errore. Prima della stesura, leggere il checkpoint corrente e le sezioni pertinenti di 01 e 03; individuare gli impegni con scadenza. Dopo la stesura, effettuare tre passaggi sulla bozza effettiva: (1) liturgia: confrontare le scene con il protocollo vigente, ruoli, sequenze, esiti fittizi non grafici, immagini e autorizzazioni; (2) resa narrativa: rileggere il testo visibile come romanzo, eliminando metanarrazione, formule burocratiche, note tecniche e ripetizioni; (3) continuità: confrontare sviluppi effettivi, ranghi, poteri, rapporti, eventi, scadenze e registri. Correggere prima del commit. Eseguire validate sui contenuti corretti, non su una bozza precedente; non dichiarare controlli semantici superati se non svolti. Il controllo automatico editoriale, dal cap.163, intercetta espressioni tecniche note e la dicitura non grafica degli esiti registrati. I test negativi devono fallire la validazione. Non sostituire la lettura con parole chiave. Nessuna garanzia assoluta di qualità o completezza; il gate resta editoriale e non una protezione nativa GitHub. Correzioni dei capitoli 165–174 limitate alle omissioni e intrusioni tecniche individuate, senza nuovi eventi né variazioni di SV o ranghi. Conservare il cap.150 come pubblicato secondo la precedente decisione.


## Link di lettura stabili
Conservare il sistema di navigazione della pagina Stagione IV: un collegamento #capitolo-N apre il capitolo N con i precedenti esclusi temporaneamente dal layout, indice richiudibile e pulsante per mostrarli. I capitoli successivi rimangono leggibili in continuità, e i collegamenti ai precedenti li rendono nuovamente visibili. Non ripristinare lo scorrimento animato iniziale o eliminare il codice di allineamento. Link anti-cache come sempre. Questo evita lo spostamento dovuto ai ritratti dei capitoli precedenti.


## Collegamenti di lettura autonoma — correzione mobile
Per ogni nuovo blocco pubblicare atomicamente anche `s4-lettura-N.html` (N = primo capitolo del blocco): documento HTML autonomo con gli stessi stili e soltanto le sezioni originali del nuovo blocco, senza capitoli precedenti e senza script o ancore necessarie per aprire il primo capitolo. Conservare percorsi relativi dei ritratti, indice e link alla pagina integrale. Verificare che il primo capitolo nella pagina autonoma coincida con N e che le sezioni coincidano esattamente con l'HTML validato. Fornire come link principale la pagina autonoma con parametro anti-cache, senza hash. La pagina integrale resta l'archivio canonico. In caso di correzioni retroattive aggiornare anche le pagine autonome interessate.


Applicare la direttiva vigente dal capitolo 175 in 01_CANONE.md e 03_NARRAZIONE.md: ranghi I–V illimitati, prove Lydia/Fringilla/Arya e priorità Yennefer.

## Briefing liturgico dal capitolo 230
Per le celebrazioni pertinenti consultare anche la sezione «Direttiva narrativa dal capitolo 230 — briefing liturgico del 19 dicembre 2026» in 03_NARRAZIONE.md: preparazione e vestizione come resa letteraria, atmosfera e punto di vista, invocazione ed esito sintetico, giudizio divino, conclusione e caratterizzazione. Integra la checklist vigente e la revisione qualitativa manuale, senza nuovi automatismi, modifiche del checkpoint o ripetizioni metanarrative. Conservare il gate automatico esistente.

## Consultazione mirata — ottimizzazione dal cap.230
Il checkpoint operativo contiene lo stato sintetico, la continuità recente e il registro ARCHI integro; il checkpoint integrale fino al 229 è conservato in archivio/checkpoint-s4-fino-229.md. Consultare lo storico solo per lacune concrete, senza ignorare informazioni e direttive ancora pertinenti. Aggiornare lo stato sintetico con gli sviluppi effettivi nei futuri blocchi; non ricostruire la cronologia in testa.

Mappa delle sezioni (titoli testuali, non copie delle regole):
- 01_CANONE.md: Lore permanente; Combattimento, guarigione e dotazioni; Appartenenza e stati; Cerimonie e Sangue Versato; Gerarchia, privilegi e liturgia; Patti, prove e grazie; Avvento; direttive dal 175 in poi e Grazia del Dominio delle Sfere.
- 02_PERSONAGGI.md: caratterizzazioni individuali; roster avversario; civili; aggiornamenti specifici più recenti. Consultare solo i personaggi presenti e gli aggiornamenti pertinenti; non usare un rango iniziale come stato corrente.
- 03_NARRAZIONE.md: per ogni blocco, sezioni iniziali Priorità, Personaggi e dialoghi, Registro adulto e immersione, Continuità e pubblicazione; Correzione di ritmo e qualità; Revisione qualitativa vincolante; Standard qualitativo vincolante; Direttiva editoriale dal 214 e Revisione cumulativa dal 217. Per la vita religiosa leggere anche le sezioni Gloria dell'Imperatrice, Priorità delle celebrazioni serali, Vita religiosa quotidiana e le precisazioni pertinenti. Per le scene liturgiche leggere integralmente le sezioni pertinenti di 01 e 03, inclusi Checklist liturgica vincolante, Regola visiva prioritaria, Dicitura vincolante e Briefing dal capitolo 230. Il protocollo visivo e l'indice restano le fonti delle immagini.
- INDICE_RITRATTI.md: consultare le sole righe dei personaggi in scena e le regole d'uso.
- VALIDAZIONE_STAGIONE_IV.json e scripts/valida-stagione-iv.cjs: conservare il gate completo, inclusi registro archi ed eventi, senza semplificarlo.
La mappa non sostituisce alcuna regola o obbligo di lettura già vigente; in caso di dubbio recuperare le sezioni originali. Nessuna direttiva modificata.

## Controllo permanente delle conoscenze individuali — dal capitolo 233
Consultare obbligatoriamente la sezione omonima di 03_NARRAZIONE.md prima di ogni blocco. Nella revisione di continuità verificare fonte, momento e destinatari effettivi delle informazioni, distinguendo osservazione, notizia ricevuta, deduzione, sospetto e ignoranza; valutare le reazioni secondo le conoscenze e la personalità individuali, senza ostilità predefinite. Mantenere nel checkpoint sintetico solo le asimmetrie informative rilevanti. Nessun nuovo documento, automatismo o controllo tecnico sostitutivo.

## Priorità flessibili e maturazione degli archi — dal capitolo 233
Consultare la sezione omonima in 03_NARRAZIONE.md. Le priorità del briefing guidano la fase narrativa senza imporre tutti gli sviluppi al prossimo blocco. Distinguere proposte e impegni effettivi; conservare scadenze, gate e sorpresa narrativa. Nessun nuovo automatismo.

## Celebrazione della Lussuria — briefing approvato dal capitolo 236
Per la variante unitaria della Lussuria consultare la sezione omonima in 01_CANONE.md e 03_NARRAZIONE.md: apertura e celebrazione dei guerrieri adulti, poi tributo conclusivo del Calice d'Oro; fedeli presenti e incarichi liturgici; giudizio e inno. Applicare la verifica prospettica dell'ordine dal 236, conservando integralmente i controlli storici e tutti gli altri gate. Nessuna revisione retroattiva o evento già avvenuto.

## Distribuzione dell'iniziativa religiosa — dal capitolo 251
Non attribuire sistematicamente le celebrazioni a Morticia. Rispettare la superiore autorità di Connie VII e Mitchie VI e dare spazio alle altre sacerdotesse secondo carattere, rango, competenze e vicende. Consultare la direttiva omonima in 03_NARRAZIONE.md. Nessuna riscrittura retroattiva.

## Attribuzione delle officianti — precisazione dal capitolo 251
Per le celebrazioni ordinarie considerare anche l'importanza narrativa e religiosa dell'evento, la motivazione e le preferenze espresse dalle officianti abilitate. Nell'investitura l'officiante è la candidata stessa; Connie conferisce il rango, Azmerys autorizza. Non confondere investitura e iniziazione. Applicare le precisazioni in 01_CANONE.md e 03_NARRAZIONE.md senza riscrivere gli eventi precedenti.

## Contratti divini e attribuzione narrativa — dal capitolo 251
Riprendere l'iniziativa autonoma di Azmerys mediante proposte di contratti significativi, secondo limiti e condizioni in 01_CANONE.md. Distinguere il contratto dalla prova e dalla celebrazione ordinaria; per la responsabilità narrativa dell'adempimento e le condanne riparatrici consultare la precisazione omonima in 01 e 03.

## Priorità permanente: Azmerys antagonista — dal capitolo 251
Rafforzare crudeltà, superbia, inganno e manipolazione di Azmerys attraverso sviluppi effettivi della trama, non solo registro imperioso. Consultare la direttiva omonima in 03_NARRAZIONE.md; conservare limiti, condizioni dei patti, conoscenze individuali e autonomia narrativa.

## Corruzione demoniaca e caratterizzazione delle fedeli — dal capitolo 251
Rendere visibili nelle scelte e nei dialoghi delle fedeli i valori oscuri della dottrina di Azmerys, secondo la corruzione permanente già canonica. Consultare la direttiva omonima in 03_NARRAZIONE.md; conservare personalità, legami, ricordi e conseguenze.

## Progressione della corruzione demoniaca — dal capitolo 251
La permanenza nel Culto approfondisce gradualmente la corruzione soprannaturale e l'affinità delle fedeli con i peccati e gli ideali di Azmerys. Applicare la direttiva omonima in 01_CANONE.md e 03_NARRAZIONE.md, senza contatori, scatti automatici o riscritture retroattive.

## Proporzionalità del prestigio liturgico — dal capitolo 251
Non confondere autorità superiore con partecipazione obbligatoria alle celebrazioni ordinarie. Applicare la direttiva omonima in 03_NARRAZIONE.md, mantenendo le attribuzioni personali e le eccezioni già canoniche.

## Obbligatorietà dei contratti divini e autonomia dei Witcher — dal capitolo 252
Un contratto assegnato direttamente da Azmerys a una fedele è vincolante in virtù della sua autorità imperiale; la fedele può proporre patti, ma non rifiutare un contratto assegnato. Gli estranei al Culto conservano la facoltà di rifiutare. Consultare 01 e 03. Restituire iniziativa indipendente a Geralt e agli altri Witcher: caccia ai mostri, indagini, contratti professionali e conseguenze per le comunità, anche senza intervento del Culto. Non imporre presenze a ogni blocco.

## Recupero della centralità dei protagonisti e controllo cumulativo — briefing dal capitolo 254
Applicare la direttiva omonima in 03_NARRAZIONE.md. Geralt, Ciri e Vilgefortz sono priorità assolute di recupero narrativo; il Continente e le fazioni conservano vita autonoma. Consultare checkpoint e apparizioni effettive prima di scrivere. Ogni tre blocchi (nove capitoli, prima verifica al 262) riesaminare peso, iniziativa, assenze e sviluppi concreti dei protagonisti, senza imporre quote o riempitivi. Autocritica editoriale severa e cumulativa distinta dal gate tecnico. Nessuna riscrittura retroattiva, modifica statistica o evento già avvenuto.

## Bestiario condiviso ed ecosistema vivo — briefing dopo il capitolo 256
Applicare la direttiva omonima in 03_NARRAZIONE.md. Creature di The Witcher come fauna locale ripetibile, individui rari, minacce legate a luoghi e maledizioni, entità intelligenti e anomalie dimensionali distinte. Interazioni autonome fra popolazione, mostri, Witcher, Culto e altre fazioni, inclusi incontri imprevisti e missioni concorrenti. Nuovi ritratti solo dopo approvazione e verifica nell'indice. Nessun mostro, missione, statistica o evento nuovo si considera già introdotto per effetto del briefing.

## Bestiario consolidato — dal capitolo 257
Consultare `07_BESTIARIO.md` solo quando una creatura, un'evocazione, un contratto di caccia o un incontro pertinente entra nel blocco. È la fonte specialistica per 21 specie, SV, habitat, abilità e regole di Mitchie; prevale sulle precedenti limitazioni incompatibili del bestiario, non sui fatti storici. Controllare i percorsi in INDICE_RITRATTI.md. Non introdurre nuovi sistemi gestionali. Ripresa selettiva invariata.

## Avvento — soglia aggiornata dal capitolo 257
Obiettivo di lungo periodo: 1.000 SV cumulativi; Avvento escluso per tutta la Stagione IV, anche qualora fosse raggiunta la soglia. Conservare SV già maturati, capacità e limiti pre-Avvento, nessuna accelerazione artificiale. Applicare 01_CANONE.md; le soglie storiche di 200 SV nei resoconti precedenti non sono operative.

## Identità dark fantasy del Continente — dal capitolo 257
Applicare la direttiva «Continente crudo, conflittuale e non idealizzato» in 03_NARRAZIONE.md e le caratterizzazioni in 02_PERSONAGGI.md. Diffidenza, opportunismo, stigma dei Witcher, tensioni fra popoli, guerre, povertà, mostri e conseguenze credibili; niente cordialità o moralismo uniformi. Conservare empatia, codice morale e autonomia dei singoli quando coerenti. Nessuna riscrittura retroattiva.

## Ambiguità morale e reazioni individuali — dal capitolo 257
Applicare la precisazione omonima in 03_NARRAZIONE.md. Azmerys non è l'unica origine del male nel Continente; demoni, mostri, persone e fazioni hanno interessi indipendenti. Nessuna divisione automatica tra Culto malvagio e resto del mondo virtuoso; nessun rimorso, perdono, riconciliazione o lezione morale obbligatori. Reazioni coerenti con personalità, legami e circostanze. Conservare conseguenze permanenti, autonomia e conoscenze individuali.
