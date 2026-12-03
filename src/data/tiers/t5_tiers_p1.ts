import type { ReactionExercise } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type ReactionTierOverride = Partial<
  Pick<ReactionExercise, 'situationRo' | 'weakAnswerRo' | 'options' | 'puzzleTokens' | 'correctAnswer'>
>;

export const REACTION_TIERS_P1: Record<string, Partial<Record<VocabLevel, ReactionTierOverride>>> = {
  'rx-m-01': {
    basic: {
      situationRo: 'Mama merge cu micul Lucian la doctor în oraș, fiindcă are griji că băiatul încă nu vorbește.',
      options: [
        'Critic faptul că Mama a mers cu Lucian la doctor, deoarece medicul i-a făcut imediat o operație mică sub limbă.',
        'Apreciez faptul că Mama are grijă de fiu și merge la doctor, deoarece ajutorul la timp protejează copilul.',
        'Nu accept faptul că Mama s-a speriat la patru ani, deoarece Lucian vorbea deja foarte clar cu prietenii săi.',
      ],
      correctAnswer: 'Apreciez faptul că Mama are grijă de fiu și merge la doctor, deoarece ajutorul la timp protejează copilul.',
    },
    advanced: {
      situationRo: 'Cuprinsă de neliniște maternă, Mama îl conduce pe micuțul Lucian la oraș spre a consulta un medic despre tăcerea sa.',
      options: [
        'Critic faptul că Mama a recurs la consultația medicală, întrucât doctorul a impus imediat o intervenție chirurgicală sub limbă.',
        'Apreciez faptul că Mama manifestă responsabilitate maternă și consultă medicul, deoarece vigilența părinților previne dificultățile ulterioare.',
        'Nu accept faptul că Mama a manifestat o îngrijorare nefondată la patru ani, întrucât copilul articula deja fluent cuvintele în sat.',
      ],
      correctAnswer: 'Apreciez faptul că Mama manifestă responsabilitate maternă și consultă medicul, deoarece vigilența părinților previne dificultățile ulterioare.',
    },
  },
  'rx-m-02': {
    basic: {
      situationRo: 'Lionel îi spune în glumă fratelui mic Lucian că prietena lui, Rafira, a murit.',
      options: [
        'Nu accept faptul că Lionel spune o glumă așa de tristă, deoarece minciuna îl sperie foarte tare pe fratele mic.',
        'Critic faptul că Lucian s-a supărat pe fratele lui, deoarece Lionel a vrut doar să citească împreună o poezie.',
        'Apreciez faptul că Lionel l-a pregătit cu grijă pe fratele lui, deoarece Rafira plecase într-un oraș foarte mare.',
      ],
      correctAnswer: 'Nu accept faptul că Lionel spune o glumă așa de tristă, deoarece minciuna îl sperie foarte tare pe fratele mic.',
    },
    advanced: {
      situationRo: 'Fratele mai mare Lionel născocește intenționat zvonul fals privind moartea Rafirei pentru a-l tulbura pe micul Lucian.',
      options: [
        'Nu accept faptul că Lionel recurge la o farsă atât de crudă față de fratele mai mic, deoarece minciuna îi provoacă o suferință inutilă.',
        'Critic faptul că Lucian a reacționat sensibil față de fratele său, întrucât Lionel urmărea doar să-i recite versurile noi ale tatălui.',
        'Apreciez faptul că Lionel i-a transmis cu tact o veste delicată fratelui său, deoarece Rafira se mutase departe cu familia ei.',
      ],
      correctAnswer: 'Nu accept faptul că Lionel recurge la o farsă atât de crudă față de fratele mai mic, deoarece minciuna îi provoacă o suferință inutilă.',
    },
  },
  'rx-m-03': {
    basic: {
      situationRo: 'Servitorul lasă o oală cu apă foarte fierbinte jos pe podea, acolo unde se juca fetița Lelia.',
      options: [
        'Critic faptul că servitorul a lăsat apă fierbinte jos pe podea, deoarece neatenția lângă copii mici este foarte periculoasă.',
        'Nu accept faptul că Lelia a fugit singură în curtea vecinului seara, deoarece părinții îi spuseseră să stea în casă.',
        'Apreciez faptul că servitorul a adus repede apa fierbinte jos, deoarece Lelia voia să ajute frații la spălat.',
      ],
      correctAnswer: 'Critic faptul că servitorul a lăsat apă fierbinte jos pe podea, deoarece neatenția lângă copii mici este foarte periculoasă.',
    },
    advanced: {
      situationRo: 'Din neglijență gravă, servitorul așază un vas mare cu apă clocotită direct pe podeaua bucătăriei lângă micuța Lelia.',
      options: [
        'Critic faptul că servitorul a dat dovadă de neglijență gravă lăsând vasul jos, deoarece imprudența adulților generează tragedii ireparabile.',
        'Nu accept faptul că micuța Lelia a părăsit neînsoțită gospodăria noaptea, întrucât părinții îi interziseseră categoric să iasă din grădină.',
        'Apreciez faptul că servitorul a pregătit prompt apa caldă pe podea, deoarece Lelia dorea să contribuie la treburile gospodărești.',
      ],
      correctAnswer: 'Critic faptul că servitorul a dat dovadă de neglijență gravă lăsând vasul jos, deoarece imprudența adulților generează tragedii ireparabile.',
    },
  },
  'rx-m-04': {
    basic: {
      situationRo: 'Sătenii din Lancrăm spun o vorbă rea că moșul Simion ar fi vândut dealul pentru un ceas.',
      options: [
        'Critic faptul că moșul Simion a dat banii oamenilor pe ceasuri scumpe, deoarece satul avea nevoie de o școală nouă.',
        'Nu accept faptul că sătenii spun minciuni urâte despre moșul Simion, deoarece bârfa fără dovezi strică numele omului cinstit.',
        'Apreciez faptul că sătenii au spus cu zâmbet o poveste veche de demult, deoarece glumele frumoase unesc oamenii din sat.',
      ],
      correctAnswer: 'Nu accept faptul că sătenii spun minciuni urâte despre moșul Simion, deoarece bârfa fără dovezi strică numele omului cinstit.',
    },
    advanced: {
      situationRo: 'Comunitatea din Lancrăm răspândește o legendă nedreaptă potrivit căreia moșul Simion ar fi înstrăinat dealul Coasta pentru un ceas vienez.',
      options: [
        'Critic faptul că moșul Simion a risipit fondurile comunității la Viena, deoarece sătenii își doreau o școală modernă pe deal.',
        'Nu accept faptul că sătenii propagă zvonuri calomnioase despre moșul Simion, deoarece judecata pripită pângărește demnitatea unui om integru.',
        'Apreciez faptul că sătenii au conservat cu umor o anecdotă istorică vieneză, deoarece folclorul local consolidează solidaritatea comunitară.',
      ],
      correctAnswer: 'Nu accept faptul că sătenii propagă zvonuri calomnioase despre moșul Simion, deoarece judecata pripită pângărește demnitatea unui om integru.',
    },
  },
  'rx-m-05': {
    basic: {
      situationRo: 'Tatăl lui Lucian aduce mașini agricole noi și îi învață pe țăranii din sat să lucreze ușor cu ele.',
      options: [
        'Apreciez faptul că tatăl a ajutat țăranii și le-a arătat cum merge mașina, deoarece așa munca tuturor a devenit mai ușoară.',
        'Critic faptul că tatăl preot a cumpărat mașini mari în locul slujbei, deoarece mașina nouă a stricat grâul familiei.',
        'Nu accept faptul că tatăl a ținut secret cum merg mașinile agricole, deoarece oamenii din sat nu aveau bani de cărți.',
      ],
      correctAnswer: 'Apreciez faptul că tatăl a ajutat țăranii și le-a arătat cum merge mașina, deoarece așa munca tuturor a devenit mai ușoară.',
    },
    advanced: {
      situationRo: 'Tatăl naratorului introduce tehnica agricolă modernă în Lancrăm și îi inițiază cu generozitate pe țărani în utilizarea ei.',
      options: [
        'Apreciez faptul că tatăl naratorului și-a împărtășit cu altruism priceperea tehnică, deoarece progresul colectiv ușurează truda întregii comunități.',
        'Critic faptul că preotul satului a prioritizat mecanizarea gospodăriei în detrimentul misiunii sale, deoarece utilajul Ghibolu a compromis recolta.',
        'Nu accept faptul că tatăl naratorului a tăinuit funcționarea mașinilor agricole, întrucât țăranii erau lipsiți de resurse culturale.',
      ],
      correctAnswer: 'Apreciez faptul că tatăl naratorului și-a împărtășit cu altruism priceperea tehnică, deoarece progresul colectiv ușurează truda întregii comunități.',
    },
  },
  'rx-m-06': {
    basic: {
      situationRo: 'Lia vine lângă Cristian și logodnica lui Nina în parc și îi spune Ninei răutăcios că Cristian nu o iubește.',
      options: [
        'Apreciez faptul că Lia a vorbit cald cu Nina și a ajutat-o să pregătească nunta, deoarece ambele fete voiau să fie prietene.',
        'Critic faptul că Lia a supărat-o pe Nina în public prin ghicitul ei rece, deoarece o fată nevinovată nu merită să sufere.',
        'Nu accept faptul că Nina a plecat tristă din parc fără să asculte tot, deoarece Cristian îi ceruse Liei să ghicească.',
      ],
      correctAnswer: 'Critic faptul că Lia a supărat-o pe Nina în public prin ghicitul ei rece, deoarece o fată nevinovată nu merită să sufere.',
    },
    advanced: {
      situationRo: 'Întâlnindu-i în parc pe Cristian și pe Nina, Lia recurge la un «ghicit» ironic spre a-i mărturisi Ninei lipsa de iubire a logodnicului.',
      options: [
        'Apreciez faptul că Lia a îndemnat-o cu tact pe Nina să își pregătească nunta, întrucât ambele tinere aspirau la o prietenie sinceră.',
        'Critic faptul că Lia a ales să o umilească public pe Nina printr-un joc cinic, deoarece o ființă nevinovată nu merită să sufere gratuit.',
        'Nu accept faptul că Nina s-a îndepărtat ofensată fără a-i asculta justificările, deoarece Cristian solicitase personal intervenția Liei.',
      ],
      correctAnswer: 'Critic faptul că Lia a ales să o umilească public pe Nina printr-un joc cinic, deoarece o ființă nevinovată nu merită să sufere gratuit.',
    },
  },
  'rx-m-07': {
    basic: {
      situationRo: 'Cristian rămâne cu logodnica Nina, deși o iubește pe Lia și nu are curaj să spună adevărul.',
      options: [
        'Apreciez faptul că Cristian a vorbit repede în parc și i-a spus Ninei adevărul curat, deoarece sinceritatea ajută pe toți.',
        'Critic faptul că Cristian a ales-o pe Lia din prima zi la magazin, deoarece logodna cu Nina fusese doar o simplă glumă.',
        'Nu accept faptul că Cristian o minte pe Nina și tace mereu, deoarece lipsa de sinceritate aduce durere tuturor.',
      ],
      correctAnswer: 'Nu accept faptul că Cristian o minte pe Nina și tace mereu, deoarece lipsa de sinceritate aduce durere tuturor.',
    },
    advanced: {
      situationRo: 'Cristian menține logodna formală cu Nina, deși nutrește sentimente pentru Lia și șovăie să își asume adevărul.',
      options: [
        'Apreciez faptul că Cristian a intervenit prompt în parc pentru a-i mărturisi Ninei adevărul, deoarece sinceritatea previne orice echivoc dureros.',
        'Critic faptul că Cristian s-a orientat către Lia încă din prima întâlnire, întrucât logodna cu Nina constituise o simplă ironie.',
        'Nu accept faptul că Cristian manifestă indecizie și o amăgește pe Nina, deoarece duplicitatea afectivă generează suferință inevitabilă tuturor.',
      ],
      correctAnswer: 'Nu accept faptul că Cristian manifestă indecizie și o amăgește pe Nina, deoarece duplicitatea afectivă generează suferință inevitabilă tuturor.',
    },
  },
  'rx-m-08': {
    basic: {
      situationRo: 'Veronica Micle îi scrie sincer lui Eminescu și îi cere să nu fie ipocrit, ci să rămână prieten bun.',
      options: [
        'Nu accept faptul că Veronica îi spune dur lui Eminescu să nu îi mai scrie niciodată, deoarece supărarea i-a rupt prietenia.',
        'Critic faptul că Veronica îi vorbește cu mânie poetului despre versurile lui vechi, deoarece ea nu iubea succesul lui.',
        'Apreciez faptul că Veronica Micle rămâne demnă și cere sinceritate, deoarece respectul contează și după iubire.',
      ],
      correctAnswer: 'Apreciez faptul că Veronica Micle rămâne demnă și cere sinceritate, deoarece respectul contează și după iubire.',
    },
    advanced: {
      situationRo: 'În epistola sa către Mihai Eminescu, Veronica Micle respinge ranchiuna și solicită o prietenie sinceră, lipsită de ipocrizie.',
      options: [
        'Nu accept faptul că Veronica îi interzice categoric poetului orice corespondență ulterioară, întrucât amărăciunea a ruinat dialogul lor.',
        'Critic faptul că Veronica îi reproșează agresiv versurile celebre din elegia anterioară, deoarece invidia îi umbrea aprecierea estetică.',
        'Apreciez faptul că Veronica Micle își păstrează demnitatea morală și pretinde onestitate, deoarece respectul reciproc transcende chiar declinul iubirii.',
      ],
      correctAnswer: 'Apreciez faptul că Veronica Micle își păstrează demnitatea morală și pretinde onestitate, deoarece respectul reciproc transcende chiar declinul iubirii.',
    },
  },
  'rx-m-09': {
    basic: {
      situationRo: 'Tânărul profesor din textul lui Călinescu își plătește chiria la timp, ține liniște și citește cu drag.',
      options: [
        'Critic faptul că profesorul citește doar cărți vechi pentru examen, deoarece după școală nu mai trebuie să deschidă cărți.',
        'Apreciez faptul că profesorul este un om corect și citește zilnic, deoarece cărțile ne fac mintea mai bună mereu.',
        'Nu accept faptul că tânărul profesor uită să plătească chiria la gazdă, deoarece bătrâna așteaptă banii de luni întregi.',
      ],
      correctAnswer: 'Apreciez faptul că profesorul este un om corect și citește zilnic, deoarece cărțile ne fac mintea mai bună mereu.',
    },
    advanced: {
      situationRo: 'Protagonistul lui George Călinescu își achită punctual obligațiile locative, respectă liniștea și aprofundează lectura zilnic din pasiune.',
      options: [
        'Critic faptul că naratorul parcurge exclusiv manuale didactice depășite, deoarece ulterior absolvirii lectura devine complet inutilă.',
        'Apreciez faptul că tânărul intelectual îmbină probitatea morală cu pasiunea pentru lectură, deoarece cultura autentică cere disciplină perpetuă.',
        'Nu accept faptul că tânărul chiriaș își neglijează datoriile financiare achiziționând volume costisitoare, întrucât gazda așteaptă plata cu îngrijorare.',
      ],
      correctAnswer: 'Apreciez faptul că tânărul intelectual îmbină probitatea morală cu pasiunea pentru lectură, deoarece cultura autentică cere disciplină perpetuă.',
    },
  },
  'rx-m-10': {
    basic: {
      situationRo: 'Doctorul din povestea lui Călinescu, după ce a luat diploma, nu mai citește nicio carte sau revistă medicală.',
      options: [
        'Apreciez faptul că doctorul a lăsat deoparte cărțile medicale după școală, deoarece munca din spital ajunge fără lectură.',
        'Nu accept faptul că profesorul îi arată doctorului romane seara, deoarece un medic ocupat nu are timp de cărți lungi.',
        'Critic faptul că doctorul nu mai citește nimic după diplomă, deoarece medicina se schimbă mereu și bolnavii au nevoie de știință nouă.',
      ],
      correctAnswer: 'Critic faptul că doctorul nu mai citește nimic după diplomă, deoarece medicina se schimbă mereu și bolnavii au nevoie de știință nouă.',
    },
    advanced: {
      situationRo: 'Medicul evocat de Călinescu abandonează definitiv studiul și revistele de specialitate imediat după obținerea diplomei universitare.',
      options: [
        'Apreciez faptul că medicul a renunțat la publicațiile științifice ulterior absolvirii, întrucât practica clinică suplinește integral studiul teoretic.',
        'Nu accept faptul că naratorul îi sugerează medicului romane moderne seara, deoarece un profesionist ocupat preferă discuțiile relaxate.',
        'Critic faptul că medicul a abandonat perfecționarea continuă după obținerea diplomei, deoarece stagnarea științifică periclitează direct sănătatea pacienților.',
      ],
      correctAnswer: 'Critic faptul că medicul a abandonat perfecționarea continuă după obținerea diplomei, deoarece stagnarea științifică periclitează direct sănătatea pacienților.',
    },
  },
  'rx-m-11': {
    basic: {
      situationRo: 'Baba-gazdă îl sâcâie pe profesor și zice în glumă că doar copiii trebuie să citească, nu oamenii mari.',
      options: [
        'Critic faptul că profesorul s-a supărat rău și a certat bătrâna, deoarece gazda îi cerea doar banii de chirie la timp.',
        'Nu accept faptul că bătrâna crede că doar copiii trebuie să citească, deoarece cărțile ajută mintea omului la orice vârstă.',
        'Apreciez faptul că bătrâna i-a adus chiriașului cărți frumoase de la bibliotecă, deoarece și ea citea zilnic romane.',
      ],
      correctAnswer: 'Nu accept faptul că bătrâna crede că doar copiii trebuie să citească, deoarece cărțile ajută mintea omului la orice vârstă.',
    },
    advanced: {
      situationRo: 'Gazda îl sâcâie ironic pe chiriaș, susținând prejudecata că lectura constituie o corvoadă rezervată exclusiv școlarilor.',
      options: [
        'Critic faptul că tânărul intelectual și-a pierdut calmul alungând-o pe bătrână, întrucât gazda solicita exclusiv achitarea punctuală a chiriei.',
        'Nu accept faptul că bătrâna reduce lectura la o simplă obligație școlară, deoarece această prejudecată limitează evoluția spirituală a adulților.',
        'Apreciez faptul că gazda i-a procurat volume contemporane din bibliotecă, deoarece ea însăși cultiva lectura asiduă a romanelor.',
      ],
      correctAnswer: 'Nu accept faptul că bătrâna reduce lectura la o simplă obligație școlară, deoarece această prejudecată limitează evoluția spirituală a adulților.',
    },
  },
  'rx-m-12': {
    basic: {
      situationRo: 'Unchiul Nicanor îi dă nepotului un creion și îl învață să-și recunoască greșelile și să lase fapte bune.',
      options: [
        'Critic faptul că unchiul îi spune nepotului să nu șteargă niciodată cu guma, deoarece greșelile mici nu pot fi corectate.',
        'Nu accept faptul că nepotul a aruncat imediat creionul de lemn, deoarece băiatul voia numai un ceas scump de la oraș.',
        'Apreciez faptul că unchiul Nicanor îi dă sfaturi bune prin povestea creionului, deoarece povețele înțelepte ajută tinerii în viață.',
      ],
      correctAnswer: 'Apreciez faptul că unchiul Nicanor îi dă sfaturi bune prin povestea creionului, deoarece povețele înțelepte ajută tinerii în viață.',
    },
    advanced: {
      situationRo: 'Unchiul Nicanor îi oferă nepotului o parabolă simbolică a creionului, îndemnându-l la rectificarea erorilor și fapte demne.',
      options: [
        'Critic faptul că unchiul îi interzice categoric nepotului să își repare scăpările, deoarece erorile minore devin ireversibile fără sprijin.',
        'Nu accept faptul că adolescentul a disprețuit darul modest al unchiului, întrucât tânărul râvnea exclusiv la obiecte luxoase.',
        'Apreciez faptul că unchiul Nicanor transmite repere morale printr-o parabolă sugestivă, deoarece înțelepciunea mentorilor clădește caractere integre.',
      ],
      correctAnswer: 'Apreciez faptul că unchiul Nicanor transmite repere morale printr-o parabolă sugestivă, deoarece înțelepciunea mentorilor clădește caractere integre.',
    },
  },
  'rx-m-13': {
    basic: {
      situationRo: 'Un prieten întârzie mereu câte 20–25 de minute la întâlnire fără să dea niciun mesaj.',
      options: [
        'Apreciez faptul că prietenul ajunge mereu cu o jumătate de oră mai devreme, deoarece așa are timp bun să citească.',
        'Nu accept faptul că prietenii merg să vorbească în parc după școală, deoarece mesajele pe telefon sunt mai rapide azi.',
        'Critic faptul că prietenul întârzie des fără să anunțe, deoarece așa arată că nu respectă timpul colegului său.',
      ],
      correctAnswer: 'Critic faptul că prietenul întârzie des fără să anunțe, deoarece așa arată că nu respectă timpul colegului său.',
    },
    advanced: {
      situationRo: 'Un coleg își face un obicei din a întârzia sistematic douăzeci și cinci de minute la întâlnirile stabilite fără preaviz.',
      options: [
        'Apreciez faptul că tovarășul sosește cu o jumătate de oră mai devreme, întrucât intervalul suplimentar îi favorizează lectura liniștită.',
        'Nu accept faptul că adolescenții optează pentru dialoguri directe în parc, deoarece mesageria digitală optimizează interacțiunile cotidiene.',
        'Critic faptul că prietenul întârzie sistematic fără nicio notificare prealabilă, deoarece lipsa de punctualitate trădează lipsă de considerație.',
      ],
      correctAnswer: 'Critic faptul că prietenul întârzie sistematic fără nicio notificare prealabilă, deoarece lipsa de punctualitate trădează lipsă de considerație.',
    },
  },
  'rx-m-14': {
    basic: {
      situationRo: 'Un elev scrie cu pixul pe cărțile bibliotecii și vorbește tare la telefon în sala de lectură.',
      options: [
        'Nu accept faptul că un elev strică cărțile și face gălăgie în sală, deoarece încalcă regulile și îi încurcă pe ceilalți.',
        'Critic faptul că bibliotecara îl roagă calm pe elev să tacă în sală, deoarece la telefon poți vorbi oriunde în școală.',
        'Apreciez faptul că un elev scrie cu pixul pe paginile împrumutate, deoarece așa arată altor elevi unde sunt ideile bune.',
      ],
      correctAnswer: 'Nu accept faptul că un elev strică cărțile și face gălăgie în sală, deoarece încalcă regulile și îi încurcă pe ceilalți.',
    },
    advanced: {
      situationRo: 'Un vizitator al bibliotecii deteriorează exemplarele împrumutate cu însemnări și perturbă liniștea sălii prin convorbiri telefonice.',
      options: [
        'Nu accept faptul că cititorul degradează fondul de carte și tulbură liniștea sălii, deoarece sfidează regulamentul și lezează dreptul celorlalți.',
        'Critic faptul că doamna bibliotecară îi solicită politicos discreție în sală, deoarece convorbirile telefonice sunt tolerate în orice spațiu public.',
        'Apreciez faptul că un licean adnotează cu pixul volumele publice, deoarece le facilitează astfel viitorilor cititori sinteza esențială.',
      ],
      correctAnswer: 'Nu accept faptul că cititorul degradează fondul de carte și tulbură liniștea sălii, deoarece sfidează regulamentul și lezează dreptul celorlalți.',
    },
  },
  'rx-m-15': {
    basic: {
      situationRo: 'Tatăl lui Lucian nu arată multe emoții, dar când băiatul spune clar primul «r», strigă bucuros «Bravo!».',
      options: [
        'Critic faptul că tatăl l-a certat tare pe Lucian la masă pentru greșeală, deoarece frica oprește copilul să mai vorbească.',
        'Apreciez faptul că tatăl l-a lăudat cu bucurie la momentul bun, deoarece lauda părinților dă copilului curaj.',
        'Nu accept faptul că familia a ascuns bucuria la masă fără motiv, deoarece părinții trebuie să vadă pașii mici ai copilului.',
      ],
      correctAnswer: 'Apreciez faptul că tatăl l-a lăudat cu bucurie la momentul bun, deoarece lauda părinților dă copilului curaj.',
    },
    advanced: {
      situationRo: 'Deși sobru în manifestările zilnice, tatăl lui Lucian izbucnește solemn într-un «Bravo!» entuziast când fiul articulează primul «r».',
      options: [
        'Critic faptul că tatăl l-a mustrat sever pe Lucian la masă pentru pronunție, deoarece rigorismul îi inhibă copilului elanul comunicativ.',
        'Apreciez faptul că tatăl a recunoscut cu entuziasm progresul fiului său, deoarece validarea parentală îi consolidează copilului încrederea în sine.',
        'Nu accept faptul că membrii familiei au manifestat indiferență față de reușita copilului, întrucât părinții trebuie să încurajeze fiecare evoluție.',
      ],
      correctAnswer: 'Apreciez faptul că tatăl a recunoscut cu entuziasm progresul fiului său, deoarece validarea parentală îi consolidează copilului încrederea în sine.',
    },
  },
  'rx-m-16': {
    basic: {
      situationRo: 'Băiatul din textul lui Gabriel Liiceanu își amintește cu drag și respect de prima lui dragoste curată din liceu.',
      options: [
        'Nu accept faptul că băiatul a uitat imediat chipul fetei după vară, deoarece iubirea din școală nu lasă urme.',
        'Critic faptul că elevul îi trimitea colegei bilete urâte în pauză, deoarece el dorea să râdă toți colegii de ea.',
        'Apreciez faptul că tânărul trăiește prima iubire cu mult respect și delicatețe, deoarece sentimentele curate fac omul mai bun.',
      ],
      correctAnswer: 'Apreciez faptul că tânărul trăiește prima iubire cu mult respect și delicatețe, deoarece sentimentele curate fac omul mai bun.',
    },
    advanced: {
      situationRo: 'Adolescentul evocat de Gabriel Liiceanu păstrează cu delicatețe și venerație memoria primei iubiri curate din anii de liceu.',
      options: [
        'Nu accept faptul că liceanul a șters din memorie chipul colegei imediat după vacanță, deoarece primele trăiri nu au durabilitate.',
        'Critic faptul că tânărul îi adresa colegei bilețele ironice în fiecare pauză, urmărind să o expună ridicolului colectiv.',
        'Apreciez faptul că protagonistul trăiește prima afecțiune cu discreție și noblețe, deoarece emoțiile pure șlefuiesc sensibilitatea morală.',
      ],
      correctAnswer: 'Apreciez faptul că protagonistul trăiește prima afecțiune cu discreție și noblețe, deoarece emoțiile pure șlefuiesc sensibilitatea morală.',
    },
  },
  'rx-m-17': {
    basic: {
      situationRo: 'Fosta chiriașă citea numai ca să treacă examenele, iar după facultate nu a mai citit nicio carte.',
      options: [
        'Critic faptul că fosta studentă citea numai pentru examene, deoarece cititul trebuie să rămână o bucurie toată viața.',
        'Nu accept faptul că profesorul a obligat-o pe tânără să citească mult, deoarece după nuntă nu mai ai voie să citești.',
        'Apreciez faptul că fosta studentă a mers mereu la bibliotecă după nuntă, deoarece ea a învățat-o și pe gazdă să citească.',
      ],
      correctAnswer: 'Critic faptul că fosta studentă citea numai pentru examene, deoarece cititul trebuie să rămână o bucurie toată viața.',
    },
    advanced: {
      situationRo: 'Fosta chiriașă a bătrânei studia exclusiv utilitar pentru promovarea examenelor, abandonând definitiv cărțile după absolvire.',
      options: [
        'Critic faptul că fosta studentă a tratat lectura ca pe o corvoadă utilitară, deoarece cultura autentică trebuie cultivată pe viață.',
        'Nu accept faptul că profesorul de istorie a constrâns-o pe studentă să aprofundeze materia, întrucât căsătoria exclude studiul individual.',
        'Apreciez faptul că fosta studentă a continuat să frecventeze constant librăriile după nuntă, transmițându-i gazdei gustul pentru literatură.',
      ],
      correctAnswer: 'Critic faptul că fosta studentă a tratat lectura ca pe o corvoadă utilitară, deoarece cultura autentică trebuie cultivată pe viață.',
    },
  },
  'rx-m-18': {
    basic: {
      situationRo: 'Prietenii lui Lucian — Vasile, Roman și Adam — îl strigau din curte în fiecare dimineață să se joace împreună.',
      options: [
        'Nu accept faptul că vecinii nu îl lăsau pe Lucian să se joace afară, deoarece băieții se certau zilnic în curte.',
        'Critic faptul că băieții veneau numai când aveau nevoie de lecții, deoarece ei îl uitau pe Lucian vara în sat.',
        'Apreciez faptul că băieții aveau o prietenie așa caldă și sinceră, deoarece prietenii buni fac copilăria foarte frumoasă.',
      ],
      correctAnswer: 'Apreciez faptul că băieții aveau o prietenie așa caldă și sinceră, deoarece prietenii buni fac copilăria foarte frumoasă.',
    },
    advanced: {
      situationRo: 'Tovarășii de copilărie ai lui Lucian — Vasile, Roman și Adam — îl chemau zilnic din curte cu nerăbdare, reluând jocurile comune.',
      options: [
        'Nu accept faptul că părinții vecini îi interziceau lui Lucian compania colegilor, întrucât băieții declanșau certuri permanente.',
        'Critic faptul că tovarășii se apropiau de Lucian exclusiv din interes școlar, neglijându-l complet pe parcursul verii.',
        'Apreciez faptul că micii prieteni cultivau un atașament atât de autentic și devotat, deoarece prietenia sinceră îmbogățește universul copilăriei.',
      ],
      correctAnswer: 'Apreciez faptul că micii prieteni cultivau un atașament atât de autentic și devotat, deoarece prietenia sinceră îmbogățește universul copilăriei.',
    },
  },
  'rx-m-19': {
    basic: {
      situationRo: 'Profesorul de istorie predă aceleași lecții vechi de zeci de ani, chiar dacă știința a găsit lucruri noi.',
      options: [
        'Critic faptul că elevii caută informații noi în cărțile moderne, deoarece vechile manuale din școală sunt mereu singura bază.',
        'Apreciez faptul că profesorul cumpără mereu cărți noi de istorie, deoarece studiile moderne i-au schimbat toate lecțiile.',
        'Nu accept faptul că profesorul repetă lucruri vechi și greșite, deoarece un dascăl trebuie să știe mereu ce este nou.',
      ],
      correctAnswer: 'Nu accept faptul că profesorul repetă lucruri vechi și greșite, deoarece un dascăl trebuie să știe mereu ce este nou.',
    },
    advanced: {
      situationRo: 'Dascălul de istorie din schița călinesciană perpetuează decenii la rând aceleași date depășite, ignorând rectificările științifice.',
      options: [
        'Critic faptul că studenții confruntă sursele istorice în bibliotecă, deoarece manualele tipărite cu decenii în urmă oferă adevărul absolut.',
        'Apreciez faptul că profesorul de istorie consultă neîncetat studii recente, deoarece cercetările actuale îi reînnoiesc permanent cursurile.',
        'Nu accept faptul că un educator transmite erori depășite fără documentare, deoarece responsabilitatea profesională impune actualizarea continuă a științei.',
      ],
      correctAnswer: 'Nu accept faptul că un educator transmite erori depășite fără documentare, deoarece responsabilitatea profesională impune actualizarea continuă a științei.',
    },
  },
  'rx-m-20': {
    basic: {
      situationRo: 'Micuța Lelia ajuta zilnic pe toată lumea acasă, aducând cu zâmbet un pahar sau un prosop.',
      options: [
        'Nu accept faptul că fetița nu voia niciodată să ajute pe frații ei, deoarece prefera să stea singură în grădină.',
        'Apreciez faptul că micuța Lelia avea o inimă așa de bună și harnică, deoarece faptele mici aduc bucurie în familie.',
        'Critic faptul că părinții o puneau zilnic pe Lelia la munci grele, deoarece frații mai mari nu făceau nimic acasă.',
      ],
      correctAnswer: 'Apreciez faptul că micuța Lelia avea o inimă așa de bună și harnică, deoarece faptele mici aduc bucurie în familie.',
    },
    advanced: {
      situationRo: 'Copila Lelia manifesta o generozitate firească, sărind bucuroasă în ajutorul tuturor celor din casă cu gesturi delicate.',
      options: [
        'Nu accept faptul că fetița refuza constant sprijinul față de frații ei, preferând izolarea egoistă în grădina casei.',
        'Apreciez faptul că micuța Lelia dovedea un altruism atât de luminos și spontan, deoarece bunătatea cotidiană întărește armonia familială.',
        'Critic faptul că părinții îi impuneau Leliei sarcini istovitoare, în vreme ce frații mai mari manifestau pasivitate.',
      ],
      correctAnswer: 'Apreciez faptul că micuța Lelia dovedea un altruism atât de luminos și spontan, deoarece bunătatea cotidiană întărește armonia familială.',
    },
  },

  // === Task 5.2: puzzle (rx-puz-01..20) ===
  'rx-puz-01': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Mama', 'merge', 'cu', 'Lucian', 'la', 'doctor,', 'deoarece', 'are', 'grijă', 'de', 'el.'],
      correctAnswer: 'Apreciez faptul că Mama merge cu Lucian la doctor, deoarece are grijă de el.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Mama', 'consultă', 'medicul', 'din', 'oraș,', 'deoarece', 'responsabilitatea', 'maternă', 'previne', 'riscurile.'],
      correctAnswer: 'Apreciez faptul că Mama consultă medicul din oraș, deoarece responsabilitatea maternă previne riscurile.',
    },
  },
  'rx-puz-02': {
    basic: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'Lionel', 'îl', 'minte', 'pe', 'Lucian,', 'deoarece', 'gluma', 'tristă', 'îl', 'sperie.'],
      correctAnswer: 'Nu accept faptul că Lionel îl minte pe Lucian, deoarece gluma tristă îl sperie.',
    },
    advanced: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'Lionel', 'recurge', 'la', 'o', 'farsă', 'crudă,', 'deoarece', 'minciuna', 'provoacă', 'tulburare', 'profundă.'],
      correctAnswer: 'Nu accept faptul că Lionel recurge la o farsă crudă, deoarece minciuna provoacă tulburare profundă.',
    },
  },
  'rx-puz-03': {
    basic: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'servitorul', 'a', 'fost', 'neatent,', 'deoarece', 'apa', 'fierbinte', 'a', 'făcut', 'rău.'],
      correctAnswer: 'Critic faptul că servitorul a fost neatent, deoarece apa fierbinte a făcut rău.',
    },
    advanced: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'servitorul', 'a', 'dovedit', 'neglijență', 'gravă,', 'deoarece', 'imprudența', 'sa', 'a', 'generat', 'o', 'tragedie.'],
      correctAnswer: 'Critic faptul că servitorul a dovedit neglijență gravă, deoarece imprudența sa a generat o tragedie.',
    },
  },
  'rx-puz-04': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'profesorul', 'citește', 'zilnic', 'cu', 'drag,', 'deoarece', 'cărțile', 'ne', 'ajută', 'mintea.'],
      correctAnswer: 'Apreciez faptul că profesorul citește zilnic cu drag, deoarece cărțile ne ajută mintea.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'profesorul', 'cultivă', 'lectura', 'asiduă,', 'deoarece', 'aceasta', 'ne', 'lărgește', 'continuu', 'orizontul', 'intelectual.'],
      correctAnswer: 'Apreciez faptul că profesorul cultivă lectura asiduă, deoarece aceasta ne lărgește continuu orizontul intelectual.',
    },
  },
  'rx-puz-05': {
    basic: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'doctorul', 'nu', 'mai', 'citește,', 'deoarece', 'un', 'medic', 'trebuie', 'să', 'învețe', 'mereu.'],
      correctAnswer: 'Critic faptul că doctorul nu mai citește, deoarece un medic trebuie să învețe mereu.',
    },
    advanced: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'medicul', 'își', 'abandonează', 'studiul,', 'deoarece', 'plafonarea', 'profesională', 'afectează', 'grav', 'competența.'],
      correctAnswer: 'Critic faptul că medicul își abandonează studiul, deoarece plafonarea profesională afectează grav competența.',
    },
  },
  'rx-puz-06': {
    basic: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'Cristian', 'ascunde', 'adevărul', 'de', 'Nina,', 'deoarece', 'oamenii', 'trebuie', 'să', 'fie', 'sinceri.'],
      correctAnswer: 'Nu accept faptul că Cristian ascunde adevărul de Nina, deoarece oamenii trebuie să fie sinceri.',
    },
    advanced: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'Cristian', 'ezită', 'să', 'mărturisească', 'adevărul,', 'deoarece', 'duplicitatea', 'subminează', 'respectul', 'reciproc.'],
      correctAnswer: 'Nu accept faptul că Cristian ezită să mărturisească adevărul, deoarece duplicitatea subminează respectul reciproc.',
    },
  },
  'rx-puz-07': {
    basic: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'Lia', 'o', 'supără', 'pe', 'Nina,', 'deoarece', 'o', 'fată', 'nevinovată', 'nu', 'are', 'vină.'],
      correctAnswer: 'Critic faptul că Lia o supără pe Nina, deoarece o fată nevinovată nu are vină.',
    },
    advanced: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'Lia', 'o', 'umilește', 'cinic', 'pe', 'Nina,', 'deoarece', 'o', 'persoană', 'nevinovată', 'merită', 'compasiune.'],
      correctAnswer: 'Critic faptul că Lia o umilește cinic pe Nina, deoarece o persoană nevinovată merită compasiune.',
    },
  },
  'rx-puz-08': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Mama', 'are', 'multă', 'răbdare,', 'deoarece', 'vorba', 'caldă', 'dă', 'curaj', 'copilului.'],
      correctAnswer: 'Apreciez faptul că Mama are multă răbdare, deoarece vorba caldă dă curaj copilului.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Mama', 'manifestă', 'răbdare', 'exemplară,', 'deoarece', 'tactul', 'matern', 'învinge', 'teama', 'inițială.'],
      correctAnswer: 'Apreciez faptul că Mama manifestă răbdare exemplară, deoarece tactul matern învinge teama inițială.',
    },
  },
  'rx-puz-09': {
    basic: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'sătenii', 'vorbesc', 'rău', 'fără', 'dovezi,', 'deoarece', 'bârfa', 'strică', 'numele', 'unui', 'om.'],
      correctAnswer: 'Nu accept faptul că sătenii vorbesc rău fără dovezi, deoarece bârfa strică numele unui om.',
    },
    advanced: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'comunitatea', 'propagă', 'zvonuri', 'nefondate,', 'deoarece', 'calomnia', 'nedreptățește', 'demnitatea', 'umană.'],
      correctAnswer: 'Nu accept faptul că comunitatea propagă zvonuri nefondate, deoarece calomnia nedreptățește demnitatea umană.',
    },
  },
  'rx-puz-10': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Veronica', 'spune', 'adevărul', 'curat,', 'deoarece', 'sinceritatea', 'e', 'mai', 'bună', 'decât', 'minciuna.'],
      correctAnswer: 'Apreciez faptul că Veronica spune adevărul curat, deoarece sinceritatea e mai bună decât minciuna.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Veronica', 'pledează', 'pentru', 'onestitate,', 'deoarece', 'sinceritatea', 'autentică', 'prevalează', 'asupra', 'ipocriziei.'],
      correctAnswer: 'Apreciez faptul că Veronica pledează pentru onestitate, deoarece sinceritatea autentică prevalează asupra ipocriziei.',
    },
  },
  'rx-puz-11': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Tata', 'l-a', 'lăudat', 'pe', 'Lucian,', 'deoarece', 'lauda', 'dă', 'copilului', 'încredere.'],
      correctAnswer: 'Apreciez faptul că Tata l-a lăudat pe Lucian, deoarece lauda dă copilului încredere.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Tata', 'îi', 'recunoaște', 'progresul,', 'deoarece', 'validarea', 'părintească', 'stimulează', 'încrederea', 'copilului.'],
      correctAnswer: 'Apreciez faptul că Tata îi recunoaște progresul, deoarece validarea părintească stimulează încrederea copilului.',
    },
  },
  'rx-puz-12': {
    basic: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'baba', 'râde', 'de', 'cărți,', 'deoarece', 'cititul', 'este', 'bun', 'la', 'orice', 'vârstă.'],
      correctAnswer: 'Critic faptul că baba râde de cărți, deoarece cititul este bun la orice vârstă.',
    },
    advanced: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'gazda', 'minimalizează', 'valoarea', 'lecturii,', 'deoarece', 'cultura', 'înnobilează', 'mintea', 'la', 'orice', 'vârstă.'],
      correctAnswer: 'Critic faptul că gazda minimalizează valoarea lecturii, deoarece cultura înnobilează mintea la orice vârstă.',
    },
  },
  'rx-puz-13': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'prietenii', 'veneau', 'în', 'fiecare', 'zi,', 'deoarece', 'prietenul', 'bun', 'se', 'vede', 'prin', 'fapte.'],
      correctAnswer: 'Apreciez faptul că prietenii veneau în fiecare zi, deoarece prietenul bun se vede prin fapte.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'tovarășii', 'îi', 'rămân', 'statornici', 'zilnic,', 'deoarece', 'devotamentul', 'autentic', 'se', 'confirmă', 'prin', 'fapte.'],
      correctAnswer: 'Apreciez faptul că tovarășii îi rămân statornici zilnic, deoarece devotamentul autentic se confirmă prin fapte.',
    },
  },
  'rx-puz-14': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'băiatul', 'păstrează', 'amintirile', 'frumoase,', 'deoarece', 'prima', 'iubire', 'ne', 'face', 'mai', 'buni.'],
      correctAnswer: 'Apreciez faptul că băiatul păstrează amintirile frumoase, deoarece prima iubire ne face mai buni.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'naratorul', 'onorează', 'amintirile', 'adolescenței,', 'deoarece', 'trăirea', 'autentică', 'înnobilează', 'sensibilitatea', 'umană.'],
      correctAnswer: 'Apreciez faptul că naratorul onorează amintirile adolescenței, deoarece trăirea autentică înnobilează sensibilitatea umană.',
    },
  },
  'rx-puz-15': {
    basic: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'unii', 'strică', 'cărțile,', 'deoarece', 'ele', 'trebuie', 'păstrate', 'curate', 'pentru', 'toți.'],
      correctAnswer: 'Nu accept faptul că unii strică cărțile, deoarece ele trebuie păstrate curate pentru toți.',
    },
    advanced: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'unii', 'deteriorează', 'patrimoniul', 'bibliotecii,', 'deoarece', 'volumele', 'aparțin', 'întregii', 'comunități.'],
      correctAnswer: 'Nu accept faptul că unii deteriorează patrimoniul bibliotecii, deoarece volumele aparțin întregii comunități.',
    },
  },
  'rx-puz-16': {
    basic: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'profesorul', 'nu', 'caută', 'lucruri', 'noi,', 'deoarece', 'știința', 'cere', 'învățare', 'mereu.'],
      correctAnswer: 'Critic faptul că profesorul nu caută lucruri noi, deoarece știința cere învățare mereu.',
    },
    advanced: {
      puzzleTokens: ['Critic', 'faptul', 'că', 'dascălul', 'ignoră', 'cercetările', 'actuale,', 'deoarece', 'exigența', 'academică', 'pretinde', 'actualizare', 'constantă.'],
      correctAnswer: 'Critic faptul că dascălul ignoră cercetările actuale, deoarece exigența academică pretinde actualizare constantă.',
    },
  },
  'rx-puz-17': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Tata', 'i-a', 'învățat', 'pe', 'țărani,', 'deoarece', 'ajutorul', 'lui', 'face', 'bine', 'satului.'],
      correctAnswer: 'Apreciez faptul că Tata i-a învățat pe țărani, deoarece ajutorul lui face bine satului.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'Tata', 'i-a', 'inițiat', 'generos', 'pe', 'săteni,', 'deoarece', 'solidaritatea', 'generează', 'progres', 'comunitar.'],
      correctAnswer: 'Apreciez faptul că Tata i-a inițiat generos pe săteni, deoarece solidaritatea generează progres comunitar.',
    },
  },
  'rx-puz-18': {
    basic: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'un', 'elev', 'vorbește', 'urât,', 'deoarece', 'între', 'colegi', 'trebuie', 'să', 'fie', 'respect.'],
      correctAnswer: 'Nu accept faptul că un elev vorbește urât, deoarece între colegi trebuie să fie respect.',
    },
    advanced: {
      puzzleTokens: ['Nu', 'accept', 'faptul', 'că', 'un', 'interlocutor', 'adoptă', 'ton', 'arogant,', 'deoarece', 'dezbaterea', 'elevată', 'reclamă', 'respect', 'reciproc.'],
      correctAnswer: 'Nu accept faptul că un interlocutor adoptă ton arogant, deoarece dezbaterea elevată reclamă respect reciproc.',
    },
  },
  'rx-puz-19': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'unchiul', 'îl', 'învață', 'să', 'fie', 'cinstit,', 'deoarece', 'cine', 'își', 'repară', 'greșelile', 'crește.'],
      correctAnswer: 'Apreciez faptul că unchiul îl învață să fie cinstit, deoarece cine își repară greșelile crește.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'mentorul', 'cultivă', 'onestitatea', 'interioară,', 'deoarece', 'rectificarea', 'asumată', 'a', 'erorilor', 'consolidează', 'caracterul.'],
      correctAnswer: 'Apreciez faptul că mentorul cultivă onestitatea interioară, deoarece rectificarea asumată a erorilor consolidează caracterul.',
    },
  },
  'rx-puz-20': {
    basic: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'tânărul', 'vorbește', 'calm', 'cu', 'bătrâna,', 'deoarece', 'este', 'frumos', 'să', 'respecți', 'bătrânii.'],
      correctAnswer: 'Apreciez faptul că tânărul vorbește calm cu bătrâna, deoarece este frumos să respecți bătrânii.',
    },
    advanced: {
      puzzleTokens: ['Apreciez', 'faptul', 'că', 'tânărul', 'păstrează', 'urbanitatea', 'cu', 'gazda,', 'deoarece', 'deferența', 'față', 'de', 'vârstnici', 'denotă', 'noblețe.'],
      correctAnswer: 'Apreciez faptul că tânărul păstrează urbanitatea cu gazda, deoarece deferența față de vârstnici denotă noblețe.',
    },
  },
};
