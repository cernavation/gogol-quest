import type { ProverbExercise } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type ProverbTierOverride = Partial<
  Pick<ProverbExercise, 'options' | 'sentences' | 'orderedSentences' | 'puzzleTokens' | 'correctAnswer'>
>;

export const PROVERB_TIERS_P1: Record<string, Partial<Record<VocabLevel, ProverbTierOverride>>> = {
  'pv-m-01': {
    basic: {
      options: [
        'Prietenul bun îți cere mereu bani când ai o zi foarte bună acasă.',
        'Prietenul adevărat nu pleacă la greu și te ajută fără să ceară nimic.',
        'La școală trebuie să avem doar colegi bogați care știu tot.',
      ],
      correctAnswer: 'Prietenul adevărat nu pleacă la greu și te ajută fără să ceară nimic.',
    },
    advanced: {
      options: [
        'Prietenia autentică presupune solicitarea unui sprijin material constant în orice împrejurare dificilă.',
        'Prietenul autentic rămâne statornic în clipele de cumpănă și oferă sprijin dezinteresat.',
        'În existența cotidiană, trebuie să privilegiem exclusiv relațiile avantajoase pe plan practic.',
      ],
      correctAnswer: 'Prietenul autentic rămâne statornic în clipele de cumpănă și oferă sprijin dezinteresat.',
    },
  },
  'pv-m-02': {
    basic: {
      options: [
        'Doar colegii din aceeași clasă sau cu aceiași bani pot fi prieteni buni.',
        'Oamenii nu se schimbă niciodată, chiar dacă au prieteni răi lângă ei.',
        'Prietenii pe care îi alegem arată cine suntem și cum ne purtăm.',
      ],
      correctAnswer: 'Prietenii pe care îi alegem arată cine suntem și cum ne purtăm.',
    },
    advanced: {
      options: [
        'Numai persoanele aparținând aceluiași mediu social pot edifica o prietenie durabilă.',
        'Individul își păstrează nealterate convingerile etice indiferent de influențele anturajului său.',
        'Anturajul selectat oglindește fidel sistemul nostru de valori și ne modelează conduita morală.',
      ],
      correctAnswer: 'Anturajul selectat oglindește fidel sistemul nostru de valori și ne modelează conduita morală.',
    },
  },
  'pv-m-03': {
    basic: {
      options: [
        'Când crești mare, trebuie să uiți complet prietenii vechi din copilărie.',
        'Este bine să cunoști oameni noi, dar să nu uiți niciodată prietenii vechi.',
        'În tinerețe nu ai nevoie de colegi noi, fiindcă prietenii vechi ajung.',
      ],
      correctAnswer: 'Este bine să cunoști oameni noi, dar să nu uiți niciodată prietenii vechi.',
    },
    advanced: {
      options: [
        'În tinerețe este preferabil să respingi legăturile noi, invocând exclusiv sinceritatea vechilor tovarăși.',
        'Tranziția spre o etapă matură presupune înlocuirea firească a vechilor conexiuni lipsite de actualitate.',
        'Deschiderea spre cunoștințe noi trebuie echilibrată prin fidelitate neclintită față de prietenii verificați.',
      ],
      correctAnswer: 'Deschiderea spre cunoștințe noi trebuie echilibrată prin fidelitate neclintită față de prietenii verificați.',
    },
  },
  'pv-m-04': {
    basic: {
      options: [
        'Fără prieteni, omul se simte singur și nu are ajutor la greu.',
        'Omul puternic reușește mult mai bine dacă stă mereu singur.',
        'Prietenia aduce doar griji grele și strică liniștea unui om calm.',
      ],
      correctAnswer: 'Fără prieteni, omul se simte singur și nu are ajutor la greu.',
    },
    advanced: {
      options: [
        'În absența prietenilor adevărați, ființa umană resimte un gol interior și vulnerabilitate la încercări.',
        'Personalitatea autonomă își atinge deplin idealurile tocmai prin detașare de legăturile afective.',
        'Afecțiunea amicală constituie o legătură fragilă ce generează adesea mai multă neliniște decât echilibru.',
      ],
      correctAnswer: 'În absența prietenilor adevărați, ființa umană resimte un gol interior și vulnerabilitate la încercări.',
    },
  },
  'pv-m-05': {
    basic: {
      options: [
        'O prietenie este bună doar dacă prietenii stau împreună treizeci de ani.',
        'Dacă prietenii pleacă departe, trebuie să uităm repede toate amintirile.',
        'Prietenia contează prin sinceritate și binele făcut, chiar dacă a fost scurtă.',
      ],
      correctAnswer: 'Prietenia contează prin sinceritate și binele făcut, chiar dacă a fost scurtă.',
    },
    advanced: {
      options: [
        'Autenticitatea unei prietenii se validează exclusiv prin durata ei neîntreruptă pe parcursul deceniilor.',
        'Atunci când destinele se separă prematur, evocarea amintirilor comune trebuie reprimată pentru a evita regretul.',
        'Valoarea supremă a prieteniei rezidă nu în durată, ci în puritatea emoției și urma luminoasă lăsată în suflet.',
      ],
      correctAnswer: 'Valoarea supremă a prieteniei rezidă nu în durată, ci în puritatea emoției și urma luminoasă lăsată în suflet.',
    },
  },
  'pv-m-06': {
    basic: {
      options: [
        'Abia când ajungem adulți putem să învățăm ușor lucruri noi și bune.',
        'În copilărie învățăm cel mai ușor vorbe noi, fapte bune și obiceiuri.',
        'Copiii mici trebuie lăsați doar la joacă, fără nicio regulă acasă.',
      ],
      correctAnswer: 'În copilărie învățăm cel mai ușor vorbe noi, fapte bune și obiceiuri.',
    },
    advanced: {
      options: [
        'Abia la deplina maturitate intelectul dobândește receptivitatea necesară pentru asimilarea valorilor temeinice.',
        'Copilăria constituie vârsta de maximă receptivitate intelectuală și morală, ideală pentru formarea deprinderilor.',
        'În prima etapă a vieții, educația trebuie restrânsă la activități ludice, excluzând orice normă etică.',
      ],
      correctAnswer: 'Copilăria constituie vârsta de maximă receptivitate intelectuală și morală, ideală pentru formarea deprinderilor.',
    },
  },
  'pv-m-07': {
    basic: {
      options: [
        'Părinții nu schimbă deloc copiii, doar școala formează un copil.',
        'Copiii au mereu un caracter opus față de munca și viața părinților.',
        'Copiii seamănă mult cu părinții lor la caracter, fapte și obiceiuri.',
      ],
      correctAnswer: 'Copiii seamănă mult cu părinții lor la caracter, fapte și obiceiuri.',
    },
    advanced: {
      options: [
        'Influența familiei rămâne nesemnificativă, întrucât mediul școlar determină exclusiv înclinațiile tânărului.',
        'Fiecare generație își edifică profilul moral în opoziție categorică față de principiile ascendenților.',
        'Copiii preiau în mod firesc trăsăturile de caracter, ethosul și reperele culturale ale părinților.',
      ],
      correctAnswer: 'Copiii preiau în mod firesc trăsăturile de caracter, ethosul și reperele culturale ale părinților.',
    },
  },
  'pv-m-08': {
    basic: {
      options: [
        'Caracterul unui om începe abia după liceu, când își caută un serviciu.',
        'Buna creștere și respectul învățate acasă ne ajută toată viața.',
        'Regulile frumoase învățate acasă se uită repede și nu mai contează.',
      ],
      correctAnswer: 'Buna creștere și respectul învățate acasă ne ajută toată viața.',
    },
    advanced: {
      options: [
        'Structurarea caracterului debutează abia în adolescența târzie, prin opțiunile sociale independente.',
        'Educația timpurie, bunul-simț și reperele morale sădite în familie constituie temelia întregii existențe.',
        'Normele elementare de politețe asimilate în copilărie se estompează la maturitate fără urmări durabile.',
      ],
      correctAnswer: 'Educația timpurie, bunul-simț și reperele morale sădite în familie constituie temelia întregii existențe.',
    },
  },
  'pv-m-09': {
    basic: {
      options: [
        'Când respecți părinții, și copiii tăi vor învăța să te respecte pe tine.',
        'Părinții primesc respect acasă doar dacă sunt severi și țipă mereu.',
        'Respectul față de bunici este doar o regulă veche fără rost azi.',
      ],
      correctAnswer: 'Când respecți părinții, și copiii tăi vor învăța să te respecte pe tine.',
    },
    advanced: {
      options: [
        'Recunoștința și cinstirea părinților instituie un model etic perpetuat firesc din generație în generație.',
        'Autoritatea parentală se consolidează în cadrul familiei exclusiv prin exigență severă și constrângere.',
        'Respectul manifestat față de vârstnici reprezintă o convenție formală lipsită de ecou moral în viitor.',
      ],
      correctAnswer: 'Recunoștința și cinstirea părinților instituie un model etic perpetuat firesc din generație în generație.',
    },
  },
  'pv-m-10': {
    basic: {
      options: [
        'Când familia se iubește și se ajută, trece ușor peste orice problemă.',
        'Puterea unei familii vine doar din bani mulți și o casă foarte mare.',
        'Familia este mai tare când fiecare rezolvă problemele singur, fără ajutor.',
      ],
      correctAnswer: 'Când familia se iubește și se ajută, trece ușor peste orice problemă.',
    },
    advanced: {
      options: [
        'Armonia afectivă și solidaritatea familială le conferă membrilor forța morală de a învinge orice încercare.',
        'Coeziunea și trăinicia unui cămin depind primordial de prosperitatea materială și confortul exterior.',
        'O familie devine rezistentă numai atunci când fiecare membru își gestionează dificultățile în izolare.',
      ],
      correctAnswer: 'Armonia afectivă și solidaritatea familială le conferă membrilor forța morală de a învinge orice încercare.',
    },
  },
  'pv-m-11': {
    basic: {
      options: [
        'În iubire trebuie să cerem mereu ca celălalt să fie fără nicio greșeală.',
        'A iubi cu adevărat înseamnă să ai răbdare și să înțelegi sufletul celuilalt.',
        'Oamenii îndrăgostiți nu trebuie să vorbească despre emoții și probleme.',
      ],
      correctAnswer: 'A iubi cu adevărat înseamnă să ai răbdare și să înțelegi sufletul celuilalt.',
    },
    advanced: {
      options: [
        'În iubire, fiecare partener are dreptul să pretindă desăvârșirea, refuzând orice compromis sufletesc.',
        'Iubirea autentică presupune empatie profundă, îngăduință și disponibilitatea de a înțelege ființa celuilalt.',
        'Trăirile afective intense se manifestă cel mai nobil prin tăcere rezervată, evitând destăinuirea emoțiilor.',
      ],
      correctAnswer: 'Iubirea autentică presupune empatie profundă, îngăduință și disponibilitatea de a înțelege ființa celuilalt.',
    },
  },
  'pv-m-12': {
    basic: {
      options: [
        'Dragostea adevărată se oferă din inimă, nu ca un schimb din interes.',
        'În iubire trebuie să calculăm mereu cât oferim ca să nu dăm mai mult.',
        'Oamenii se iubesc doar atât timp cât primesc cadouri scumpe mereu.',
      ],
      correctAnswer: 'Dragostea adevărată se oferă din inimă, nu ca un schimb din interes.',
    },
    advanced: {
      options: [
        'Iubirea autentică rămâne un sentiment gratuit și dezinteresat, incompatibil cu orice calcul utilitarist.',
        'Într-o legătură matură, dăruirea afectivă trebuie atent dozată pentru a păstra un echilibru strict reciproc.',
        'Trăinicia sentimentelor depinde exclusiv de existența unor confirmări materiale echivalente.',
      ],
      correctAnswer: 'Iubirea autentică rămâne un sentiment gratuit și dezinteresat, incompatibil cu orice calcul utilitarist.',
    },
  },
  'pv-m-13': {
    basic: {
      options: [
        'Caracterul unui om se vede numai după hainele și fața lui frumoasă.',
        'Cuvintele deștepte ascund mereu adevărul și toate emoțiile din ochi.',
        'În ochii omului se văd emoțiile reale — iubirea, bucuria sau durerea.',
      ],
      correctAnswer: 'În ochii omului se văd emoțiile reale — iubirea, bucuria sau durerea.',
    },
    advanced: {
      options: [
        'Evaluarea caracterului uman se realizează prioritar prin prisma aspectului exterior și a ținutei.',
        'Discursul elaborat reușește invariabil să disimuleze trăirile interioare, indiferent de expresivitatea privirii.',
        'Privirea rămâne expresia cea mai fidelă a trăirilor autentice, dezvăluind bucuria sau suferința chiar și în tăcere.',
      ],
      correctAnswer: 'Privirea rămâne expresia cea mai fidelă a trăirilor autentice, dezvăluind bucuria sau suferința chiar și în tăcere.',
    },
  },
  'pv-m-14': {
    basic: {
      options: [
        'Când este conflict, tonul dur și porunca rezolvă problema cel mai repede.',
        'Vorba caldă, politețea și blândețea conving oamenii mai ușor decât cearta.',
        'Vorbele frumoase ajung chiar dacă nu faci niciodată fapte bune.',
      ],
      correctAnswer: 'Vorba caldă, politețea și blândețea conving oamenii mai ușor decât cearta.',
    },
    advanced: {
      options: [
        'În situațiile conflictuale, autoritatea rigidă și tonul imperativ impun o rezolvare mai rapidă decât dialogul.',
        'Blândețea, tactul și cuvântul cald deschid inimile și rezolvă neînțelegerile mai eficient decât asprimea.',
        'Promisiunile elocvente pot suplini absența faptelor concrete atunci când urmărim câștigarea încrederii.',
      ],
      correctAnswer: 'Blândețea, tactul și cuvântul cald deschid inimile și rezolvă neînțelegerile mai eficient decât asprimea.',
    },
  },
  'pv-m-15': {
    basic: {
      options: [
        'Prima iubire se uită complet imediat după ce terminăm liceul.',
        'Iubirea adevărată rămâne mereu în inimă cu respect, chiar după ani mulți.',
        'Cine a iubit mult trebuie să se certe mereu cu trecutul său.',
      ],
      correctAnswer: 'Iubirea adevărată rămâne mereu în inimă cu respect, chiar după ani mulți.',
    },
    advanced: {
      options: [
        'Amintirile afective ale tinereții au caracter efemer și se șterg definitiv odată cu maturizarea.',
        'Dragostea autentică dăinuie peste timp în memoria sufletească, păstrând respectul și emoția chiar în despărțire.',
        'O pasiune sinceră condamnă ființa umană la reproșuri perpetue față de propriul său trecut.',
      ],
      correctAnswer: 'Dragostea autentică dăinuie peste timp în memoria sufletească, păstrând respectul și emoția chiar în despărțire.',
    },
  },
  'pv-m-16': {
    basic: {
      options: [
        'Cititul prea mult strică ochii și ajută doar pe câțiva profesori.',
        'Viața ne învață singură tot, așa că nu avem deloc nevoie de cărți.',
        'Omul care citește și știe mult vede mai clar lumea și alege înțelept.',
      ],
      correctAnswer: 'Omul care citește și știe mult vede mai clar lumea și alege înțelept.',
    },
    advanced: {
      options: [
        'Lectura asiduă afectează vederea și prezintă utilitate exclusivă pentru profesiile teoretice.',
        'Experiența empirică de viață asigură deplina înțelepciune fără concursul lecturii sau al culturii.',
        'Omul cultivat dobândește o viziune lucidă și profundă asupra lumii, formulând judecăți chibzuite.',
      ],
      correctAnswer: 'Omul cultivat dobândește o viziune lucidă și profundă asupra lumii, formulând judecăți chibzuite.',
    },
  },
  'pv-m-17': {
    basic: {
      options: [
        'Dacă ai multe cărți scumpe acasă, toți te laudă fără să înveți.',
        'Cunoștințele și școala îi dau omului șanse reale, respect și viitor sigur.',
        'Succesul vine numai din noroc, fără niciun efort de a învăța.',
      ],
      correctAnswer: 'Cunoștințele și școala îi dau omului șanse reale, respect și viitor sigur.',
    },
    advanced: {
      options: [
        'Deținerea unei biblioteci impunătoare acasă garantează prestigiul social independent de studiul individual.',
        'Instrucția temeinică și cultura îi oferă omului perspective solide de afirmare, demnitate și reușită.',
        'Ascensiunea profesională depinde prioritar de hazard și relații personale, nu de pregătirea intelectuală.',
      ],
      correctAnswer: 'Instrucția temeinică și cultura îi oferă omului perspective solide de afirmare, demnitate și reușită.',
    },
  },
  'pv-m-18': {
    basic: {
      options: [
        'Cititul este util doar la orele de școală și nu aduce nicio bucurie.',
        'Cititul este în același timp o plăcere pentru suflet și un mare folos toată viața.',
        'Cărțile vechi sunt grele și utile doar pentru câțiva oameni de știință.',
      ],
      correctAnswer: 'Cititul este în același timp o plăcere pentru suflet și un mare folos toată viața.',
    },
    advanced: {
      options: [
        'Lectura reprezintă o îndeletnicire strict didactică, lipsită de valențe estetice sau bucurie interioară.',
        'Lectura îmbină armonios desfătarea spirituală cu utilitatea profundă a cunoașterii pe întreg parcursul vieții.',
        'Scrierile clasice interesează exclusiv cercurile restrânse de cercetători, fiind inadecvate vieții moderne.',
      ],
      correctAnswer: 'Lectura îmbină armonios desfătarea spirituală cu utilitatea profundă a cunoașterii pe întreg parcursul vieții.',
    },
  },
  'pv-m-19': {
    basic: {
      options: [
        'Omul continuă să învețe și să citească toată viața, nu doar până la diplomă.',
        'După ce termini facultatea și ai diplomă, nu mai trebuie să citești deloc.',
        'Doar elevii care nu au muncit destul la școală mai citesc și ca adulți.',
      ],
      correctAnswer: 'Omul continuă să învețe și să citească toată viața, nu doar până la diplomă.',
    },
    advanced: {
      options: [
        'Educația nu se încheie odată cu absolvirea sau diploma; spiritul autentic se perfecționează prin lectură continuă.',
        'Ulterior obținerii diplomei universitare, activitatea practică suplinește integral necesitatea lecturii.',
        'Instruirea continuă devine necesară exclusiv celor care nu au reușit să se afirme profesional din tinerețe.',
      ],
      correctAnswer: 'Educația nu se încheie odată cu absolvirea sau diploma; spiritul autentic se perfecționează prin lectură continuă.',
    },
  },
  'pv-m-20': {
    basic: {
      options: [
        'Pentru că bibliotecile pun cărți frumoase pe raft ca să arate bine sala.',
        'Pentru că o carte adună gânduri înțelepte și ne face mintea mai bogată.',
        'Pentru că edițiile vechi și rare costă mulți bani când le vinzi.',
      ],
      correctAnswer: 'Pentru că o carte adună gânduri înțelepte și ne face mintea mai bogată.',
    },
    advanced: {
      options: [
        'Deoarece bibliotecile expun volume rare apreciate de vizitatori preponderent ca elemente decorative.',
        'Deoarece cartea tezaurizează înțelepciunea generațiilor și ne îmbogățește neîncetat spiritul și intelectul.',
        'Deoarece exemplarele de colecție ating prețuri ridicate și generează câștiguri materiale rapide.',
      ],
      correctAnswer: 'Deoarece cartea tezaurizează înțelepciunea generațiilor și ne îmbogățește neîncetat spiritul și intelectul.',
    },
  },

  // === Task 7.3: puzzle (pv-puz-01..20) ===
  'pv-puz-01': {
    basic: {
      puzzleTokens: ['Proverbul', 'arată', 'că', 'prietenul', 'bun', 'te', 'ajută', 'în', 'clipele', 'grele.'],
      correctAnswer: 'Proverbul arată că prietenul bun te ajută în clipele grele.',
    },
    advanced: {
      puzzleTokens: ['Acest', 'proverb', 'evidențiază', 'faptul', 'că', 'solidaritatea', 'autentică', 'se', 'verifică', 'în', 'momentele', 'critice.'],
      correctAnswer: 'Acest proverb evidențiază faptul că solidaritatea autentică se verifică în momentele critice.',
    },
  },
  'pv-puz-02': {
    basic: {
      puzzleTokens: ['Această', 'idee', 'se', 'vede', 'și', 'în', 'cartea', 'lui', 'Lucian', 'Blaga.'],
      correctAnswer: 'Această idee se vede și în cartea lui Lucian Blaga.',
    },
    advanced: {
      puzzleTokens: ['Această', 'reflecție', 'se', 'regăsește', 'elocvent', 'în', 'memorialistica', 'lui', 'Lucian', 'Blaga', 'despre', 'copilărie.'],
      correctAnswer: 'Această reflecție se regăsește elocvent în memorialistica lui Lucian Blaga despre copilărie.',
    },
  },
  'pv-puz-03': {
    basic: {
      puzzleTokens: ['În', 'viața', 'noastră,', 'prietenii', 'ne', 'dau', 'ajutor', 'și', 'mare', 'bucurie.'],
      correctAnswer: 'În viața noastră, prietenii ne dau ajutor și mare bucurie.',
    },
    advanced: {
      puzzleTokens: ['În', 'existența', 'cotidiană,', 'atașamentul', 'prietenilor', 'ne', 'conferă', 'echilibru', 'moral', 'și', 'sprijin', 'neprețuit.'],
      correctAnswer: 'În existența cotidiană, atașamentul prietenilor ne conferă echilibru moral și sprijin neprețuit.',
    },
  },
  'pv-puz-04': {
    basic: {
      puzzleTokens: ['Deci', 'trebuie', 'să', 'păstrăm', 'mereu', 'prieteniile', 'bune', 'și', 'sincere.'],
      correctAnswer: 'Deci trebuie să păstrăm mereu prieteniile bune și sincere.',
    },
    advanced: {
      puzzleTokens: ['Prin', 'urmare,', 'se', 'cuvine', 'să', 'cultivăm', 'loialitatea', 'și', 'să', 'onorăm', 'prieteniile', 'autentice.'],
      correctAnswer: 'Prin urmare, se cuvine să cultivăm loialitatea și să onorăm prieteniile autentice.',
    },
  },
  'pv-puz-05': {
    basic: {
      puzzleTokens: ['Proverbul', 'spune', 'că', 'cititul', 'ne', 'ajută', 'să', 'înțelegem', 'mai', 'bine', 'lumea.'],
      correctAnswer: 'Proverbul spune că cititul ne ajută să înțelegem mai bine lumea.',
    },
    advanced: {
      puzzleTokens: ['Proverbul', 'subliniază', 'că', 'lectura', 'asiduă', 'îi', 'conferă', 'spiritului', 'o', 'viziune', 'lucidă', 'asupra', 'lumii.'],
      correctAnswer: 'Proverbul subliniază că lectura asiduă îi conferă spiritului o viziune lucidă asupra lumii.',
    },
  },
  'pv-puz-06': {
    basic: {
      puzzleTokens: ['Acest', 'lucru', 'se', 'vede', 'la', 'tânărul', 'profesor', 'din', 'textul', 'lui', 'Călinescu.'],
      correctAnswer: 'Acest lucru se vede la tânărul profesor din textul lui Călinescu.',
    },
    advanced: {
      puzzleTokens: ['Acest', 'principiu', 'este', 'ilustrat', 'exemplar', 'de', 'naratorul', 'intelectual', 'din', 'schița', 'lui', 'George', 'Călinescu.'],
      correctAnswer: 'Acest principiu este ilustrat exemplar de naratorul intelectual din schița lui George Călinescu.',
    },
  },
  'pv-puz-07': {
    basic: {
      puzzleTokens: ['De', 'exemplu,', 'un', 'elev', 'care', 'citește', 'zilnic', 'știe', 'multe', 'cuvinte', 'noi.'],
      correctAnswer: 'De exemplu, un elev care citește zilnic știe multe cuvinte noi.',
    },
    advanced: {
      puzzleTokens: ['Bunăoară,', 'un', 'adolescent', 'pasionat', 'de', 'lectură', 'își', 'nuanțează', 'vocabularul', 'și', 'gândirea', 'critică.'],
      correctAnswer: 'Bunăoară, un adolescent pasionat de lectură își nuanțează vocabularul și gândirea critică.',
    },
  },
  'pv-puz-08': {
    basic: {
      puzzleTokens: ['În', 'final,', 'cărțile', 'bune', 'rămân', 'cel', 'mai', 'sigur', 'drum', 'spre', 'cunoaștere.'],
      correctAnswer: 'În final, cărțile bune rămân cel mai sigur drum spre cunoaștere.',
    },
    advanced: {
      puzzleTokens: ['În', 'concluzie,', 'operele', 'valoroase', 'constituie', 'repere', 'sigure', 'către', 'cunoaștere', 'și', 'elevare', 'spirituală.'],
      correctAnswer: 'În concluzie, operele valoroase constituie repere sigure către cunoaștere și elevare spirituală.',
    },
  },
  'pv-puz-09': {
    basic: {
      puzzleTokens: ['Acest', 'proverb', 'arată', 'că', 'primii', 'ani', 'sunt', 'foarte', 'importanți', 'pentru', 'noi.'],
      correctAnswer: 'Acest proverb arată că primii ani sunt foarte importanți pentru noi.',
    },
    advanced: {
      puzzleTokens: ['Această', 'zicătoare', 'reliefează', 'importanța', 'hotărâtoare', 'a', 'copilăriei', 'pentru', 'întreaga', 'formare', 'ulterioară.'],
      correctAnswer: 'Această zicătoare reliefează importanța hotărâtoare a copilăriei pentru întreaga formare ulterioară.',
    },
  },
  'pv-puz-10': {
    basic: {
      puzzleTokens: ['În', 'familia', 'Blaga,', 'dragostea', 'pentru', 'cărți', 'a', 'ajutat', 'mult', 'viitorul', 'poet.'],
      correctAnswer: 'În familia Blaga, dragostea pentru cărți a ajutat mult viitorul poet.',
    },
    advanced: {
      puzzleTokens: ['În', 'casa', 'părintească,', 'cultul', 'părinților', 'pentru', 'cuvântul', 'tipărit', 'a', 'modelat', 'destinul', 'creatorului.'],
      correctAnswer: 'În casa părintească, cultul părinților pentru cuvântul tipărit a modelat destinul creatorului.',
    },
  },
  'pv-puz-11': {
    basic: {
      puzzleTokens: ['La', 'fel,', 'vorba', 'blândă', 'a', 'Mamei', 'l-a', 'făcut', 'pe', 'Lucian', 'să', 'vorbească.'],
      correctAnswer: 'La fel, vorba blândă a Mamei l-a făcut pe Lucian să vorbească.',
    },
    advanced: {
      puzzleTokens: ['Asemenea,', 'tactul', 'matern', 'al', 'Mamei', 'i-a', 'îngăduit', 'lui', 'Lucian', 'să', 'depășească', 'muțenia', 'inițială.'],
      correctAnswer: 'Asemenea, tactul matern al Mamei i-a îngăduit lui Lucian să depășească muțenia inițială.',
    },
  },
  'pv-puz-12': {
    basic: {
      puzzleTokens: ['Așadar,', 'respectul', 'față', 'de', 'părinți', 'aduce', 'pace', 'și', 'armonie', 'în', 'casă.'],
      correctAnswer: 'Așadar, respectul față de părinți aduce pace și armonie în casă.',
    },
    advanced: {
      puzzleTokens: ['Așadar,', 'venerația', 'și', 'recunoștința', 'față', 'de', 'părinți', 'consolidează', 'echilibrul', 'și', 'armonia', 'căminului.'],
      correctAnswer: 'Așadar, venerația și recunoștința față de părinți consolidează echilibrul și armonia căminului.',
    },
  },
  'pv-puz-13': {
    basic: {
      puzzleTokens: ['Ideea', 'ne', 'arată', 'că', 'iubirea', 'adevărată', 'are', 'nevoie', 'de', 'multă', 'răbdare.'],
      correctAnswer: 'Ideea ne arată că iubirea adevărată are nevoie de multă răbdare.',
    },
    advanced: {
      puzzleTokens: ['Reflecția', 'transmite', 'convingerea', 'că', 'iubirea', 'autentică', 'se', 'temeluiește', 'pe', 'empatie', 'și', 'îngăduință.'],
      correctAnswer: 'Reflecția transmite convingerea că iubirea autentică se temeluiește pe empatie și îngăduință.',
    },
  },
  'pv-puz-14': {
    basic: {
      puzzleTokens: ['Acest', 'gând', 'arată', 'că', 'iubirea', 'sinceră', 'nu', 'cere', 'niciodată', 'nimic', 'în', 'schimb.'],
      correctAnswer: 'Acest gând arată că iubirea sinceră nu cere niciodată nimic în schimb.',
    },
    advanced: {
      puzzleTokens: ['Această', 'cugetare', 'evidențiază', 'caracterul', 'profund', 'dezinteresat', 'și', 'necondiționat', 'al', 'sentimentului', 'autentic.'],
      correctAnswer: 'Această cugetare evidențiază caracterul profund dezinteresat și necondiționat al sentimentului autentic.',
    },
  },
  'pv-puz-15': {
    basic: {
      puzzleTokens: ['Un', 'exemplu', 'bun', 'este', 'scrisoarea', 'Veronicăi,', 'care', 'vrea', 'sinceritate', 'și', 'prietenie.'],
      correctAnswer: 'Un exemplu bun este scrisoarea Veronicăi, care vrea sinceritate și prietenie.',
    },
    advanced: {
      puzzleTokens: ['O', 'mărturie', 'elocventă', 'o', 'constituie', 'epistola', 'Veronicăi', 'Micle,', 'pătrunsă', 'de', 'demnitate', 'și', 'sinceritate.'],
      correctAnswer: 'O mărturie elocventă o constituie epistola Veronicăi Micle, pătrunsă de demnitate și sinceritate.',
    },
  },
  'pv-puz-16': {
    basic: {
      puzzleTokens: ['În', 'viață,', 'oamenii', 'nu', 'uită', 'niciodată', 'prima', 'lor', 'iubire', 'adevărată.'],
      correctAnswer: 'În viață, oamenii nu uită niciodată prima lor iubire adevărată.',
    },
    advanced: {
      puzzleTokens: ['În', 'memoria', 'sufletească,', 'individul', 'păstrează', 'nealterat', 'ecoul', 'primei', 'iubiri', 'profunde.'],
      correctAnswer: 'În memoria sufletească, individul păstrează nealterat ecoul primei iubiri profunde.',
    },
  },
  'pv-puz-17': {
    basic: {
      puzzleTokens: ['Deci', 'dragostea', 'face', 'omul', 'mai', 'bun', 'și', 'aduce', 'pace', 'în', 'lume.'],
      correctAnswer: 'Deci dragostea face omul mai bun și aduce pace în lume.',
    },
    advanced: {
      puzzleTokens: ['Prin', 'urmare,', 'iubirea', 'înnobilează', 'conștiința', 'umană', 'și', 'instaurează', 'armonia', 'în', 'cetate.'],
      correctAnswer: 'Prin urmare, iubirea înnobilează conștiința umană și instaurează armonia în cetate.',
    },
  },
  'pv-puz-18': {
    basic: {
      puzzleTokens: ['De', 'exemplu,', 'colegii', 'buni', 'ne', 'ajută', 'să', 'învățăm', 'și', 'să', 'fim', 'cinstiți.'],
      correctAnswer: 'De exemplu, colegii buni ne ajută să învățăm și să fim cinstiți.',
    },
    advanced: {
      puzzleTokens: ['Bunăoară,', 'tovarășii', 'responsabili', 'ne', 'inspiră', 'perseverența', 'în', 'studiu', 'și', 'rectitudinea', 'morală.'],
      correctAnswer: 'Bunăoară, tovarășii responsabili ne inspiră perseverența în studiu și rectitudinea morală.',
    },
  },
  'pv-puz-19': {
    basic: {
      puzzleTokens: ['Astfel,', 'în', 'poezia', '«Biblioteca»,', 'cărțile', 'dau', 'oamenilor', 'o', 'lumină', 'vie.'],
      correctAnswer: 'Astfel, în poezia «Biblioteca», cărțile dau oamenilor o lumină vie.',
    },
    advanced: {
      puzzleTokens: ['Astfel,', 'în', 'lirica', 'lui', 'Dabija,', 'volumele', 'devin', 'o', 'sursă', 'perpetuă', 'de', 'lumină', 'spirituală.'],
      correctAnswer: 'Astfel, în lirica lui Dabija, volumele devin o sursă perpetuă de lumină spirituală.',
    },
  },
  'pv-puz-20': {
    basic: {
      puzzleTokens: ['În', 'concluzie,', 'omul', 'bun', 'se', 'vede', 'după', 'faptele', 'bune', 'lăsate', 'altora.'],
      correctAnswer: 'În concluzie, omul bun se vede după faptele bune lăsate altora.',
    },
    advanced: {
      puzzleTokens: ['În', 'concluzie,', 'demnitatea', 'existenței', 'noastre', 'rezidă', 'în', 'urma', 'nobilă', 'lăsată', 'posterității.'],
      correctAnswer: 'În concluzie, demnitatea existenței noastre rezidă în urma nobilă lăsată posterității.',
    },
  },
};
