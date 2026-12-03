import type { VocabLevel } from '../../types/vocab';
import type { ArgumentTierOverride } from './t4_tiers_p1';

export const ARGUMENT_TIERS_P2: Record<string, Partial<Record<VocabLevel, ArgumentTierOverride>>> = {
  'arg-puz-01': {
    basic: {
      puzzleTokens: ['În primul rând,', 'Mama', 'era', 'foarte', 'bună,', 'pentru', 'că', 'a', 'mers', 'cu', 'fiul', 'la', 'doctor.'],
      correctAnswer: 'În primul rând, Mama era foarte bună, pentru că a mers cu fiul la doctor.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'Mama', 'manifestă', 'responsabilitate', 'exemplară,', 'conducându-și', 'fiul', 'la', 'consultație', 'medicală.'],
      correctAnswer: 'În primul rând, Mama manifestă responsabilitate exemplară, conducându-și fiul la consultație medicală.',
    },
  },
  'arg-puz-02': {
    basic: {
      puzzleTokens: ['În al doilea rând,', 'ea', 'a', 'avut', 'răbdare,', 'vorbind', 'cald', 'ca', 'cu', 'un', 'băiat', 'mare.'],
      correctAnswer: 'În al doilea rând, ea a avut răbdare, vorbind cald ca cu un băiat mare.',
    },
    advanced: {
      puzzleTokens: ['În al doilea rând,', 'ea', 'dovedește', 'răbdare', 'maternă,', 'luându-l', 'cu', 'binișorul', 'ca', 'pe', 'un', 'copil', 'mare.'],
      correctAnswer: 'În al doilea rând, ea dovedește răbdare maternă, luându-l cu binișorul ca pe un copil mare.',
    },
  },
  'arg-puz-03': {
    basic: {
      puzzleTokens: ['În al treilea rând,', 'familia', 's-a', 'bucurat', 'mult', 'când', 'băiatul', 'a', 'spus', 'primul', '«r».'],
      correctAnswer: 'În al treilea rând, familia s-a bucurat mult când băiatul a spus primul «r».',
    },
    advanced: {
      puzzleTokens: ['În al treilea rând,', 'familia', 'a', 'celebrat', 'solemn', 'izbânda', 'rostirii', 'pure', 'a', 'consoanei', '«r».'],
      correctAnswer: 'În al treilea rând, familia a celebrat solemn izbânda rostirii pure a consoanei «r».',
    },
  },
  'arg-puz-04': {
    basic: {
      puzzleTokens: ['În primul rând,', 'prietenii', 'din', 'sat', 'îi', 'dădeau', 'lui', 'Lucian', 'multă', 'bucurie', 'la', 'joacă.'],
      correctAnswer: 'În primul rând, prietenii din sat îi dădeau lui Lucian multă bucurie la joacă.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'tovarășii', 'din', 'Lancrăm', 'îi', 'alimentau', 'zilnic', 'lui', 'Lucian', 'bucuria', 'creativității.'],
      correctAnswer: 'În primul rând, tovarășii din Lancrăm îi alimentau zilnic lui Lucian bucuria creativității.',
    },
  },
  'arg-puz-05': {
    basic: {
      puzzleTokens: ['În al doilea rând,', 'tatăl', 'citea', 'multe', 'cărți', 'seara', 'ca', 'să', 'știe', 'multe.'],
      correctAnswer: 'În al doilea rând, tatăl citea multe cărți seara ca să știe multe.',
    },
    advanced: {
      puzzleTokens: ['În al doilea rând,', 'tatăl', 'aprofundează', 'cărțile', 'germane', 'nocturn', 'pentru', 'a-și', 'lărgi', 'orizontul', 'cultural.'],
      correctAnswer: 'În al doilea rând, tatăl aprofundează cărțile germane nocturn pentru a-și lărgi orizontul cultural.',
    },
  },
  'arg-puz-06': {
    basic: {
      puzzleTokens: ['În al treilea rând,', 'Mama', 'spunea', 'vorbe', 'frumoase', 'și', 'pline', 'de', 'înțelepciune', 'simplă.'],
      correctAnswer: 'În al treilea rând, Mama spunea vorbe frumoase și pline de înțelepciune simplă.',
    },
    advanced: {
      puzzleTokens: ['În al treilea rând,', 'Mama', 'rostise', 'cugetări', 'pline', 'de', 'sevă,', 'oglindind', 'înțelepciunea', 'populară.'],
      correctAnswer: 'În al treilea rând, Mama rostise cugetări pline de sevă, oglindind înțelepciunea populară.',
    },
  },
  'arg-puz-07': {
    basic: {
      puzzleTokens: ['În primul rând,', 'tinerii', 'folosesc', 'calculatorul', 'ca', 'să', 'găsească', 'repede', 'informații', 'noi.'],
      correctAnswer: 'În primul rând, tinerii folosesc calculatorul ca să găsească repede informații noi.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'nativii', 'digitali', 'valorifică', 'instrumentele', 'online', 'pentru', 'documentare', 'autonomă', 'rapidă.'],
      correctAnswer: 'În primul rând, nativii digitali valorifică instrumentele online pentru documentare autonomă rapidă.',
    },
  },
  'arg-puz-08': {
    basic: {
      puzzleTokens: ['În primul rând,', 'iubirea', 'este', 'o', 'forță', 'pașnică,', 'pentru', 'că', 'nu', 'dă', 'porunci.'],
      correctAnswer: 'În primul rând, iubirea este o forță pașnică, pentru că nu dă porunci.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'iubirea', 'reprezintă', 'suprema', 'putere', 'pașnică,', 'respingând', 'orice', 'poruncă', 'autoritară.'],
      correctAnswer: 'În primul rând, iubirea reprezintă suprema putere pașnică, respingând orice poruncă autoritară.',
    },
  },
  'arg-puz-09': {
    basic: {
      puzzleTokens: ['În al doilea rând,', 'toamna', 'rece', 'arată', 'dorul', 'și', 'tristețea', 'din', 'inima', 'poetului.'],
      correctAnswer: 'În al doilea rând, toamna rece arată dorul și tristețea din inima poetului.',
    },
    advanced: {
      puzzleTokens: ['În al doilea rând,', 'decorul', 'autumnal', 'târziu', 'potențează', 'melancolia', 'și', 'singurătatea', 'eului', 'liric.'],
      correctAnswer: 'În al doilea rând, decorul autumnal târziu potențează melancolia și singurătatea eului liric.',
    },
  },
  'arg-puz-10': {
    basic: {
      puzzleTokens: ['În al treilea rând,', 'poetul', 'vede', 'iubita', 'mai', 'frumoasă', 'decât', 'orice', 'stea', 'din', 'cer.'],
      correctAnswer: 'În al treilea rând, poetul vede iubita mai frumoasă decât orice stea din cer.',
    },
    advanced: {
      puzzleTokens: ['În al treilea rând,', 'eul', 'liric', 'plasează', 'ființa', 'iubită', 'deasupra', 'tuturor', 'astrelor', 'cerului.'],
      correctAnswer: 'În al treilea rând, eul liric plasează ființa iubită deasupra tuturor astrelor cerului.',
    },
  },
  'arg-puz-11': {
    basic: {
      puzzleTokens: ['În primul rând,', 'Veronica', 'nu', 'vrea', 'minciuni', 'și', 'cere', 'adevărul', 'chiar', 'când', 'doare.'],
      correctAnswer: 'În primul rând, Veronica nu vrea minciuni și cere adevărul chiar când doare.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'Veronica', 'condamnă', 'ipocrizia,', 'optând', 'demn', 'pentru', 'adevăr', 'dincolo', 'de', 'suferință.'],
      correctAnswer: 'În primul rând, Veronica condamnă ipocrizia, optând demn pentru adevăr dincolo de suferință.',
    },
  },
  'arg-puz-12': {
    basic: {
      puzzleTokens: ['În al doilea rând,', 'teama', 'lui', 'Cristian', 'aduce', 'tristețe', 'atât', 'Ninei,', 'cât', 'și', 'Liei.'],
      correctAnswer: 'În al doilea rând, teama lui Cristian aduce tristețe atât Ninei, cât și Liei.',
    },
    advanced: {
      puzzleTokens: ['În al doilea rând,', 'indecizia', 'lui', 'Cristian', 'provoacă', 'suferință', 'profundă', 'atât', 'Ninei,', 'cât', 'și', 'Liei.'],
      correctAnswer: 'În al doilea rând, indecizia lui Cristian provoacă suferință profundă atât Ninei, cât și Liei.',
    },
  },
  'arg-puz-13': {
    basic: {
      puzzleTokens: ['În primul rând,', 'bilețelele', 'scrise', 'cu', 'drag', 'fac', 'pauza', 'de', 'școală', 'un', 'moment', 'special.'],
      correctAnswer: 'În primul rând, bilețelele scrise cu drag fac pauza de școală un moment special.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'însemnele', 'epistolare', 'conferă', 'întâlnirilor', 'cotidiene', 'o', 'dimensiune', 'solemnă', 'și', 'unică.'],
      correctAnswer: 'În primul rând, însemnele epistolare conferă întâlnirilor cotidiene o dimensiune solemnă și unică.',
    },
  },
  'arg-puz-14': {
    basic: {
      puzzleTokens: ['În al doilea rând,', 'și', 'cărțile', 'vechi', 'au', 'idei', 'bune', 'pentru', 'tinerii', 'de', 'astăzi.'],
      correctAnswer: 'În al doilea rând, și cărțile vechi au idei bune pentru tinerii de astăzi.',
    },
    advanced: {
      puzzleTokens: ['În al doilea rând,', 'până', 'și', 'volumele', 'mucegăite', 'radiază', 'idei', 'perene', 'pentru', 'cititorii', 'contemporani.'],
      correctAnswer: 'În al doilea rând, până și volumele mucegăite radiază idei perene pentru cititorii contemporani.',
    },
  },
  'arg-puz-15': {
    basic: {
      puzzleTokens: ['În primul rând,', 'tânărul', 'profesor', 'citește', 'cu', 'drag,', 'chiar', 'dacă', 'a', 'terminat', 'școala.'],
      correctAnswer: 'În primul rând, tânărul profesor citește cu drag, chiar dacă a terminat școala.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'tânărul', 'cărturar', 'citește', 'dezinteresat,', 'confirmând', 'că', 'studiul', 'depășește', 'diplomele.'],
      correctAnswer: 'În primul rând, tânărul cărturar citește dezinteresat, confirmând că studiul depășește diplomele.',
    },
  },
  'arg-puz-16': {
    basic: {
      puzzleTokens: ['În al doilea rând,', 'un', 'doctor', 'care', 'nu', 'mai', 'citește', 'rămâne', 'cu', 'idei', 'vechi.'],
      correctAnswer: 'În al doilea rând, un doctor care nu mai citește rămâne cu idei vechi.',
    },
    advanced: {
      puzzleTokens: ['În al doilea rând,', 'profesionistul', 'care', 'abandonează', 'lectura', 'cade', 'inevitabil', 'în', 'plafonare', 'științifică.'],
      correctAnswer: 'În al doilea rând, profesionistul care abandonează lectura cade inevitabil în plafonare științifică.',
    },
  },
  'arg-puz-17': {
    basic: {
      puzzleTokens: ['În al treilea rând,', 'cititul', 'ne', 'ajută', 'să', 'avem', 'discuții', 'frumoase', 'despre', 'cărți', 'și', 'viață.'],
      correctAnswer: 'În al treilea rând, cititul ne ajută să avem discuții frumoase despre cărți și viață.',
    },
    advanced: {
      puzzleTokens: ['În al treilea rând,', 'lectura', 'ne', 'îngăduie', 'să', 'articulăm', 'dialoguri', 'elevate', 'despre', 'idei', 'autentice.'],
      correctAnswer: 'În al treilea rând, lectura ne îngăduie să articulăm dialoguri elevate despre idei autentice.',
    },
  },
  'arg-puz-18': {
    basic: {
      puzzleTokens: ['În concluzie,', 'ideile', 'de', 'mai', 'sus', 'arată', 'că', 'cărțile', 'și', 'prietenii', 'ne', 'cresc', 'frumos.'],
      correctAnswer: 'În concluzie, ideile de mai sus arată că cărțile și prietenii ne cresc frumos.',
    },
    advanced: {
      puzzleTokens: ['În concluzie,', 'argumentele', 'formulate', 'confirmă', 'rolul', 'decisiv', 'al', 'lecturii', 'în', 'edificarea', 'caracterului.'],
      correctAnswer: 'În concluzie, argumentele formulate confirmă rolul decisiv al lecturii în edificarea caracterului.',
    },
  },
  'arg-puz-19': {
    basic: {
      puzzleTokens: ['În primul rând,', 'fiecare', 'om', 'trebuie', 'să', 'facă', 'fapte', 'bune', 'pentru', 'oamenii', 'din', 'jur.'],
      correctAnswer: 'În primul rând, fiecare om trebuie să facă fapte bune pentru oamenii din jur.',
    },
    advanced: {
      puzzleTokens: ['În primul rând,', 'fiecare', 'individ', 'are', 'imperativul', 'moral', 'de', 'a', 'lăsa', 'urme', 'luminoase', 'în', 'societate.'],
      correctAnswer: 'În primul rând, fiecare individ are imperativul moral de a lăsa urme luminoase în societate.',
    },
  },
  'arg-puz-20': {
    basic: {
      puzzleTokens: ['Deci', 'trebuie', 'să', 'iubim', 'familia', 'și', 'să', 'învățăm', 'lucruri', 'bune', 'toată', 'viața.'],
      correctAnswer: 'Deci trebuie să iubim familia și să învățăm lucruri bune toată viața.',
    },
    advanced: {
      puzzleTokens: ['Prin urmare,', 'se', 'cuvine', 'să', 'prețuim', 'familia', 'și', 'să', 'cultivăm', 'studiul', 'continuu.'],
      correctAnswer: 'Prin urmare, se cuvine să prețuim familia și să cultivăm studiul continuu.',
    },
  },

  // === Task 4.3: weak_vs_strong (arg-ws-01..20) ===
  'arg-ws-01': {
    basic: {
      options: [
        'În primul rând, Mama își arată grija ducându-l la un medic sever care a cerut pedepse zilnice acasă.',
        'În primul rând, Mama este grijulie și responsabilă, fiindcă îl duce la medic și apoi îi vorbește blând.',
        'În primul rând, Mama este un părinte bun, fiindcă toate mamele din lume își iubesc mereu copiii mici.',
      ],
      correctAnswer: 'În primul rând, Mama este grijulie și responsabilă, fiindcă îl duce la medic și apoi îi vorbește blând.',
    },
    advanced: {
      options: [
        'În primul rând, Mama își manifestă devotamentul conducându-l la un medic autoritar care a impus dojeni zilnice.',
        'În primul rând, Mama probează discernământ și iubire maternă, consultând medicul și vorbindu-i apoi cu blândețe.',
        'În primul rând, Mama confirmă statutul de părinte ideal, întrucât mamele iubitoare doresc invariabil binele copiilor.',
      ],
      correctAnswer: 'În primul rând, Mama probează discernământ și iubire maternă, consultând medicul și vorbindu-i apoi cu blândețe.',
    },
  },
  'arg-ws-02': {
    basic: {
      options: [
        'În al doilea rând, prietenii îl ajută să viseze frumos: făcând biserici din nisip, Lucian vrea să fie arhitect.',
        'În al doilea rând, prietenii sunt foarte buni pentru oricine, pentru că fără joacă în sat nimeni nu e vesel.',
        'În al doilea rând, colegii Vasile, Roman și Adam îl învață pe Lucian germană ca să ajungă profesor.',
      ],
      correctAnswer: 'În al doilea rând, prietenii îl ajută să viseze frumos: făcând biserici din nisip, Lucian vrea să fie arhitect.',
    },
    advanced: {
      options: [
        'În al doilea rând, tovarășii îi fertilizează fantezia creatoare: clădind biserici din nisip, băiatul își intuiește vocația de arhitect.',
        'În al doilea rând, prietenii din copilărie sunt indispensabili oricărei existențe, întrucât izolarea exclude fericirea.',
        'În al doilea rând, colegii Vasile, Roman și Adam îl inițiază în limba germană, pregătindu-l pentru cariera universitară.',
      ],
      correctAnswer: 'În al doilea rând, tovarășii îi fertilizează fantezia creatoare: clădind biserici din nisip, băiatul își intuiește vocația de arhitect.',
    },
  },
  'arg-ws-03': {
    basic: {
      options: [
        'În primul rând, textul arată că bătrâna îl laudă pe tânăr, deoarece fosta studentă citea și după nuntă.',
        'În primul rând, profesorul arată că cititul continuă și după școală, altfel rămâi cu idei greșite.',
        'În primul rând, cititul este bun pentru toată lumea, pentru că trebuie să citim cărți noi la orice vârstă.',
      ],
      correctAnswer: 'În primul rând, profesorul arată că cititul continuă și după școală, altfel rămâi cu idei greșite.',
    },
    advanced: {
      options: [
        'În primul rând, schița relevă aprecierea gazdei față de tânărul chiriaș, deoarece fosta studentă citea după nuntă.',
        'În primul rând, contrastul dintre profesor și medic demonstrează că diploma nu încheie educația, evitând stagnarea.',
        'În primul rând, lectura prezintă utilitate universală pentru umanitate, întrucât evoluția pretinde studiu continuu.',
      ],
      correctAnswer: 'În primul rând, contrastul dintre profesor și medic demonstrează că diploma nu încheie educația, evitând stagnarea.',
    },
  },
  'arg-ws-04': {
    basic: {
      options: [
        'În primul rând, poezia descrie primăvara veselă cu rândunele care vin, iar poetul uită de orice dor.',
        'În primul rând, iubirea adevărată este cel mai bun lucru în viață, fiindcă toți oamenii vor căldură în inimă.',
        'În primul rând, iubita aduce liniște și lumină în sufletul poetului, alungând tristețea («tu înseninezi...»).',
      ],
      correctAnswer: 'În primul rând, iubita aduce liniște și lumină în sufletul poetului, alungând tristețea («tu înseninezi...»).',
    },
    advanced: {
      options: [
        'În primul rând, poemul conturează un decor vernal optimist în care revenirea păsărilor risipește orice nostalgie.',
        'În primul rând, sentimentul autentic deține un rol fundamental, întrucât ființa umană aspiră spre frumos.',
        'În primul rând, în lirica eminesciană, prezența iubitei iradiază seninătate interioară («tu înseninezi mereu viața sufletului meu»).',
      ],
      correctAnswer: 'În primul rând, în lirica eminesciană, prezența iubitei iradiază seninătate interioară («tu înseninezi mereu viața sufletului meu»).',
    },
  },
  'arg-ws-05': {
    basic: {
      options: [
        'În al doilea rând, teama lui Cristian de a spune adevărul Ninei aduce suferință mare când apare Lia în parc.',
        'În al doilea rând, tăcerea lui Cristian este bună, pentru că nu vrea să se certe cu nimeni în parc.',
        'În al doilea rând, sinceritatea este o calitate foarte importantă în familie pentru pace și respect.',
      ],
      correctAnswer: 'În al doilea rând, teama lui Cristian de a spune adevărul Ninei aduce suferință mare când apare Lia în parc.',
    },
    advanced: {
      options: [
        'În al doilea rând, lașitatea afectivă a lui Cristian față de logodnică generează o umilință dureroasă la intervenția Liei.',
        'În al doilea rând, reținerea tăcută a lui Cristian este lăudabilă, protejând aparent echilibrul fragil dintre cele două.',
        'În al doilea rând, onestitatea constituie un pilon moral esențial în cuplu, garantând armonia conjugală.',
      ],
      correctAnswer: 'În al doilea rând, lașitatea afectivă a lui Cristian față de logodnică generează o umilință dureroasă la intervenția Liei.',
    },
  },
  'arg-ws-06': {
    basic: {
      options: [
        'În primul rând, imaginea «depozit cu dinamită» arată puterea mare a ideilor din cărți care ne schimbă mintea.',
        'În primul rând, poetul vede biblioteca ca o cameră părăsită unde cărțile vechi nu mai ajută pe nimeni.',
        'În primul rând, bibliotecile moderne sunt bune în orice oraș, fiindcă au multe manuale noi pentru școală.',
      ],
      correctAnswer: 'În primul rând, imaginea «depozit cu dinamită» arată puterea mare a ideilor din cărți care ne schimbă mintea.',
    },
    advanced: {
      options: [
        'În primul rând, metafora «depozit cu dinamită» subliniază forța spirituală de a transforma lucid conștiința cititorului.',
        'În primul rând, poetul asociază biblioteca cu o arhivă părăsită, lipsită de vitalitate sub pânzele de păianjen.',
        'În primul rând, bibliotecile publice devin instituții indispensabile comunităților prin colecțiile bogate de manuale.',
      ],
      correctAnswer: 'În primul rând, metafora «depozit cu dinamită» subliniază forța spirituală de a transforma lucid conștiința cititorului.',
    },
  },
  'arg-ws-07': {
    basic: {
      options: [
        'În al doilea rând, școala nouă trebuie să fie mai bună, pentru că educația este cheia spre un viitor bun.',
        'În al doilea rând, elevii de azi vor să rezolve probleme practice, așa că orele trebuie să fie moderne și active.',
        'În al doilea rând, tinerii Alpha vor să memoreze doar lecții pe de rost, fără ecrane și fără exerciții.',
      ],
      correctAnswer: 'În al doilea rând, elevii de azi vor să rezolve probleme practice, așa că orele trebuie să fie moderne și active.',
    },
    advanced: {
      options: [
        'În al doilea rând, sistemul educațional impune reforme permanente, întrucât educația determină succesul tinerilor.',
        'În al doilea rând, orientarea tinerilor spre deprinderi aplicative impune integrarea metodelor interactive și digitale la ore.',
        'În al doilea rând, preferința generației Alpha pentru memorarea mecanică solicită excluderea completă a practicii.',
      ],
      correctAnswer: 'În al doilea rând, orientarea tinerilor spre deprinderi aplicative impune integrarea metodelor interactive și digitale la ore.',
    },
  },
  'arg-ws-08': {
    basic: {
      options: [
        'În al treilea rând, iubirea rămâne cel mai frumos sentiment din viață, fără de care nimeni nu este fericit.',
        'În al treilea rând, poetul leagă cuvântul iubirii de «dulcele leagăn», arătând că ea dă grijă și căldură.',
        'În al treilea rând, versurile lui Vasile Romanciuc arată că iubirea conduce lumea prin legi și porunci dure.',
      ],
      correctAnswer: 'În al treilea rând, poetul leagă cuvântul iubirii de «dulcele leagăn», arătând că ea dă grijă și căldură.',
    },
    advanced: {
      options: [
        'În al treilea rând, dragostea rămâne sentimentul nobil fundamental, fără de care împlinirea umană este inaccesibilă.',
        'În al treilea rând, metafora «dulce leagăn pentru prunci» asociază limbajul iubirii cu protecția maternă și geneza vieții.',
        'În al treilea rând, poemul ilustrează faptul că iubirea instaurează ordinea lumii prin autoritate și porunci aspre.',
      ],
      correctAnswer: 'În al treilea rând, metafora «dulce leagăn pentru prunci» asociază limbajul iubirii cu protecția maternă și geneza vieții.',
    },
  },
  'arg-ws-09': {
    basic: {
      options: [
        'În primul rând, scrisorile vechi pe hârtie au dispărut azi, pentru că tinerii dau mesaje rapide pe telefon.',
        'În primul rând, scrisul este foarte bun la școală, fiindcă așa învățăm să scriem corect cuvintele românești.',
        'În primul rând, un bilețel scris de mână face întâlnirea foarte specială și păstrează vie emoția.',
      ],
      correctAnswer: 'În primul rând, un bilețel scris de mână face întâlnirea foarte specială și păstrează vie emoția.',
    },
    advanced: {
      options: [
        'În primul rând, corespondența clasică a dispărut treptat astăzi sub presiunea comunicării digitale instantanee.',
        'În primul rând, exercițiul redactării scrise are valoare didactică, consolidând competența ortografică a elevilor.',
        'În primul rând, un simplu însemn scris de mână sacralizează întâlnirea cotidiană și conservă intactă emoția peste ani.',
      ],
      correctAnswer: 'În primul rând, un simplu însemn scris de mână sacralizează întâlnirea cotidiană și conservă intactă emoția peste ani.',
    },
  },
  'arg-ws-10': {
    basic: {
      options: [
        'În al doilea rând, bârfa este un obicei urât în sat, pentru că nu este frumos să judeci vecinii fără dovezi.',
        'În al doilea rând, sătenii vorbeau rău pe nedrept de moșul Simion, neștiind că el voia doar să bucure casa.',
        'În al doilea rând, sătenii aveau dreptate să se supere pe moș, fiindcă el a vândut chiar dealul la Viena.',
      ],
      correctAnswer: 'În al doilea rând, sătenii vorbeau rău pe nedrept de moșul Simion, neștiind că el voia doar să bucure casa.',
    },
    advanced: {
      options: [
        'În al doilea rând, clevetirea constituie un viciu comunitar regretabil, afectând solidaritatea dintre vecini.',
        'În al doilea rând, comunitatea l-a calomniat nedrept pe moșul Simion, ignorând intenția lui sinceră de a-și bucura familia.',
        'În al doilea rând, reproșul sătenilor era întemeiat, deoarece moșul a înstrăinat într-adevăr «Coasta» pentru ceas.',
      ],
      correctAnswer: 'În al doilea rând, comunitatea l-a calomniat nedrept pe moșul Simion, ignorând intenția lui sinceră de a-și bucura familia.',
    },
  },
  'arg-ws-11': {
    basic: {
      options: [
        'În primul rând, când plângi și suferi mult, pe hârtie poți scrie mai calm ce simți, cum spune Veronica Micle.',
        'În primul rând, Veronica scrie la final că vrea să vorbească față în față, fiindcă scrisoarea nu arată durerea.',
        'În primul rând, orice scrisoare veche are nevoie la început de dată exactă și la final de semnătură clară.',
      ],
      correctAnswer: 'În primul rând, când plângi și suferi mult, pe hârtie poți scrie mai calm ce simți, cum spune Veronica Micle.',
    },
    advanced: {
      options: [
        'În primul rând, sub presiunea suferinței intense, scrisul oferă reculegere și evită blocajul emoțional mărturisit de Veronica.',
        'În primul rând, autoarea afirmă în post-scriptum că preferă confruntarea directă în locul mărturisirii epistolare.',
        'În primul rând, structura unei epistole clasice pretinde riguros datarea inițială și semnătura finală.',
      ],
      correctAnswer: 'În primul rând, sub presiunea suferinței intense, scrisul oferă reculegere și evită blocajul emoțional mărturisit de Veronica.',
    },
  },
  'arg-ws-12': {
    basic: {
      options: [
        'În al doilea rând, povestea arată că munca dă roade frumoase când ești ajutat de oameni buni («pe mâini bune»).',
        'În al doilea rând, colegii buni sunt foarte importanți în școală, pentru că tinerii au nevoie de prieteni.',
        'În al doilea rând, unchiul Nicanor îi dă nepotului un creion mare de colecție ca să deseneze după lecții.',
      ],
      correctAnswer: 'În al doilea rând, povestea arată că munca dă roade frumoase când ești ajutat de oameni buni («pe mâini bune»).',
    },
    advanced: {
      options: [
        'În al doilea rând, parabola reliefează faptul că talentul rodește deplin doar sub îndrumarea mentorilor integri («pe mâini bune»).',
        'În al doilea rând, cercul social al colegilor joacă un rol formativ important în viața cotidiană a oricărui adolescent.',
        'În al doilea rând, unchiul Nicanor îi oferă nepotului un creion decorativ, solicitându-i să deseneze exclusiv recreativ.',
      ],
      correctAnswer: 'În al doilea rând, parabola reliefează faptul că talentul rodește deplin doar sub îndrumarea mentorilor integri («pe mâini bune»).',
    },
  },
  'arg-ws-13': {
    basic: {
      options: [
        'În primul rând, neatenția servitorului cu oala fierbinte pe podea a adus o mare durere prin moartea Leliei.',
        'În primul rând, părinții trebuie să fie mereu foarte atenți acasă cu copiii mici, căci accidentele vin ușor.',
        'În primul rând, sora mai mare Letiția a vărsat din greșeală apa fierbinte lângă ușa casei și a rănit-o.',
      ],
      correctAnswer: 'În primul rând, neatenția servitorului cu oala fierbinte pe podea a adus o mare durere prin moartea Leliei.',
    },
    advanced: {
      options: [
        'În primul rând, imprudența servitorului care a abandonat vasul clocotit jos a provocat într-o clipă pierderea tragică a Leliei.',
        'În primul rând, vigilența parentală constantă rămâne esențială, întrucât accidentele casnice survin imprevizibil.',
        'În primul rând, neatenția surorii mai mari Letiția lângă pragul casei a declanșat tragedia fetiței.',
      ],
      correctAnswer: 'În primul rând, imprudența servitorului care a abandonat vasul clocotit jos a provocat într-o clipă pierderea tragică a Leliei.',
    },
  },
  'arg-ws-14': {
    basic: {
      options: [
        'În al treilea rând, mulți oameni cu diplome nu au cărți bune acasă și vorbesc numai clișee despre vreme.',
        'În al treilea rând, naratorul laudă rafturile pline cu cărți rare găsite în casele acestor doctori.',
        'În al treilea rând, diplomele de la școală nu mai ajută deloc azi, căci oamenii deștepți nu merg la facultate.',
      ],
      correctAnswer: 'În al treilea rând, mulți oameni cu diplome nu au cărți bune acasă și vorbesc numai clișee despre vreme.',
    },
    advanced: {
      options: [
        'În al treilea rând, naratorul sancționează ironic falsul prestigiu al «oamenilor cu titluri» lipsiți de cultură și reduși la clișee.',
        'În al treilea rând, autorul elogiază bibliotecile impresionante ale elitelor profesionale și dialogurile lor erudite.',
        'În al treilea rând, titlurile academice își pierd relevanța contemporană, cultura formându-se în afara studiilor.',
      ],
      correctAnswer: 'În al treilea rând, naratorul sancționează ironic falsul prestigiu al «oamenilor cu titluri» lipsiți de cultură și reduși la clișee.',
    },
  },
  'arg-ws-15': {
    basic: {
      options: [
        'În primul rând, băiatul a învățat să vorbească corect abia când a mers la școala mare din oraș cu profesori.',
        'În primul rând, dragostea de limbă vine la orice elev când citește multe cărți și învață cuvinte noi.',
        'În primul rând, încă mic, copilul a ascultat atent graiul curat al satului și a vorbit apoi fără greșeli.',
      ],
      correctAnswer: 'În primul rând, încă mic, copilul a ascultat atent graiul curat al satului și a vorbit apoi fără greșeli.',
    },
    advanced: {
      options: [
        'În primul rând, copilul și-a însușit exprimarea corectă abia ulterior frecventării școlii urbane și lecțiilor de gramatică.',
        'În primul rând, atașamentul față de limba maternă se formează prin lectură sistematică și studiu lexical.',
        'În primul rând, anterior rostirii, auzul fin al copilului a asimilat graiul curat sătesc, vorbind apoi fără trunchieri.',
      ],
      correctAnswer: 'În primul rând, anterior rostirii, auzul fin al copilului a asimilat graiul curat sătesc, vorbind apoi fără trunchieri.',
    },
  },
  'arg-ws-16': {
    basic: {
      options: [
        'În al doilea rând, adolescenții sunt foarte veseli vara la mare și înoată bine împreună cu prietenii lor.',
        'În al doilea rând, chiar dacă adultul așteaptă o greșeală, tinerii stau calmi și merg sigur pe valuri.',
        'În al doilea rând, bănuiala adultului devine adevărată repede, căci tinerii cad și pleacă de pe mare.',
      ],
      correctAnswer: 'În al doilea rând, chiar dacă adultul așteaptă o greșeală, tinerii stau calmi și merg sigur pe valuri.',
    },
    advanced: {
      options: [
        'În al doilea rând, adolescenții radiază vitalitate estivală, exersând înotul în compania tovarășilor de vacanță.',
        'În al doilea rând, sfidând scepticismul privitorului ce anticipează un «pas greșit», tinerii își păstrează echilibrul ferm pe valuri.',
        'În al doilea rând, temerile adultului de pe țărm se confirmă imediat, adolescenții abandonând înfruntarea valurilor.',
      ],
      correctAnswer: 'În al doilea rând, sfidând scepticismul privitorului ce anticipează un «pas greșit», tinerii își păstrează echilibrul ferm pe valuri.',
    },
  },
  'arg-ws-17': {
    basic: {
      options: [
        'În al treilea rând, Cristian a fost foarte curajos din prima zi și a rupt logodna cu Nina din timp.',
        'În al treilea rând, plecările dese ale Liei și întoarcerea ei târzie înainte de nuntă strică legătura lor.',
        'În al treilea rând, orice oameni trebuie să fie sinceri acasă, pentru că încrederea aduce mereu fericire.',
      ],
      correctAnswer: 'În al treilea rând, plecările dese ale Liei și întoarcerea ei târzie înainte de nuntă strică legătura lor.',
    },
    advanced: {
      options: [
        'În al treilea rând, Cristian a dovedit asumare exemplară încă de la început, eliberând-o pe Nina înaintea sosirii Liei.',
        'În al treilea rând, disparițiile arbitrare ale Liei și reapariția ei tardivă în pragul nunții compromit definitiv relația lor.',
        'În al treilea rând, dialogul sincer constituie fundamentul oricărui cuplu, generând stabilitate și încredere.',
      ],
      correctAnswer: 'În al treilea rând, disparițiile arbitrare ale Liei și reapariția ei tardivă în pragul nunții compromit definitiv relația lor.',
    },
  },
  'arg-ws-18': {
    basic: {
      options: [
        'În primul rând, casa din Lancrăm era mare și zgomotoasă, cu muzică vieneză cântată zilnic vecinilor.',
        'În primul rând, casa copilăriei rămâne mereu cel mai frumos loc din sufletul oricărui scriitor.',
        'În primul rând, ceasul vechi din salon îi trezea băiatului curiozitatea, așa că se furișa des să-l asculte.',
      ],
      correctAnswer: 'În primul rând, ceasul vechi din salon îi trezea băiatului curiozitatea, așa că se furișa des să-l asculte.',
    },
    advanced: {
      options: [
        'În primul rând, locuința din Lancrăm era un spațiu sonor unde familia organiza frecvent seri muzicale vieneze.',
        'În primul rând, căminul natal al copilăriei rămâne un reper afectiv universal în memoriile creatorilor.',
        'În primul rând, obiectele misterioase, precum orologiul vienez sub clopot de sticlă, îi hrăneau copilului fantezia făcându-l să se furișeze.',
      ],
      correctAnswer: 'În primul rând, obiectele misterioase, precum orologiul vienez sub clopot de sticlă, îi hrăneau copilului fantezia făcându-l să se furișeze.',
    },
  },
  'arg-ws-19': {
    basic: {
      options: [
        'În al doilea rând, fosta studentă arată că cine ia note mari la facultate citește cu drag toată viața.',
        'În al doilea rând, studenții trebuie să învețe mult la sesiune, pentru că examenele sunt foarte grele azi.',
        'În al doilea rând, studenta care citea cu aspirină până la nuntă arăta că citește doar de nevoie, fără drag.',
      ],
      correctAnswer: 'În al doilea rând, studenta care citea cu aspirină până la nuntă arăta că citește doar de nevoie, fără drag.',
    },
    advanced: {
      options: [
        'În al doilea rând, exemplul fostei studente confirmă că performanțele universitare garantează pasiunea perenă pentru lectură.',
        'În al doilea rând, pregătirea riguroasă în sesiune solicită un efort susținut, decisiv pentru cariera tinerilor.',
        'În al doilea rând, cazul fostei chiriașe care studia cu aspirină până la nuntă ilustrează cititul utilitar, lipsit de pasiune.',
      ],
      correctAnswer: 'În al doilea rând, cazul fostei chiriașe care studia cu aspirină până la nuntă ilustrează cititul utilitar, lipsit de pasiune.',
    },
  },
  'arg-ws-20': {
    basic: {
      options: [
        'În concluzie, cărțile sunt obiecte scumpe și bune, așa că fiecare școală trebuie să cumpere romane noi.',
        'În concluzie, cititul este util, ne învață lucruri noi și ne aduce bucurie mare, cum arată Dabija și Călinescu.',
        'În concluzie, cititul este bun numai la școală și facultate, iar adulții nu mai au nevoie de cărți.',
      ],
      correctAnswer: 'În concluzie, cititul este util, ne învață lucruri noi și ne aduce bucurie mare, cum arată Dabija și Călinescu.',
    },
    advanced: {
      options: [
        'În concluzie, cartea reprezintă un bun cultural prețios, impunând achiziția constantă de volume în bibliotecile școlare.',
        'În concluzie, lectura rămâne deopotrivă «de folos», prin rectificarea continuă a cunoașterii, și «frumoasă», prin bucuria spirituală evocată de Dabija și Călinescu.',
        'În concluzie, utilitatea lecturii se restrânge strict la anii de instrucție formală, maturitatea bazându-se pe practică.',
      ],
      correctAnswer: 'În concluzie, lectura rămâne deopotrivă «de folos», prin rectificarea continuă a cunoașterii, și «frumoasă», prin bucuria spirituală evocată de Dabija și Călinescu.',
    },
  },
};
