import type { DialogTierOverride } from './t8_tiers_p1';
import type { VocabLevel } from '../../types/vocab';

export const DIALOG_TIERS_P2: Record<string, Partial<Record<VocabLevel, DialogTierOverride>>> = {
  'dl-b8-01': {
    basic: {
      orderedReplies: [
        '— Bună ziua, doamnă bibliotecară! Aveți un minut liber pentru o idee de la școală?',
        '— Bună ziua, dragă elev! Sigur, vă ascult cu drag. Despre ce idee este vorba?',
        '— Vrem să facem un concurs de eseuri cu tema «Cititul: nevoie sau plăcere». Ce credeți?',
        '— Sigur, este o idee foarte bună! Ea îi va ajuta pe elevi să iubească lectura.',
        '— Vreau să vă cer câteva sfaturi despre reguli și despre premii.',
        '— Vă propun să invitați elevi din toate clasele și să faceți o masă cu cărțile lui Blaga.',
        '— Scuze, nu am auzit ultimul cuvânt. Puteți să repetați ce masă să pregătim?',
        '— Cu drag! Expoziția cu cărțile studiate. Mult succes! — Vă mulțumim mult!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună ziua, distinsă doamnă bibliotecară! Ne acordați un răgaz pentru a vă prezenta o inițiativă a Cercului literar?',
        '— Bună ziua, dragă licean! Vă ascult cu un interes deosebit. În ce constă acest proiect cultural?',
        '— Intenționăm să lansăm un concurs de eseuri intitulat «Lectura între necesitate și plăcere». Cum apreciați demersul?',
        '— Fără îndoială, este o inițiativă admirabilă, menită să trezească liceenilor bucuria autentică a lecturii.',
        '— Îmi permit să vă solicit câteva recomandări avizate privind regulamentul și premierea câștigătorilor.',
        '— Vă recomand să antrenați elevi din întregul liceu și să vernisați o expoziție cu operele lui Blaga și Călinescu.',
        '— Vă rog să mă scuzați, nu am reținut ultimul detaliu. Ați putea relua ce expoziție să organizăm?',
        '— Cu nespusă plăcere! Expoziția operelor studiate. Mult succes! — Vă exprimăm întreaga noastră recunoștință!',
      ],
    },
  },
  'dl-b8-02': {
    basic: {
      orderedReplies: [
        '— Bună ziua, Isidor! Tocmai m-am întors din oraș cu micul Lucian.',
        '— Bine ați venit acasă, Ana! Spune-mi repede ce a zis doctorul nostru.',
        '— Am o veste bună: doctorul l-a văzut atent și a spus că băiatul este sănătos și întreg.',
        '— Slavă Domnului! Dar de ce crezi că încă nu spune nici barem un cuvânt la aproape patru ani?',
        '— Am văzut că înțelege tot din priviri, dar este sfios când trebuie să vorbească.',
        '— Și ce putem face de azi înainte ca să-l ajutăm să prindă curaj?',
        '— Mă gândeam să-l iau cu binișorul și să vorbesc cu el ca cu un băiat mare, fără să-l sperii.',
        '— Este cea mai bună idee, Ana! Îți mulțumesc mult pentru grija și răbdarea ta.',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună ziua, Isidor! Tocmai am revenit de la oraș împreună cu micuțul Lucian.',
        '— Bine ați sosit acasă, Ana! Mărturisește-mi fără întârziere care a fost concluzia medicului.',
        '— Aduc o veste liniștitoare: doctorul l-a cercetat temeinic și m-a încredințat că băiatul este absolut întreg.',
        '— Slavă Domnului! Totuși, de ce bănuiești că încă nu rostește nici barem un cuvânt la aproape patru ani?',
        '— Am remarcat că percepe totul prin lumină vie în priviri, însă pare sfios în fața rostirii.',
        '— Și ce atitudine chibzuită ar trebui să adoptăm de acum ca să-i stimulăm curajul?',
        '— Am hotărât să-l iau cu binișorul și să-i vorbesc calm, ca unui copil mare, apelând la mândria lui.',
        '— Este cea mai înțeleaptă și blândă soluție, Ana! Îți mulțumesc din suflet pentru devotament și răbdare.',
      ],
    },
  },
  'dl-b8-03': {
    basic: {
      orderedReplies: [
        '— Salut, Andrei! Te aștept în parc deja de douăzeci și cinci de minute.',
        '— Salut, Mihai! Scuze că am întârziat din nou, am pierdut autobuzul.',
        '— Îmi place prietenia noastră, dar sunt sincer: mă supără când întârzii mereu.',
        '— Nu am crezut că te superi așa tare pentru câteva minute.',
        '— După părerea mea, să vii la timp arată că respecți timpul prietenului.',
        '— Ai dreptate și îmi pare rău că nu mi-am calculat timpul mai bine azi.',
        '— Ce-ar fi să pleci de acasă cu zece minute mai devreme data viitoare?',
        '— Este o idee foarte bună! Mulțumesc că mă înțelegi, nu mai întârzii!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut, Andrei! Te aștept aici în parc de exact douăzeci și cinci de minute.',
        '— Salut, Mihai! Îmi prezint scuzele pentru această nouă întârziere; am ratat autobuzul.',
        '— Prețuiesc profund prietenia noastră, însă îți mărturisesc sincer că întârzierile repetate mă contrariază.',
        '— Nu mi-am imaginat că o abatere de câteva minute îți poate provoca atâta nemulțumire.',
        '— În viziunea mea, punctualitatea reflectă respectul autentic față de timpul și demnitatea celuilalt.',
        '— Subscriu la observația ta și regret sincer că nu mi-am organizat mai responsabil programul astăzi.',
        '— Ce-ai zice să pornești de acasă cu zece minute mai devreme la următoarea noastră întâlnire?',
        '— Este o sugestie cu adevărat constructivă! Îți mulțumesc pentru tact și îți promit punctualitate deplină.',
      ],
    },
  },
  'dl-b8-04': {
    basic: {
      orderedReplies: [
        '— Bună ziua, bunicule! Aveți timp să vorbim puțin despre o temă de la școală?',
        '— Bună ziua, dragul meu! Cu drag! Despre ce este tema ta?',
        '— Vorbim despre generații și vreau să știu ce hobby-uri aveați când erați tânăr.',
        '— Atunci nu aveam telefoane, așa că ne întâlneam seara și citeam cărți sau ascultam muzică.',
        '— Ce frumos! Și ce fel de cărți citeau cel mai mult tinerii de atunci?',
        '— Citeam cu drag poezii de Eminescu și romane frumoase luate de la bibliotecă.',
        '— Îți propun să păstrezi și tu obiceiul de a citi cărți pe hârtie, nu doar pe ecran.',
        '— Vă mulțumesc mult pentru povești și pentru sfatul foarte bun, bunicule!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună ziua, bunicule! Îmi îngăduiți câteva clipe pentru a purta un dialog destinat proiectului meu școlar?',
        '— Bună ziua, dragul meu! Cu nespusă plăcere! Care este tematica cercetării tale?',
        '— Analizăm dialogul între generații și manifest un viu interes față de preocupările tinereții dumneavoastră.',
        '— În absența tehnologiei digitale, serile noastre erau dedicate lecturii în tihnă și audițiilor muzicale.',
        '— Fascinant! Ce genuri literare și ce autori prefera cu precădere generația dumneavoastră?',
        '— Parcurgeam cu pasiune versurile eminesciene și romane de aventură împrumutate cu grijă de la bibliotecă.',
        '— Îți recomand din inimă să cultivi în continuare lectura cărții tipărite, alături de resursele moderne.',
        '— Vă exprim întreaga mea recunoștință pentru mărturiile prețioase și îndrumarea înțeleaptă, bunicule!',
      ],
    },
  },
  'dl-b8-05': {
    basic: {
      orderedReplies: [
        '— Bună seara! Mă bucur mult că ai ajuns în sfârșit la întâlnirea noastră.',
        '— Bună seara! Mă scuz din inimă că m-am reținut așa de mult pe drum.',
        '— Sincer, am avut mari griji și am crezut că ai uitat de întâlnire.',
        '— Regret mult că ai așteptat în frig, toate mașinile au stat blocate pe stradă.',
        '— Acum te înțeleg, dar data viitoare trimite-mi un mesaj scurt, te rog.',
        '— Ai mare dreptate. Mă ierți pentru această mare întârziere?',
        '— Te cred și te iert, pentru că știu că ești sincer și țin mult la tine.',
        '— Îți mulțumesc mult că mă înțelegi! Acum hai să ne bucurăm de această seară!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună seara! Resimt o adevărată ușurare văzând că ai sosit în sfârșit la întâlnire.',
        '— Bună seara! Mă scuz cu sinceritate că m-am reținut atât de mult din cauza circulației.',
        '— Mărturisesc că am fost cuprinsă de neliniște și am crezut o clipă că ai uitat promisiunea.',
        '— Regret profund că te-am supus acestei așteptări în frig; traficul a fost complet paralizat.',
        '— Îți accept explicația acum, însă pe viitor te rog să mă înștiințezi printr-un mesaj.',
        '— Subscriu pe deplin la reproșul tău. Mă ierți pentru această întârziere regretabilă?',
        '— Te cred și te iert din toată inima, căci prețuiesc sinceritatea ta autentică mai presus de orice.',
        '— Îți mulțumesc profund pentru îngăduință! Să prețuim acum clipele senine ale acestei seri.',
      ],
    },
  },
  'dl-b8-06': {
    basic: {
      orderedReplies: [
        '— Alo, Elena! Mă auzi? Te sun să stabilim când învățăm pentru examen.',
        '— Alo! Se aude cam rău. Poți să repeți, te rog, la ce oră ne vedem?',
        '— Am zis să ne vedem mâine la ora patru, în sala de lectură a bibliotecii.',
        '— Scuze, este mult zgomot pe stradă și nu am auzit locul. Unde ai zis?',
        '— În sala de lectură a bibliotecii mari, sus la etajul doi.',
        '— Acum am înțeles clar! Ce cărți sau caiete trebuie să aduc cu mine?',
        '— Îți sugerez să iei manualul de clasa a X-a și lista de sinonime până la pagina 68.',
        '— Îți mulțumesc mult de ajutor! Ne vedem mâine la ora patru exact!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Alo, Elena! Mă recepționezi clar? Te contactez ca să stabilim programul recapitulării pentru sesiune.',
        '— Alo! Conexiunea prezintă întreruperi. Ai putea repeta, te rog, la ce oră fixăm întâlnirea?',
        '— Am propus să ne reunim mâine la ora șaisprezece, în sala de lectură a bibliotecii.',
        '— Scuză-mă, bruiajul fondului sonor m-a împiedicat să rețin locația. Unde ai precizat?',
        '— În sala de lectură a bibliotecii centrale, situată la etajul al doilea.',
        '— Acum am recepționat mesajul impecabil! Ce materiale de studiu ar fi indicat să aduc?',
        '— Îți recomand să aduci manualul de clasa a X-a și repertoriul de sinonime până la pagina 68.',
        '— Îți sunt profund recunoscătoare pentru sprijin! Ne revedem mâine la ora stabilită, punctual.',
      ],
    },
  },
  'dl-b8-07': {
    basic: {
      orderedReplies: [
        '— Bună ziua, doamnă bibliotecară! Sunt elev în clasa a X-a și vreau să mă înscriu la bibliotecă.',
        '— Bună ziua! Cu mare drag! Ce vrei să știi despre regulile de aici?',
        '— Vreau să știu câte zile pot ține acasă o carte și ce reguli trebuie să respect.',
        '— Poți ține cărțile două săptămâni și în sală trebuie să păstrezi liniștea.',
        '— Am înțeles. Îmi spuneți unde găsesc poezia «Biblioteca» de Nicolae Dabija?',
        '— Sigur! O găsești în cartea de literatură română și în manualul vostru de școală.',
        '— Vă mulțumesc că mă ajutați. Voi păstra cărțile curate, fără semne pe foi.',
        '— Bravo, așa trebuie! Îți doresc multă plăcere la citit!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună ziua, doamnă bibliotecară! Sunt licean în clasa a X-a și doresc să obțin permisul de cititor.',
        '— Bună ziua! Cu deplină amabilitate. Ce aspecte ale regulamentului nostru doriți să clarificați?',
        '— Mă interesează termenul maxim de împrumut la domiciliu și normele de conduită din sală.',
        '— Volumele se împrumută pe două săptămâni, iar în sala de lectură se impune o liniște desăvârșită.',
        '— Am reținut. De asemenea, ne puteți indica raftul unde figurează poezia «Biblioteca» de Nicolae Dabija?',
        '— Cu certitudine! O regăsiți atât în antologia liricii basarabene, cât și în manualul vostru.',
        '— Apreciez nespus sprijinul acordat; mă angajez să păstrez cărțile intacte, fără nicio însemnare.',
        '— Vă felicit pentru conștiinciozitate și vă urez o lectură cât mai fertilă și plăcută!',
      ],
    },
  },
  'dl-b8-08': {
    basic: {
      orderedReplies: [
        '— Salut, Maria! Ai citit povestea «Tot mai înveți, maică?» de George Călinescu?',
        '— Salut, Victor! Da, acum am terminat textul și mi s-a părut foarte interesant și haios.',
        '— Ce crezi despre baba care zicea că adulții nu mai trebuie să citească?',
        '— Nu sunt de acord cu ea, pentru că cititul nu e doar pentru școală, ci pentru toată viața.',
        '— Sunt de acord cu tine! Exemplul doctorului care nu mai citește arată cât de rău este să te oprești.',
        '— Dar de ce nu s-a supărat scriitorul pe bătrână și a înțeles-o la final?',
        '— Cred că a văzut că mulți oameni cred greșit că citești numai până iei o diplomă.',
        '— Ai spus foarte bine ideea principală! Mulțumesc pentru această discuție frumoasă.',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut, Maria! Ai parcurs integral nuvela «Tot mai înveți, maică?» de George Călinescu?',
        '— Salut, Victor! Da, chiar adineauri am încheiat lectura și am rămas fascinat de umorul ei fin și profund.',
        '— Cum apreciezi mentalitatea gazdei care susținea că maturii nu mai au nevoie de lectură?',
        '— Dezaprob categoric această prejudecată, întrucât lectura nu este o corvoadă școlară, ci o necesitate vitală.',
        '— Subscriu fără rezerve! Iar exemplul medicului plafonat ilustrează perfect riscul stagnării intelectuale.',
        '— Totuși, prin ce explici îngăduința autorului care, în pofida iritării inițiale, o iartă în final?',
        '— Cred că a intuit lucid că mulți intelectuali cu diplome împărtășesc inconștient aceeași concepție limitată.',
        '— Ai sintetizat cu remarcabilă finețe mesajul operei! Îți mulțumesc pentru acest dialog substanțial.',
      ],
    },
  },
  'dl-b8-09': {
    basic: {
      orderedReplies: [
        '— Mamă, pot să vorbesc puțin cu tine despre prietenii mei din sat?',
        '— Sigur, puiul mamei! Te ascult atent, ce vrei să mă întrebi?',
        '— După gluma lui Lionel cu Rafira, vreau să știu: cum recunosc un prieten adevărat?',
        '— Un prieten adevărat nu te minte niciodată și te ajută când ai o problemă.',
        '— Ce sfat îmi dai ca să rămân prieten bun cu Vasile, Roman și Adam?',
        '— Îți spun să fii mereu sincer, să împarți jocurile și să nu te superi ușor.',
        '— Ai dreptate, mâine dimineață ies cu ei la poartă să ne jucăm împreună în nisip.',
        '— Îți mulțumesc mult, Mamă, pentru sfatul tău bun și pentru că mă ajuți mereu!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Mamă, îmi îngăduiți câteva clipe pentru a discuta despre tovarășii mei de joacă din sat?',
        '— Cu drag, dragul mamei! Te ascult cu întreaga atenție; ce gânduri te frământă?',
        '— În urma farsei lui Lionel cu Rafira, aș dori să aflu cum distingem o prietenie autentică?',
        '— Prietenia adevărată se verifică prin onestitate deplină și sprijin necondiționat în clipele de cumpănă.',
        '— Ce recomandare înțeleaptă îmi oferi pentru a cultiva armonia cu Vasile, Roman și Adam?',
        '— Te îndemn să rămâi sincer, să împarți cu generozitate bucuria jocului și să nu păstrezi ranchiună.',
        '— Aveți perfectă dreptate; mâine în zori voi relua alături de ei construcția cetăților din nisip.',
        '— Vă mulțumesc din suflet, Mamă, pentru sfaturile luminoase și sprijinul dumneavoastră neprețuit!',
      ],
    },
  },
  'dl-b8-10': {
    basic: {
      orderedReplies: [
        '— Bună, Cristina! Ți-a plăcut fragmentul din cartea «Lia» de Nicolae Rusu?',
        '— Bună, Radu! Da, m-a impresionat scena tensionată dintre Lia, Cristian și Nina.',
        '— Crezi că Lia a făcut bine când i-a ghicit în palmă Ninei în parc?',
        '— Nu sunt de acord cu ea, pentru că a rănit o fată bună și nevinovată.',
        '— Dar nu crezi că și Cristian are o vină mare în această poveste?',
        '— Sigur că da! El nu era hotărât și nu a avut curajul să fie sincer cu Nina.',
        '— Deci din acest text învățăm că în viață trebuie să fim sinceri și hotărâți.',
        '— Exact! Îți mulțumesc pentru discuție, acum înțeleg mai bine personajele!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună, Cristina! Ce ecou sufletesc ți-a trezit fragmentul din romanul «Lia» de Nicolae Rusu?',
        '— Bună, Radu! Am fost profund marcată de tensiunea psihologică a întâlnirii dintre Lia, Cristian și Nina.',
        '— Apreciezi drept justificată inițiativa Liei de a-i ghici ironic în palmă Ninei în parc?',
        '— Dezaprob ferm gestul ei cinic, deoarece a tulburat inutil sensibilitatea unei tinere complet nevinovate.',
        '— Totuși, nu consideri că și Cristian poartă o răspundere morală majoră în acest conflict?',
        '— Fără îndoială! Șovăiala lui și lipsa de curaj în a-i mărturisi adevărul logodnicei au agravat situația.',
        '— Așadar, din această dramă deducem că iubirea autentică pretinde asumare lucidă și onestitate la timp.',
        '— Împărtășesc concluzia! Îți mulțumesc pentru analiza nuanțată a resorturilor interioare ale personajelor.',
      ],
    },
  },
  'dl-b8-11': {
    basic: {
      orderedReplies: [
        '— Bună ziua, domnule profesor! Vrem să știm părerea dumneavoastră despre tema «Generația Alpha».',
        '— Bună ziua! Cu mare drag! Ce lucru din acest text ți-a plăcut mai mult?',
        '— Am citit că tinerii de azi stau 6-7 ore pe zi la calculator și pe telefon.',
        '— Da, este adevărat, dar ei sunt și foarte creativi și învață repede tehnologia.',
        '— Nu credeți că telefonul prea mult le strică discuțiile față în față cu prietenii?',
        '— Ai dreptate: este nevoie de echilibru între ecran și discuțiile reale cu oamenii.',
        '— Ce ne sfătuiți să facem ca să vorbim mai bine și mai liber?',
        '— Vă sfătuiesc să vorbiți mult în clasă și să citiți zilnic. — Vă mulțumim mult!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună ziua, domnule profesor! Aș dori să vă solicit aprecierea avizată privind studiul «Generația Alpha».',
        '— Bună ziua! Cu deosebită plăcere! Ce trăsătură definitorie a acestei generații ți-a reținut atenția?',
        '— Cercetarea Elenei Bonchiș relevă faptul că tinerii contemporani petrec zilnic șase-șapte ore în fața ecranelor.',
        '— Într-adevăr, însă pe de altă parte aceștia manifestă creativitate sporită și asimilează intuitiv tehnologia.',
        '— Nu considerați că imersiunea excesivă în mediul virtual poate diminua comunicarea autentică directă?',
        '— Subscriu la această îngrijorare: echilibrul lucid între lumea digitală și dialogul nemijlocit devine esențial.',
        '— Ce strategii ne recomandați pentru a ne perfecționa abilitățile retorice și de relaționare?',
        '— Vă îndemn să luați parte activ la dezbateri și să citiți constant. — Vă suntem recunoscători pentru îndrumare!',
      ],
    },
  },
  'dl-b8-12': {
    basic: {
      orderedReplies: [
        '— Salut, Ana! Peste două săptămâni bunicii au 50 de ani de căsătorie și vreau să le facem un cadou.',
        '— Salut, Dan! Ce idee frumoasă! La ce anume te-ai gândit tu?',
        '— Mă gândeam să strângem poze vechi și să le citim un mesaj cu amintiri de neuitat.',
        '— Îmi place mult ideea ta! Ce-ar fi să punem și poze din verile la țară?',
        '— Sigur! Îmi amintesc cu drag cât de veseli eram când culegeam fructe în grădină.',
        '— Și eu m-am bucurat de fiecare zi acolo și le mulțumesc mult pentru grija lor.',
        '— Atunci eu scriu textul frumos de felicitare, iar tu pregătești albumul cu poze.',
        '— Bine, am înțeles! Mulțumesc mult de idee, bunicii vor fi foarte fericiți!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut, Ana! Peste două săptămâni bunicii celebrează Nunta de aur și aș dori să le pregătim o surpriză memorabilă.',
        '— Salut, Dan! Ce inițiativă nobilă! Ce fel de omagiu ai imaginat pentru acest moment solemn?',
        '— Propun să reunim fotografii de arhivă și să rostim o alocuțiune evocând amintirile noastre de neuitat.',
        '— Subscriu cu entuziasm la propunerea ta! Ce-ar fi să integrăm și evocarea verilor luminoase de la țară?',
        '— Fără îndoială! Evoc cu nostalgie bucuria autentică din grădina bunicilor, printre pomii plini de roade.',
        '— Și eu am trăit cu intensitate fiecare vacanță acolo și le păstrez o recunoștință profundă pentru devotament.',
        '— În acest caz, voi redacta mesajul omagial, iar tu poți alcătui cu grijă albumul comemorativ.',
        '— Excelent consens! Îți mulțumesc pentru inspirație; bunicii vor fi nespus de emoționați.',
      ],
    },
  },
  'dl-b8-13': {
    basic: {
      orderedReplies: [
        '— Bună ziua! Mă ajutați să cumpăr o carte cadou pentru cel mai bun prieten?',
        '— Bună ziua! Cu drag! Ce fel de cărți îi place să citească prietenului tău?',
        '— Îi plac mult poveștile din copilărie și cărțile frumoase despre prietenie.',
        '— Atunci vă recomand «Hronicul și cântecul vârstelor» de Lucian Blaga.',
        '— Sună bine! Îmi puteți spune pe scurt despre ce este această carte?',
        '— Autorul povestește despre satul lui, părinții buni și jocurile cu prietenii.',
        '— Este o alegere minunată! O cumpăr pe aceasta, vă rog s-o puneți frumos în pungă.',
        '— Poftiți cartea! — Vă mulțumesc foarte mult pentru ajutor și amabilitate!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună ziua! Ați avea amabilitatea să mă îndrumați în alegerea unui volum drept cadou pentru prietenul meu?',
        '— Bună ziua! Cu nespusă plăcere! Ce orientare literară și ce tematici predilecte are destinatarul?',
        '— Manifestă o afinitate deosebită pentru scrierile memorialistice și reflecțiile despre prietenia autentică.',
        '— În această situație, vă recomand cu căldură «Hronicul și cântecul vârstelor» de Lucian Blaga.',
        '— Interesantă sugestie! Mi-ați putea rezuma esența mesajului și atmosfera acestei opere?',
        '— Autorul evocă cu lirism satul natal Lancrăm, universul familiei și prieteniile formative ale copilăriei.',
        '— Mi se pare o opțiune desăvârșită! O achiziționez pe aceasta și vă rog să o ambalați festiv.',
        '— Poftiți volumul! — Vă exprim recunoștința mea pentru recomandarea avizată și amabilitatea dumneavoastră!',
      ],
    },
  },
  'dl-b8-14': {
    basic: {
      orderedReplies: [
        '— Salut! Văd că ești nou în clasa a X-a. Numele meu este Vlad, mă bucur să ne cunoaștem!',
        '— Salut, Vlad! Și eu mă bucur mult. Mă numesc Irina și am venit acum la acest liceu.',
        '— Cum ți se pare școala noastră nouă în primele zile?',
        '— Cred că profesorii sunt buni și atenți, iar colegii din clasă sunt foarte prietenoși.',
        '— Ce obiecte îți plac cel mai mult și ce faci în timpul liber?',
        '— Îmi place să fiu creativă: iubesc cărțile, muzica și să fac poze frumoase.',
        '— Super! Dacă ai nevoie de caiete sau ajutor la română, spune-mi oricând.',
        '— Îți mulțumesc din suflet pentru ajutor și pentru primirea atât de caldă!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut! Observ că tocmai te-ai alăturat clasei noastre a X-a. Permite-mi să mă prezint: sunt Vlad.',
        '— Salut, Vlad! Încântată de cunoștință! Mă numesc Irina și m-am transferat recent în acest liceu.',
        '— Ce impresie inițială ți-au lăsat atmosfera academică și colectivul școlii noastre?',
        '— Aș remarca faptul că profesorii manifestă mult tact pedagogic, iar clasa oferă un climat primitor.',
        '— Care sunt disciplinele tale predilecte și ce pasiuni îți cultivă creativitatea?',
        '— Mă definesc drept o fire creativă, pasionată de literatură, arta muzicală și fotografie.',
        '— Remarcabil! Oricând vei solicita notițe sau sprijin la limba română, te poți baza pe mine.',
        '— Îți exprim profunda mea recunoștință pentru ospitalitatea caldă și disponibilitatea oferită!',
      ],
    },
  },
  'dl-b8-15': {
    basic: {
      orderedReplies: [
        '— Salut, Radu! Ce idee din povestea creionului ți-a plăcut cel mai mult?',
        '— Salut, Lia! Mi-a plăcut mult gândul că fiecare om trebuie să lase o urmă bună în viață.',
        '— Și mie mi-a plăcut! Dar ce crezi că înseamnă când ascuțim creionul?',
        '— Am înțeles din text că succesul cere muncă și curaj în clipe grele.',
        '— Ai dreptate! Iar faptul că putem șterge greșelile ne arată să le recunoaștem.',
        '— Da, fiecare om poate greși, dar important este să nu mai facă aceeași greșeală.',
        '— Este bine să folosim aceste sfaturi și când învățăm acum pentru sesiune.',
        '— Sigur că da! Mulțumesc pentru discuție, acum am mai mult curaj pentru examen.',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut, Radu! Ce învățătură din parabola creionului de Aurelian Silvestru consideri a fi esențială?',
        '— Salut, Lia! M-a impresionat profund îndemnul moral că fiecare ființă trebuie să lase o urmă nobilă.',
        '— Împărtășesc același sentiment! Însă cum interpretezi metafora ascuțirii dureroase a creionului?',
        '— Din lectura textului am dedus că evoluția autentică pretinde efort susținut și depășirea încercărilor.',
        '— Remarcabilă observație! Iar capacitatea de a șterge erorile sugerează asumarea responsabilă a greșelilor.',
        '— Într-adevăr, eroarea este omenească, însă maturitatea constă în rectificarea ei conștientă.',
        '— Ar fi extrem de benefic să aplicăm aceste principii etice chiar în pregătirea pentru sesiune.',
        '— Cu certitudine! Îți mulțumesc pentru reflecțiile valoroase; mă simt mult mai motivat acum.',
      ],
    },
  },
  'dl-b8-16': {
    basic: {
      orderedReplies: [
        '— Bună ziua, doamnă profesoară! Îmi dați câteva sfaturi bune pentru sesiune?',
        '— Bună ziua! Sigur, intră în clasă. Care exercițiu ți se pare mai greu?',
        '— Îmi este puțin greu la verbele cu se / își și la explicația proverbului.',
        '— Înțeleg. Îți spun să repeți regula simplă de la persoana a treia: el se / el își.',
        '— Am înțeles! Dar cum să scriu ușor cele patru propoziții despre proverb?',
        '— Scrie întâi sensul, apoi un exemplu din text, unul din viață și la urmă concluzia.',
        '— Acum totul este foarte clar și nu mai am emoții așa mari înainte de test.',
        '— Vă mulțumesc mult pentru timpul dumneavoastră și pentru sfaturile clare!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună ziua, distinsă doamnă profesoară! Îmi permiteți să vă solicit câteva recomandări strategice pentru sesiune?',
        '— Bună ziua! Cu mare plăcere, ia loc. Ce tip de item îți ridică dificultăți deosebite?',
        '— Resimt cea mai mare nesiguranță la disocierea verbelor reflexive și la comentariul structurat al proverbului.',
        '— Îți înțeleg preocuparea. Îți recomand să consolidezi mai întâi testul persoanei a treia: el se / el își.',
        '— Am reținut metoda! Însă cum îmi sugerați să articulez cele patru enunțuri ale proverbului?',
        '— Formulează explicit sensul figurat, corelează-l cu opera literară, adaugă un exemplu cotidian și sintetizează concluzia.',
        '— Acum arhitectura lucrării este limpede și mă simt deplin pregătit pentru proba semestrială.',
        '— Vă exprim întreaga mea recunoștință pentru disponibilitate și îndrumarea metodică exemplar structurată!',
      ],
    },
  },
  'dl-b8-17': {
    basic: {
      orderedReplies: [
        '— Bună, Paula! Ai citit textul lui Gabriel Liiceanu de la test?',
        '— Bună, Sorin! Da, și mi-a plăcut mult cum sunt descrise bilețelele din școală.',
        '— De ce crezi că acele câteva cuvinte pe hârtie erau așa importante pentru ei?',
        '— Cred că acel bilet scris de mână făcea pauza de școală un moment special.',
        '— Sunt de acord cu tine. Azi tinerii dau mesaje rapide pe telefon și nu au răbdare.',
        '— Dar crezi că dragostea și sinceritatea s-au schimbat din cauza telefoanelor?',
        '— Nu, emoția adevărată rămâne la fel dacă există respect și atenție pentru celălalt.',
        '— Ai spus foarte frumos! Îți mulțumesc mult pentru această conversație plăcută.',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Bună, Paula! Ai analizat eseul lui Gabriel Liiceanu propus la Evaluarea sumativă?',
        '— Bună, Sorin! Da, m-a impresionat rafinamentul cu care autorul evocă acele bilețele discrete din liceu.',
        '— Prin ce explici valoarea simbolică acordată acelor câteva rânduri așternute pe hârtie?',
        '— Apreciez că însemnul scris transforma o banală întâlnire din pauză într-un ritual solemn și unic.',
        '— Subscriu la această perspectivă. Astăzi mesageria instantanee diminuează adesea farmecul așteptării și al răbdării.',
        '— Totuși, consideri că autenticitatea trăirilor afective a fost alterată de tehnologia modernă?',
        '— Nicidecum; emoția pură rămâne nealterată ori de câte ori există delicatețe sufletească și respect reciproc.',
        '— O reflecție de o rară profunzime! Îți mulțumesc pentru acest dialog elevat și sensibil.',
      ],
    },
  },
  'dl-b8-18': {
    basic: {
      orderedReplies: [
        '— Salut, Matei! Am auzit că ai fost bolnav săptămâna asta. Cum ești acum?',
        '— Salut, Daria! Acum sunt mai bine, mulțumesc, dar am lipsit de la trei ore.',
        '— Nu te îngrijora, te ajut eu cu toate lecțiile de la limba română.',
        '— Îți mulțumesc foarte mult! Ce teme noi ați făcut cât am lipsit?',
        '— Am citit poezia «Biblioteca» de Nicolae Dabija și am repetat verbele.',
        '— Pot să vin pe la tine diseară să scriu temele din caietul tău?',
        '— Sigur! Vino pe la ora cinci, ca să facem împreună și câteva exerciții.',
        '— Ești o prietenă adevărată! Mulțumesc din suflet pentru tot ajutorul!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut, Matei! Am aflat că ai fost indispus săptămâna aceasta. Cum te simți în prezent?',
        '— Salut, Daria! Mă simt considerabil mai bine, mulțumesc pentru grijă, însă absența de la trei ore mă preocupă.',
        '— Nu ai niciun motiv de îngrijorare; îți voi pune la dispoziție integral notițele mele de la limba română.',
        '— Îți sunt profund recunoscător! Ce conținuturi esențiale ați aprofundat în acest interval?',
        '— Am interpretat poezia «Biblioteca» de Nicolae Dabija și am consolidat timpurile prezent și imperfect.',
        '— Mi-ai permite să trec diseară pe la tine pentru a transcrie exercițiile modelate în caiet?',
        '— Cu mare plăcere! Îți propun să sosești pe la ora șaptesprezece, ca să rezolvăm împreună și câteva teste.',
        '— Dovedești o solidaritate exemplară! Îți mulțumesc din suflet pentru generozitate și sprijin.',
      ],
    },
  },
  'dl-b8-19': {
    basic: {
      orderedReplies: [
        '— Salut, Alina! Comparăm azi cele două poezii de dragoste din manual?',
        '— Salut, Bogdan! Da, hai să vedem ce au comun și prin ce sunt diferite.',
        '— La Vasile Romanciuc în «Tu ești stăpâna lumii», iubirea este caldă, pașnică și plină de lumină.',
        '— Însă la Mihai Eminescu în «De ce nu-mi vii», simțim mult dor și tristețe de toamnă.',
        '— Dar crezi că ambii poeți arată același respect mare pentru persoana iubită?',
        '— Sigur că da! Pentru amândoi, iubirea dă sens vieții și aduce lumină în suflet.',
        '— Ce vers crezi că este cel mai bun de scris în prezentarea noastră?',
        '— Hai să scriem «Tu înseninezi mereu viața sufletului meu». — Super alegere, mulțumesc!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut, Alina! Pregătim analiza comparativă a celor două creații lirice despre iubire din manual?',
        '— Salut, Bogdan! Cu certitudine; să identificăm atât convergențele tematice, cât și notele distinctive.',
        '— În poemul «Tu ești stăpâna lumii» de Vasile Romanciuc, iubirea este reprezentată drept o forță senină și luminoasă.',
        '— În schimb, în elegia «De ce nu-mi vii» de Mihai Eminescu, domină melancolia și sentimentul dureros al dorului autumnal.',
        '— Totuși, nu apreciezi că ambii creatori exprimă o venerație identică față de ființa iubită?',
        '— Fără îndoială! Pentru ambii poeți, sentimentul erotic devine axa existenței și sursa regenerării sufletești.',
        '— Ce vers ilustrativ apreciezi că ar conferi cea mai mare forță expresivă prezentării noastre?',
        '— Propun citatul «Tu înseninezi mereu viața sufletului meu». — Selecție inspirată, îți mulțumesc!',
      ],
    },
  },
  'dl-b8-20': {
    basic: {
      orderedReplies: [
        '— Salut, Cristi! Am văzut că stau prea mult pe telefon și nu mai am timp de cărți.',
        '— Salut, Ana! Mulți tineri au această problemă azi, dar o poți rezolva ușor.',
        '— Ce truc folosești tu ca să găsești în fiecare zi timp de citit?',
        '— Am o regulă simplă: las telefonul departe cu o oră înainte de somn.',
        '— Și câte pagini reușești să citești în fiecare seară?',
        '— Încep cu douăzeci de pagini dintr-o carte bună și încet devine o mare plăcere.',
        '— Voi încerca și eu metoda ta chiar diseară, fiindcă vreau să citesc mai mult.',
        '— Mult succes! — Îți mulțumesc mult pentru sfatul bun și pentru încurajare!',
      ],
    },
    advanced: {
      orderedReplies: [
        '— Salut, Cristi! Am constatat cu îngrijorare că timpul dedicat telefonului îmi afectează serios ritmul de lectură.',
        '— Salut, Ana! Este o provocare caracteristică generației noastre, însă poate fi gestionată eficient.',
        '— Ce strategie practică aplici tu pentru a-ți rezerva zilnic un interval constant de lectură?',
        '— Îmi impun o disciplină clară: îndepărtez telefonul cu o oră înaintea repausului nocturn.',
        '— Și ce volum de lectură reușești să parcurgi în fiecare seară?',
        '— Parcurg minimum douăzeci de pagini dintr-un roman captivant, transformând treptat exercițiul în plăcere.',
        '— Voi adopta chiar din această seară strategia ta, deoarece aspir să-mi cultiv constant lectura.',
        '— Mult succes în acest demers! — Îți mulțumesc sincer pentru recomandarea practică și susținere!',
      ],
    },
  },
};
