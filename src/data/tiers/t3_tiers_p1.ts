import type { CharacterExercise, HeroProfile } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type CharacterTierOverride = Partial<
  Pick<CharacterExercise, 'promptRu' | 'contextRo' | 'options' | 'puzzleTokens' | 'correctAnswer' | 'acceptedAnswers' | 'hintRu'>
>;

export type HeroTierOverride = Partial<Pick<HeroProfile, 'traits' | 'sampleSentenceRo'>>;

export const CHARACTER_TIERS_P1: Record<string, Partial<Record<VocabLevel, CharacterTierOverride>>> = {
  'ch-puz-01': {
    basic: {
      puzzleTokens: ['Lucian', 'este', 'un', 'băiat', 'tăcut,', 'bun', 'și', 'foarte', 'deștept.'],
      correctAnswer: 'Lucian este un băiat tăcut, bun și foarte deștept.',
    },
    advanced: {
      puzzleTokens: ['Lucian', 'este', 'un', 'copil', 'tăcut,', 'introspectiv', 'și', 'de', 'o', 'inteligență', 'aparte.'],
      correctAnswer: 'Lucian este un copil tăcut, introspectiv și de o inteligență aparte.',
    },
  },
  'ch-puz-02': {
    basic: {
      puzzleTokens: ['El', 'răspundea', 'la', 'întrebări', 'cu', 'ochi', 'clari,', 'vii', 'și', 'buni.'],
      correctAnswer: 'El răspundea la întrebări cu ochi clari, vii și buni.',
    },
    advanced: {
      puzzleTokens: ['El', 'răspundea', 'provocărilor', 'printr-o', 'privire', 'limpede,', 'vie', 'și', 'pătrunzătoare.'],
      correctAnswer: 'El răspundea provocărilor printr-o privire limpede, vie și pătrunzătoare.',
    },
  },
  'ch-puz-03': {
    basic: {
      puzzleTokens: ['Băiatul', 'timid', 'ținea', 'mâna', 'peste', 'ochi', 'când', 'a', 'vorbit', 'întâi.'],
      correctAnswer: 'Băiatul timid ținea mâna peste ochi când a vorbit întâi.',
    },
    advanced: {
      puzzleTokens: ['Copilul', 'sfios', 'își', 'apăra', 'ochii', 'cu', 'palma', 'în', 'pragul', 'primei', 'rostiri.'],
      correctAnswer: 'Copilul sfios își apăra ochii cu palma în pragul primei rostiri.',
    },
  },
  'ch-puz-04': {
    basic: {
      puzzleTokens: ['Copilul', 'visător', 'voia', 'să', 'facă', 'biserici', 'frumoase', 'și', 'să', 'fie', 'arhitect.'],
      correctAnswer: 'Copilul visător voia să facă biserici frumoase și să fie arhitect.',
    },
    advanced: {
      puzzleTokens: ['Copilul', 'vizionar', 'năzuia', 'să', 'devină', 'constructor', 'de', 'biserici,', 'adică', 'arhitect.'],
      correctAnswer: 'Copilul vizionar năzuia să devină constructor de biserici, adică arhitect.',
    },
  },
  'ch-puz-05': {
    basic: {
      puzzleTokens: ['Îl', 'plac', 'pe', 'Lucian', 'pentru', 'visurile', 'lui', 'și', 'grija', 'pentru', 'prieteni.'],
      correctAnswer: 'Îl plac pe Lucian pentru visurile lui și grija pentru prieteni.',
    },
    advanced: {
      puzzleTokens: ['Îl', 'admir', 'sincer', 'pe', 'Lucian', 'pentru', 'fantezia', 'creatoare', 'și', 'fidelitatea', 'amicală.'],
      correctAnswer: 'Îl admir sincer pe Lucian pentru fantezia creatoare și fidelitatea amicală.',
    },
  },
  'ch-puz-06': {
    basic: {
      puzzleTokens: ['Mama', 'este', 'o', 'femeie', 'bună,', 'harnică', 'și', 'foarte', 'atentă', 'cu', 'familia.'],
      correctAnswer: 'Mama este o femeie bună, harnică și foarte atentă cu familia.',
    },
    advanced: {
      puzzleTokens: ['Mama', 'întruchipează', 'o', 'femeie', 'grijulie,', 'tenace', 'și', 'necondiționat', 'devotată', 'familiei.'],
      correctAnswer: 'Mama întruchipează o femeie grijulie, tenace și necondiționat devotată familiei.',
    },
  },
  'ch-puz-07': {
    basic: {
      puzzleTokens: ['Ea', 'a', 'mers', 'cu', 'Lucian', 'la', 'doctor', 'din', 'mare', 'grijă.'],
      correctAnswer: 'Ea a mers cu Lucian la doctor din mare grijă.',
    },
    advanced: {
      puzzleTokens: ['Ea', 'l-a', 'condus', 'pe', 'Lucian', 'la', 'medic', 'mânată', 'de', 'neliniște', 'maternă.'],
      correctAnswer: 'Ea l-a condus pe Lucian la medic mânată de neliniște maternă.',
    },
  },
  'ch-puz-08': {
    basic: {
      puzzleTokens: ['Mama', 'l-a', 'rugat', 'cu', 'vorbă', 'blândă', 'să', 'înceapă', 'să', 'vorbească.'],
      correctAnswer: 'Mama l-a rugat cu vorbă blândă să înceapă să vorbească.',
    },
    advanced: {
      puzzleTokens: ['Mama', 'îl', 'călăuzea', 'cu', 'blândețe', 'tacticoasă', 'spre', 'universul', 'cuvântului.'],
      correctAnswer: 'Mama îl călăuzea cu blândețe tacticoasă spre universul cuvântului.',
    },
  },
  'ch-puz-09': {
    basic: {
      puzzleTokens: ['Ea', 'era', 'cel', 'mai', 'mare', 'ajutor', 'pentru', 'toată', 'casa', 'lor.'],
      correctAnswer: 'Ea era cel mai mare ajutor pentru toată casa lor.',
    },
    advanced: {
      puzzleTokens: ['Ea', 'reprezenta', 'axa', 'activă', 'în', 'jurul', 'căreia', 'se', 'ordonau', 'toate', 'rânduielile.'],
      correctAnswer: 'Ea reprezenta axa activă în jurul căreia se ordonau toate rânduielile.',
    },
  },
  'ch-puz-10': {
    basic: {
      puzzleTokens: ['Mama', 'avea', 'pentru', 'orice', 'zi', 'o', 'vorbă', 'bună', 'și', 'înțeleaptă.'],
      correctAnswer: 'Mama avea pentru orice zi o vorbă bună și înțeleaptă.',
    },
    advanced: {
      puzzleTokens: ['Mama', 'dispunea', 'pentru', 'toate', 'împrejurările', 'de', 'expresii', 'pline', 'de', 'sevă.'],
      correctAnswer: 'Mama dispunea pentru toate împrejurările de expresii pline de sevă.',
    },
  },
  'ch-puz-11': {
    basic: {
      puzzleTokens: ['Tata', 'era', 'un', 'om', 'deștept,', 'serios', 'și', 'iubitor', 'de', 'cărți.'],
      correctAnswer: 'Tata era un om deștept, serios și iubitor de cărți.',
    },
    advanced: {
      puzzleTokens: ['Tata', 'era', 'o', 'personalitate', 'lucidă,', 'exigentă', 'și', 'profund', 'pasionată', 'de', 'lectură.'],
      correctAnswer: 'Tata era o personalitate lucidă, exigentă și profund pasionată de lectură.',
    },
  },
  'ch-puz-12': {
    basic: {
      puzzleTokens: ['El', 'a', 'cumpărat', 'pentru', 'sat', 'mașini', 'noi', 'să', 'ajute', 'oamenii.'],
      correctAnswer: 'El a cumpărat pentru sat mașini noi să ajute oamenii.',
    },
    advanced: {
      puzzleTokens: ['El', 'a', 'introdus', 'în', 'comunitate', 'utilaje', 'menite', 'să', 'cruțe', 'puterile', 'sătenilor.'],
      correctAnswer: 'El a introdus în comunitate utilaje menite să cruțe puterile sătenilor.',
    },
  },
  'ch-puz-13': {
    basic: {
      puzzleTokens: ['Toată', 'ziua', 'el', 'citea', 'cărți', 'nemțești', 'până', 'târziu', 'noaptea.'],
      correctAnswer: 'Toată ziua el citea cărți nemțești până târziu noaptea.',
    },
    advanced: {
      puzzleTokens: ['Neîntrerupt,', 'tatăl', 'parcurgea', 'volume', 'germane', 'până', 'în', 'ceasurile', 'târzii', 'ale', 'nopții.'],
      correctAnswer: 'Neîntrerupt, tatăl parcurgea volume germane până în ceasurile târzii ale nopții.',
    },
  },
  'ch-puz-14': {
    basic: {
      puzzleTokens: ['Tata', 's-a', 'bucurat', 'mult', 'când', 'băiatul', 'a', 'spus', 'primul', '«r».'],
      correctAnswer: 'Tata s-a bucurat mult când băiatul a spus primul «r».',
    },
    advanced: {
      puzzleTokens: ['Tata', 'a', 'exclamat', 'cu', 'bucurie', 'solemnă', 'la', 'articularea', 'pură', 'a', 'lui', '«r».'],
      correctAnswer: 'Tata a exclamat cu bucurie solemnă la articularea pură a lui «r».',
    },
  },
  'ch-puz-15': {
    basic: {
      puzzleTokens: ['Lelia', 'era', 'o', 'fetiță', 'dulce,', 'veselă,', 'harnică', 'și', 'foarte', 'bună.'],
      correctAnswer: 'Lelia era o fetiță dulce, veselă, harnică și foarte bună.',
    },
    advanced: {
      puzzleTokens: ['Lelia', 'rămâne', 'o', 'făptură', 'dulce,', 'vioaie,', 'săritoare', 'și', 'de', 'o', 'rară', 'generozitate.'],
      correctAnswer: 'Lelia rămâne o făptură dulce, vioaie, săritoare și de o rară generozitate.',
    },
  },
  'ch-puz-16': {
    basic: {
      puzzleTokens: ['Cea', 'mai', 'mare', 'bucurie', 'pentru', 'ea', 'era', 'să', 'ajute', 'familia.'],
      correctAnswer: 'Cea mai mare bucurie pentru ea era să ajute familia.',
    },
    advanced: {
      puzzleTokens: ['Suprema', 'ei', 'desfătare', 'consta', 'în', 'a', 'oferi', 'ajutor', 'tuturor', 'celor', 'din', 'casă.'],
      correctAnswer: 'Suprema ei desfătare consta în a oferi ajutor tuturor celor din casă.',
    },
  },
  'ch-puz-17': {
    basic: {
      puzzleTokens: ['Chiar', 'când', 'o', 'durea', 'mult,', 'fetița', 'răspundea', 'cu', 'un', 'zâmbet', 'cald.'],
      correctAnswer: 'Chiar când o durea mult, fetița răspundea cu un zâmbet cald.',
    },
    advanced: {
      puzzleTokens: ['În', 'bunătatea', 'ei', 'îngerească,', 'copila', 'întâmpina', 'suferința', 'printr-un', 'surâs', 'senin.'],
      correctAnswer: 'În bunătatea ei îngerească, copila întâmpina suferința printr-un surâs senin.',
    },
  },
  'ch-puz-18': {
    basic: {
      puzzleTokens: ['Lia', 'este', 'o', 'fată', 'frumoasă,', 'mândră', 'și', 'foarte', 'sigură', 'pe', 'ea.'],
      correctAnswer: 'Lia este o fată frumoasă, mândră și foarte sigură pe ea.',
    },
    advanced: {
      puzzleTokens: ['Lia', 'întruchipează', 'o', 'prezență', 'enigmatică,', 'orgolioasă,', 'fascinantă', 'și', 'sigură', 'de', 'sine.'],
      correctAnswer: 'Lia întruchipează o prezență enigmatică, orgolioasă, fascinantă și sigură de sine.',
    },
  },
  'ch-puz-19': {
    basic: {
      puzzleTokens: ['Ea', 'pășește', 'calm', 'în', 'parc', 'și', 'vorbește', 'rece', 'cu', 'Nina.'],
      correctAnswer: 'Ea pășește calm în parc și vorbește rece cu Nina.',
    },
    advanced: {
      puzzleTokens: ['Ea', 'adoptă', 'o', 'mină', 'enigmatică', 'și', 'o', 'ironizează', 'tăios', 'pe', 'logodnica', 'Nina.'],
      correctAnswer: 'Ea adoptă o mină enigmatică și o ironizează tăios pe logodnica Nina.',
    },
  },
  'ch-puz-20': {
    basic: {
      puzzleTokens: ['Lia', 'crede', 'că', 'omul', 'iubește', 'cu', 'adevărat', 'numai', 'o', 'dată.'],
      correctAnswer: 'Lia crede că omul iubește cu adevărat numai o dată.',
    },
    advanced: {
      puzzleTokens: ['Lia', 'susține', 'convingerea', 'că', 'omul', 'trăiește', 'iubirea', 'absolută', 'o', 'unică', 'dată.'],
      correctAnswer: 'Lia susține convingerea că omul trăiește iubirea absolută o unică dată.',
    },
  },
  'ch-puz-21': {
    basic: {
      puzzleTokens: ['Cristian', 'este', 'un', 'bărbat', 'bun', 'și', 'îndrăgostit,', 'dar', 'cam', 'nehotărât.'],
      correctAnswer: 'Cristian este un bărbat bun și îndrăgostit, dar cam nehotărât.',
    },
    advanced: {
      puzzleTokens: ['Cristian', 'este', 'un', 'temperament', 'sensibil,', 'pasionat,', 'însă', 'șovăitor', 'în', 'asumarea', 'deciziei.'],
      correctAnswer: 'Cristian este un temperament sensibil, pasionat, însă șovăitor în asumarea deciziei.',
    },
  },
  'ch-puz-22': {
    basic: {
      puzzleTokens: ['El', 'nu', 'știe', 'ce', 'să', 'aleagă', 'între', 'promisiune', 'și', 'iubire.'],
      correctAnswer: 'El nu știe ce să aleagă între promisiune și iubire.',
    },
    advanced: {
      puzzleTokens: ['El', 'se', 'zbate', 'într-o', 'acută', 'dilemă', 'morală', 'între', 'datorie', 'și', 'pasiune.'],
      correctAnswer: 'El se zbate într-o acută dilemă morală între datorie și pasiune.',
    },
  },
  'ch-puz-23': {
    basic: {
      puzzleTokens: ['Nina', 'este', 'o', 'fată', 'cuminte,', 'sinceră,', 'calmă', 'și', 'foarte', 'bună.'],
      correctAnswer: 'Nina este o fată cuminte, sinceră, calmă și foarte bună.',
    },
    advanced: {
      puzzleTokens: ['Nina', 'este', 'o', 'logodnică', 'candidă,', 'devotată,', 'senină', 'și', 'lipsită', 'de', 'viclenie.'],
      correctAnswer: 'Nina este o logodnică candidă, devotată, senină și lipsită de viclenie.',
    },
  },
  'ch-puz-24': {
    basic: {
      puzzleTokens: ['Profesorul', 'este', 'un', 'tânăr', 'deștept,', 'modest,', 'calm', 'și', 'foarte', 'răbdător.'],
      correctAnswer: 'Profesorul este un tânăr deștept, modest, calm și foarte răbdător.',
    },
    advanced: {
      puzzleTokens: ['Profesorul', 'este', 'un', 'cărturar', 'erudit,', 'modest,', 'echilibrat', 'și', 'de', 'o', 'răbdare', 'exemplară.'],
      correctAnswer: 'Profesorul este un cărturar erudit, modest, echilibrat și de o răbdare exemplară.',
    },
  },
  'ch-puz-25': {
    basic: {
      puzzleTokens: ['După', 'examene,', 'el', 'citea', 'cu', 'plăcere', 'și', 'mergea', 'des', 'la', 'librării.'],
      correctAnswer: 'După examene, el citea cu plăcere și mergea des la librării.',
    },
    advanced: {
      puzzleTokens: ['Eliberat', 'de', 'corvoada', 'examenelor,', 'el', 'citea', 'dezinteresat', 'și', 'cutreiera', 'anticariatele.'],
      correctAnswer: 'Eliberat de corvoada examenelor, el citea dezinteresat și cutreiera anticariatele.',
    },
  },
  'ch-puz-26': {
    basic: {
      puzzleTokens: ['Tânărul', 'plătea', 'chiria', 'din', 'timp', 'și', 'ținea', 'camera', 'mereu', 'curată.'],
      correctAnswer: 'Tânărul plătea chiria din timp și ținea camera mereu curată.',
    },
    advanced: {
      puzzleTokens: ['Naratorul', 'achita', 'chiria', 'anticipat,', 'menținând', 'o', 'ordine', 'desăvârșită', 'în', 'odaie.'],
      correctAnswer: 'Naratorul achita chiria anticipat, menținând o ordine desăvârșită în odaie.',
    },
  },
  'ch-puz-27': {
    basic: {
      puzzleTokens: ['Bătrâna', 'este', 'bună', 'la', 'suflet,', 'dar', 'foarte', 'curioasă', 'și', 'bănuitoare.'],
      correctAnswer: 'Bătrâna este bună la suflet, dar foarte curioasă și bănuitoare.',
    },
    advanced: {
      puzzleTokens: ['Gazda', 'este', 'cumsecade,', 'însă', 'extrem', 'de', 'iscoditoare,', 'șireată', 'și', 'bănuitoare.'],
      correctAnswer: 'Gazda este cumsecade, însă extrem de iscoditoare, șireată și bănuitoare.',
    },
  },
  'ch-puz-28': {
    basic: {
      puzzleTokens: ['Ea', 'nu', 'înțelege', 'că', 'cărțile', 'aduc', 'bucurie', 'mare', 'oricărui', 'om.'],
      correctAnswer: 'Ea nu înțelege că cărțile aduc bucurie mare oricărui om.',
    },
    advanced: {
      puzzleTokens: ['Ea', 'nu', 'poate', 'concepe', 'că', 'lectura', 'constituie', 'o', 'desfătare', 'autentică', 'a', 'spiritului.'],
      correctAnswer: 'Ea nu poate concepe că lectura constituie o desfătare autentică a spiritului.',
    },
  },
  'ch-puz-29': {
    basic: {
      puzzleTokens: ['Unchiul', 'Nicanor', 'este', 'un', 'om', 'înțelept,', 'bun', 'și', 'un', 'bun', 'sfătuitor.'],
      correctAnswer: 'Unchiul Nicanor este un om înțelept, bun și un bun sfătuitor.',
    },
    advanced: {
      puzzleTokens: ['Unchiul', 'Nicanor', 'întruchipează', 'mentorul', 'înțelept,', 'mărinimos', 'și', 'dedicat', 'formării', 'morale.'],
      correctAnswer: 'Unchiul Nicanor întruchipează mentorul înțelept, mărinimos și dedicat formării morale.',
    },
  },
  'ch-puz-30': {
    basic: {
      puzzleTokens: ['Băiatul', 'de', '14', 'ani', 'este', 'romantic,', 'atent', 'și', 'foarte', 'emoționat.'],
      correctAnswer: 'Băiatul de 14 ani este romantic, atent și foarte emoționat.',
    },
    advanced: {
      puzzleTokens: ['Adolescentul', 'este', 'o', 'fire', 'romantică,', 'delicată', 'și', 'profund', 'receptivă', 'la', 'emoție.'],
      correctAnswer: 'Adolescentul este o fire romantică, delicată și profund receptivă la emoție.',
    },
  },

  // === Task 3.2: trait (ch-trt-01..25) ===
  'ch-trt-01': {
    basic: {
      options: ['cuminte, dar puțin timid', 'tăcut, dar ager și înțelegător', 'singur, dar foarte mândru', 'vorbăreț, dar cam grăbit'],
      correctAnswer: 'tăcut, dar ager și înțelegător',
    },
    advanced: {
      options: ['supus, însă naiv și indecis', 'taciturn, dar pătrunzător și perspicace', 'solitar, însă orgolios și inflexibil', 'locvace, dar superficial și pripit'],
      correctAnswer: 'taciturn, dar pătrunzător și perspicace',
    },
  },
  'ch-trt-02': {
    basic: {
      options: ['mândru și tăcut', 'vesel și glumeț', 'sfios și timid', 'rece și serios'],
      correctAnswer: 'sfios și timid',
    },
    advanced: {
      options: ['orgolios și distant', 'jovial și expansiv', 'sfios și pudic în exprimare', 'rezervat și impenetrabil'],
      correctAnswer: 'sfios și pudic în exprimare',
    },
  },
  'ch-trt-03': {
    basic: {
      options: ['calm și singur', 'rapid și neatent', 'rece și serios', 'creativ și pasionat'],
      correctAnswer: 'creativ și pasionat',
    },
    advanced: {
      options: ['contemplativ și solitar', 'impulsiv și neglijent', 'pragmatic și calculat', 'imaginativ și profund pasionat'],
      correctAnswer: 'imaginativ și profund pasionat',
    },
  },
  'ch-trt-04': {
    basic: {
      options: ['mândru și sigur', 'bănuitor și rece', 'calm și tăcut', 'sensibil și atașat de prieteni'],
      correctAnswer: 'sensibil și atașat de prieteni',
    },
    advanced: {
      options: ['orgolios și stăpân pe sine', 'suspicios și introspectiv', 'impasibil și echilibrat', 'hipersensibil și devotat afectiv'],
      correctAnswer: 'hipersensibil și devotat afectiv',
    },
  },
  'ch-trt-05': {
    basic: {
      options: ['timidă și lentă', 'mândră și severă', 'grijulie și atentă', 'dură și grăbită'],
      correctAnswer: 'grijulie și atentă',
    },
    advanced: {
      options: ['timorată și șovăitoare', 'orgolioasă și pretențioasă', 'vigilentă și profund responsabilă', 'inflexibilă și autoritară'],
      correctAnswer: 'vigilentă și profund responsabilă',
    },
  },
  'ch-trt-06': {
    basic: {
      options: ['tăcută și dură', 'blândă și răbdătoare', 'glumeață și grăbită', 'rece și directă'],
      correctAnswer: 'blândă și răbdătoare',
    },
    advanced: {
      options: ['reținută și austeră', 'îngăduitoare și de o răbdare tacticoasă', 'ironică și impulsivă', 'imperativă și rigidă'],
      correctAnswer: 'îngăduitoare și de o răbdare tacticoasă',
    },
  },
  'ch-trt-07': {
    basic: {
      options: ['bună și dedicată familiei', 'tăcută și retrasă', 'sensibilă, dar obosită', 'mândră și dornică de laude'],
      correctAnswer: 'bună și dedicată familiei',
    },
    advanced: {
      options: ['altruistă și necondiționat devotată familiei', 'discretă, însă detașată de casă', 'fragilă și lipsită de inițiativă', 'ambițioasă și dornică de afirmare'],
      correctAnswer: 'altruistă și necondiționat devotată familiei',
    },
  },
  'ch-trt-08': {
    basic: {
      options: ['vorbăreață și grăbită', 'rece și serioasă', 'înțeleaptă și pricepută la vorbă', 'tăcută și tristă'],
      correctAnswer: 'înțeleaptă și pricepută la vorbă',
    },
    advanced: {
      options: ['prolixă și expansivă', 'ceremonioasă și livrescă', 'pătrunsă de înțelepciune și expresivă', 'taciturnă și lipsită de vervă'],
      correctAnswer: 'pătrunsă de înțelepciune și expresivă',
    },
  },
  'ch-trt-09': {
    basic: {
      options: ['visător și leneș', 'temător și tăcut', 'sever și rece', 'harnic și modern'],
      correctAnswer: 'harnic și modern',
    },
    advanced: {
      options: ['contemplativ și lipsit de pragmatism', 'reticent și conservator', 'rigoros și suspicios', 'întreprinzător, novator și tenace'],
      correctAnswer: 'întreprinzător, novator și tenace',
    },
  },
  'ch-trt-10': {
    basic: {
      options: ['deștept și iubitor de cărți', 'obosit și leneș', 'atent doar la muncă', 'vesel și mereu cu musafiri'],
      correctAnswer: 'deștept și iubitor de cărți',
    },
    advanced: {
      options: ['erudit și neobosit cărturar', 'superficial și înclinat spre repaus', 'absorbit exclusiv de treburile agrare', 'sociabil și preocupat de oaspeți'],
      correctAnswer: 'erudit și neobosit cărturar',
    },
  },
  'ch-trt-11': {
    basic: {
      options: ['serios și rezervat', 'vesel și blând', 'indiferent acasă', 'rece și rău'],
      correctAnswer: 'serios și rezervat',
    },
    advanced: {
      options: ['auster în aparență și autoritar', 'efuziv și extrem de permisiv', 'detașat și indulgent', 'glaciar și lipsit de atașament'],
      correctAnswer: 'auster în aparență și autoritar',
    },
  },
  'ch-trt-12': {
    basic: {
      options: ['dulce, bună și harnică', 'timidă și tăcută', 'ascultătoare, dar rece', 'singură și tristă'],
      correctAnswer: 'dulce, bună și harnică',
    },
    advanced: {
      options: ['dulce, săritoare și de un altruism luminos', 'timorată și izolată în tăcere', 'supusă, însă calculată și rece', 'independentă și greu de mulțumit'],
      correctAnswer: 'dulce, săritoare și de un altruism luminos',
    },
  },
  'ch-trt-13': {
    basic: {
      options: ['încăpățânare și frică', 'mândrie de copil mic', 'bunătate rară și răbdare', 'dorință să fie lăudată'],
      correctAnswer: 'bunătate rară și răbdare',
    },
    advanced: {
      options: ['cerbicie și neîncredere', 'orgoliu pueril și teamă', 'blândețe îngerească și stoicism pur', 'vanitate și dorință de atenție'],
      correctAnswer: 'blândețe îngerească și stoicism pur',
    },
  },
  'ch-trt-14': {
    basic: {
      options: ['sinceră și deschisă', 'timidă și nesigură', 'grăbită și nervoasă', 'sigură pe ea și misterioasă'],
      correctAnswer: 'sigură pe ea și misterioasă',
    },
    advanced: {
      options: ['candidă, cordială și transparentă', 'stângace, emoționată și șovăielnică', 'precipitată și agitată', 'stăpână pe sine și enigmatică'],
      correctAnswer: 'stăpână pe sine și enigmatică',
    },
  },
  'ch-trt-15': {
    basic: {
      options: ['timidă și calmă', 'directă, mândră și tăioasă', 'rece și liniștită', 'bună și naivă'],
      correctAnswer: 'directă, mândră și tăioasă',
    },
    advanced: {
      options: ['pudică, ezitantă și prudentă', 'tranșantă, orgolioasă și provocatoare', 'impasibilă față de Cristian', 'mărinimoasă, naivă și conciliantă'],
      correctAnswer: 'tranșantă, orgolioasă și provocatoare',
    },
  },
  'ch-trt-16': {
    basic: {
      options: ['nehotărât și plin de emoții', 'curajos, ferm și sincer', 'calm și sigur pe el', 'supărat tare pe logodnică'],
      correctAnswer: 'nehotărât și plin de emoții',
    },
    advanced: {
      options: ['șovăitor și paralizat sufletește', 'ferm, tranșant și onest cu Nina', 'lucid, calculat și stăpân pe sine', 'indignat față de logodnică'],
      correctAnswer: 'șovăitor și paralizat sufletește',
    },
  },
  'ch-trt-17': {
    basic: {
      options: ['calm și dornic de pace', 'îndrăgostit și grăbit după ea', 'speriat de ceilalți', 'bucuros că totul s-a terminat'],
      correctAnswer: 'îndrăgostit și grăbit după ea',
    },
    advanced: {
      options: ['orgolios și dornic de reculegere', 'pătimaș, tulburat și impulsiv', 'temător de judecata anturajului', 'ușurat de încheierea confruntării'],
      correctAnswer: 'pătimaș, tulburat și impulsiv',
    },
  },
  'ch-trt-18': {
    basic: {
      options: ['rece și bănuitoare', 'sinceră, sensibilă și naivă', 'vicleană și prefăcută', 'mândră și sigură pe ea'],
      correctAnswer: 'sinceră, sensibilă și naivă',
    },
    advanced: {
      options: ['rezervată și suspicioasă', 'candidă, vulnerabilă și credulă', 'duplicitară și calculată', 'orgolioasă și sigură de sine'],
      correctAnswer: 'candidă, vulnerabilă și credulă',
    },
  },
  'ch-trt-19': {
    basic: {
      options: ['zgârcit și bănuitor', 'calm, corect și serios', 'mândru și tăcut', 'vorbăreț și vesel'],
      correctAnswer: 'calm, corect și serios',
    },
    advanced: {
      options: ['chibzuit, suspicios și distant', 'disciplinat, integru și responsabil', 'orgolios, pretențios și retras', 'expansiv și sociabil'],
      correctAnswer: 'disciplinat, integru și responsabil',
    },
  },
  'ch-trt-20': {
    basic: {
      options: ['speriat de examene', 'mereu grăbit pe stradă', 'iubitor de cărți și învățat', 'singur și fără prieteni'],
      correctAnswer: 'iubitor de cărți și învățat',
    },
    advanced: {
      options: ['anxios și obsedat de evaluări', 'conformist și precipitat', 'erudit și neîntrerupt pasionat de lectură', 'mizantrop și izolat'],
      correctAnswer: 'erudit și neîntrerupt pasionat de lectură',
    },
  },
  'ch-trt-21': {
    basic: {
      options: ['bun, calm și înțelegător', 'timid și speriat de gazdă', 'supărat și gata de plecare', 'rece și răutăcios cu ea'],
      correctAnswer: 'bun, calm și înțelegător',
    },
    advanced: {
      options: ['tolerant, lucid și plin de îngăduință', 'timorat de reproșurile gazdei', 'iritat și hotărât să plece', 'sarcastic și superior'],
      correctAnswer: 'tolerant, lucid și plin de îngăduință',
    },
  },
  'ch-trt-22': {
    basic: {
      options: ['calmă și tăcută în casă', 'curioasă, șireată și bănuitoare', 'tristă din cauza sănătății lui', 'rea și agresivă cu el'],
      correctAnswer: 'curioasă, șireată și bănuitoare',
    },
    advanced: {
      options: ['discretă, ponderată și taciturnă', 'iscoditoare, vicleană și suspicioasă', 'sincer alarmată de starea chiriașului', 'ostilă și lipsită de urbanitate'],
      correctAnswer: 'iscoditoare, vicleană și suspicioasă',
    },
  },
  'ch-trt-23': {
    basic: {
      options: ['iubitoare de cărți vechi', 'modernă și atentă la școală', 'practică, dar cu idei vechi', 'supărată pentru bani'],
      correctAnswer: 'practică, dar cu idei vechi',
    },
    advanced: {
      options: ['atașată de literatura religioasă', 'progresistă și orientată spre carieră', 'pragmatică, însă mărginită cultural', 'nemulțumită de întârzierile financiare'],
      correctAnswer: 'pragmatică, însă mărginită cultural',
    },
  },
  'ch-trt-24': {
    basic: {
      options: ['practic, dar fără răbdare', 'visător și tăcut', 'înțelept și un sfătuitor bun', 'mândru și dur cu nepotul'],
      correctAnswer: 'înțelept și un sfătuitor bun',
    },
    advanced: {
      options: ['pragmatic, dar lipsit de tact', 'nostalgic și solitar', 'înțelept și un autentic mentor moral', 'autoritar și distant'],
      correctAnswer: 'înțelept și un autentic mentor moral',
    },
  },
  'ch-trt-25': {
    basic: {
      options: ['timid și indiferent', 'glumeț și superficial', 'sensibil, romantic și sincer', 'calculat și rece'],
      correctAnswer: 'sensibil, romantic și sincer',
    },
    advanced: {
      options: ['timorat și apatic', 'frivol și superficial', 'sensibil, contemplativ și profund', 'rațional și calculat'],
      correctAnswer: 'sensibil, contemplativ și profund',
    },
  },
};
