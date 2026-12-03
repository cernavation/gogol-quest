import type { SynonymContextQuestion } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type ContextTierOverride = Partial<
  Pick<SynonymContextQuestion, 'sentenceRo' | 'options' | 'correctAnswer' | 'acceptedAnswers'>
>;

export const SYNONYM_CTX_TIERS: Record<string, Partial<Record<VocabLevel, ContextTierOverride>>> = {
  'scq-01': {
    basic: {
      sentenceRo: 'Până la patru ani viața mea a stat sub semnul unei [absențe] a cuvântului.',
      options: ['prezențe', 'tăceri', 'lipse', 'bucurii'],
      correctAnswer: 'lipse',
    },
    advanced: {
      sentenceRo: 'Începuturile mele stau sub semnul unei fabuloase [absențe] a cuvântului articulat.',
      options: ['carențe', 'tăceri', 'lipse', 'abundențe'],
      correctAnswer: 'lipse',
      acceptedAnswers: ['lipse', 'carențe', 'lipsă'],
    },
  },
  'scq-02': {
    basic: {
      sentenceRo: 'Eu nu spusesem nici [barem] cuvintele ușoare: Mamă și Tată.',
      options: ['exact', 'aproape', 'măcar', 'niciodată'],
      correctAnswer: 'măcar',
    },
    advanced: {
      sentenceRo: 'La aproape patru ani, nu pronunțasem nici [barem] cuvintele primordiale: Mamă și Tată.',
      options: ['întocmai', 'măcar', 'aproape', 'nicicând'],
      correctAnswer: 'măcar',
    },
  },
  'scq-03': {
    basic: {
      sentenceRo: 'Mama avea în inimă și [nădejdea] că medicul ne va ajuta.',
      options: ['dorința', 'așteptarea', 'teama', 'speranța'],
      correctAnswer: 'speranța',
    },
    advanced: {
      sentenceRo: 'Mama, cuprinsă de neliniște, era călăuzită totuși de [nădejdea] unei dezlegări liniștitoare.',
      options: ['dorința', 'presupunerea', 'îndoiala', 'speranța'],
      correctAnswer: 'speranța',
    },
  },
  'scq-04': {
    basic: {
      sentenceRo: 'Doctorul bun, prieten cu familia, mi-a pus mâna pe [creștet].',
      options: ['umăr', 'cap', 'gât', 'frunte'],
      correctAnswer: 'cap',
    },
    advanced: {
      sentenceRo: 'Medicul, un vechi prieten al casei, mi-a așezat palma liniștitoare pe [creștet].',
      options: ['tâmplă', 'cap', 'ceafă', 'frunte'],
      correctAnswer: 'cap',
    },
  },
  'scq-05': {
    basic: {
      sentenceRo: 'Numai [teribila] literă «r» era încă greu de spus pentru mine.',
      options: ['mica', 'cumplita', 'simpla', 'ciudata'],
      correctAnswer: 'cumplita',
    },
    advanced: {
      sentenceRo: 'Numai [teribila], buclucașa consoană «r» avea să-mi pună răbdarea la grea încercare.',
      options: ['neclara', 'cumplita', 'strania', 'inflexibila'],
      correctAnswer: 'cumplita',
    },
  },
  'scq-06': {
    basic: {
      sentenceRo: 'Acest moment [vrednic] de ținut minte a bucurat toată familia.',
      options: ['demn', 'simplu', 'bun', 'util'],
      correctAnswer: 'demn',
    },
    advanced: {
      sentenceRo: 'De acest eveniment [vrednic] de consemnat în cronica familiei s-a luat act solemn.',
      options: ['demn', 'oportun', 'capabil', 'benefic'],
      correctAnswer: 'demn',
    },
  },
  'scq-07': {
    basic: {
      sentenceRo: 'Lelia credea că bucătăria caldă este un loc sigur fără [primejdii].',
      options: ['temeri', 'pericole', 'piedici', 'greșeli'],
      correctAnswer: 'pericole',
    },
    advanced: {
      sentenceRo: 'Micuța Lelia considera bucătăria de vară un ostrov ocrotit, complet lipsit de [primejdii].',
      options: ['temeri', 'pericole', 'obstacole', 'scăpări'],
      correctAnswer: 'pericole',
    },
  },
  'scq-08': {
    basic: {
      sentenceRo: 'Fetița dulce răspundea durerii cu un [surâs] cald pe față.',
      options: ['zâmbet', 'strigăt', 'tremur', 'oftat'],
      correctAnswer: 'zâmbet',
    },
    advanced: {
      sentenceRo: 'În bunătatea ei îngerească, Lelia întâmpina suferința cu un [surâs] luminos și blând.',
      options: ['zâmbet', 'suspin', 'freamăt', 'geamăt'],
      correctAnswer: 'zâmbet',
    },
  },
  'scq-09': {
    basic: {
      sentenceRo: 'Mamă și Tată sunt cuvintele de [temelie] pentru orice copil.',
      options: ['bază', 'ajutor', 'preț', 'măsură'],
      correctAnswer: 'bază',
    },
    advanced: {
      sentenceRo: 'Acestea constituie cuvintele de [temelie] ale existenței noastre: Mamă și Tată.',
      options: ['bază', 'reazem', 'referință', 'etalon'],
      correctAnswer: 'bază',
    },
  },
  'scq-10': {
    basic: {
      sentenceRo: 'Începutul [graiului] meu clar s-a întâmplat aproape de patru ani.',
      options: ['scrisului', 'gândului', 'jocului', 'limbii'],
      correctAnswer: 'limbii',
    },
    advanced: {
      sentenceRo: 'Neobișnuita înființare a [graiului] meu articulat s-a produs la vârsta de patru ani.',
      options: ['scrisului', 'cugetului', 'glasului', 'limbii'],
      correctAnswer: 'limbii',
    },
  },
  'scq-11': {
    basic: {
      sentenceRo: 'Auzul meu era [totdeauna] bun și fără nicio problemă.',
      options: ['adesea', 'devreme', 'repede', 'permanent'],
      correctAnswer: 'permanent',
    },
    advanced: {
      sentenceRo: 'Urechea mea atentă se dovedea [totdeauna] fără scăderi în percepția vorbirii sătești.',
      options: ['frecvent', 'prematur', 'neobosit', 'permanent'],
      correctAnswer: 'permanent',
    },
  },
  'scq-12': {
    basic: {
      sentenceRo: 'Nu se auzea încă niciun semn al unei [rostiri] clare a cuvintelor.',
      options: ['citiri', 'pronunțări', 'gândiri', 'scrieri'],
      correctAnswer: 'pronunțări',
    },
    advanced: {
      sentenceRo: 'Tăcerea mea nu lăsa să se ghicească nici măcar schița unei [rostiri] articulate.',
      options: ['exprimări', 'pronunțări', 'intonații', 'redactări'],
      correctAnswer: 'pronunțări',
    },
  },
  'scq-13': {
    basic: {
      sentenceRo: 'Nici azi nu pot să [decid] ușor între cele două explicații.',
      options: ['aleg', 'ezit', 'hotărăsc', 'judec'],
      correctAnswer: 'hotărăsc',
    },
    advanced: {
      sentenceRo: 'Nici astăzi nu mă simt îndreptățit să [decid] categoric între acele explicații.',
      options: ['optez', 'șovăi', 'hotărăsc', 'arbitrez'],
      correctAnswer: 'hotărăsc',
    },
  },
  'scq-14': {
    basic: {
      sentenceRo: 'Cazul avea părți atât de [ciudate], încât părinții aveau griji.',
      options: ['confuze', 'stranii', 'grele', 'ascunse'],
      correctAnswer: 'stranii',
    },
    advanced: {
      sentenceRo: 'Acest caz singular prezenta aspecte atât de [ciudate], încât neliniștea maternă creștea.',
      options: ['echivoce', 'stranii', 'anevoioase', 'ermetice'],
      correctAnswer: 'stranii',
    },
  },
  'scq-15': {
    basic: {
      sentenceRo: 'Mama a încercat din nou să mă [ademenească] spre vorbire.',
      options: ['îndrume', 'atragă', 'ajute', 'lămurească'],
      correctAnswer: 'atragă',
    },
    advanced: {
      sentenceRo: 'Revenită de la oraș, Mama mai făcu o încercare tacticoasă să mă [ademenească] în sfera sunetului.',
      options: ['călăuzească', 'atragă', 'constrângă', 'convingă'],
      correctAnswer: 'atragă',
    },
  },
  'scq-16': {
    basic: {
      sentenceRo: 'Lelia a fost o [făptură] dulce, veselă și foarte harnică.',
      options: ['apariție', 'ființă', 'prezență', 'inimă'],
      correctAnswer: 'ființă',
    },
    advanced: {
      sentenceRo: 'Sora dispărută prematur fusese o [făptură] dulce, vioaie și nespus de frumușică.',
      options: ['apariție', 'ființă', 'prezență', 'siluetă'],
      correctAnswer: 'ființă',
    },
  },
  'scq-17': {
    basic: {
      sentenceRo: 'Am privit pe geam [înăuntru], să văd ce fac cei din casă.',
      options: ['în interior', 'afară', 'alături', 'departe'],
      correctAnswer: 'în interior',
    },
    advanced: {
      sentenceRo: 'Cu inima strânsă, m-am uitat pe un ochi de fereastră [înăuntru] spre a descifra scena.',
      options: ['în interior', 'în exterior', 'pe alături', 'în depărtare'],
      correctAnswer: 'în interior',
    },
  },
  'scq-18': {
    basic: {
      sentenceRo: 'M-am uitat pe geam să [iscodesc] dacă prietena Rafira a plecat.',
      options: ['cercetez', 'cred', 'aștept', 'chem'],
      correctAnswer: 'cercetez',
    },
    advanced: {
      sentenceRo: 'Am scrutat prin fereastră să [iscodesc] cu teamă dacă Rafira ne-a părăsit într-adevăr.',
      options: ['cercetez', 'presupun', 'aștept', 'intuiesc'],
      correctAnswer: 'cercetez',
    },
  },
  'scq-19': {
    basic: {
      sentenceRo: 'Gluma rea a lui Lionel m-a pus într-o mare [cumpănă].',
      options: ['teamă', 'încurcătură', 'primejdie', 'grabă'],
      correctAnswer: 'încurcătură',
    },
    advanced: {
      sentenceRo: 'Tentativa cruntă a lui Lionel de a mă pune în [cumpănă] mi-a provocat un fior rece.',
      options: ['neliniște', 'încurcătură', 'primejdie', 'șovăială'],
      correctAnswer: 'încurcătură',
    },
  },
  'scq-20': {
    basic: {
      sentenceRo: 'Această glumă a avut un efect [funest] și ne-a stricat prietenia.',
      options: ['trist', 'scurt', 'simplu', 'ciudat'],
      correctAnswer: 'trist',
    },
    advanced: {
      sentenceRo: 'Această farsă nepotrivită a avut darul [funest] de a stinge prietenia noastră sinceră.',
      options: ['trist', 'crud', 'tăios', 'straniu'],
      correctAnswer: 'trist',
    },
  },
  'scq-21': {
    basic: {
      sentenceRo: 'Credeam că sub scoarța copacului mare este [lăcașul] unui duh.',
      options: ['umbra', 'locuința', 'semnul', 'drumul'],
      correctAnswer: 'locuința',
    },
    advanced: {
      sentenceRo: 'Copil fiind, bănuiam sub scoarța castanului secular [lăcașul] tainic al unui duh.',
      options: ['umbra', 'locuința', 'pecetea', 'cărarea'],
      correctAnswer: 'locuința',
    },
  },
  'scq-22': {
    basic: {
      sentenceRo: 'În grădină creștea un castan mare ce [copleșea] toată casa.',
      options: ['ajuta', 'strângea', 'acoperea', 'uda'],
      correctAnswer: 'acoperea',
    },
    advanced: {
      sentenceRo: 'În grădiniță se înălța falnicul castan ce [copleșea] cu coroana lui întreaga gospodărie.',
      options: ['ocrotea', 'împrejmuia', 'acoperea', 'veghea'],
      correctAnswer: 'acoperea',
    },
  },
  'scq-23': {
    basic: {
      sentenceRo: 'Adesea mă [furișam] încet în cameră să ascult ceasul vechi.',
      options: ['opream', 'grăbeam', 'întorceam', 'strecuram'],
      correctAnswer: 'strecuram',
    },
    advanced: {
      sentenceRo: 'În tăcerea amiezii mă [furișam] pe furiș în salon spre a declanșa melodiile ceasului vienez.',
      options: ['opream', 'grăbeam', 'retrăgeam', 'strecuram'],
      correctAnswer: 'strecuram',
    },
  },
  'scq-24': {
    basic: {
      sentenceRo: 'Cu cincizeci de ani în urmă se [iscase] un proces mare între sat și oraș.',
      options: ['amânase', 'ivise', 'pierduse', 'uitase'],
      correctAnswer: 'ivise',
    },
    advanced: {
      sentenceRo: 'Cu o jumătate de veac în urmă se [iscase] un litigiu îndelungat între obștea satului și oraș.',
      options: ['amânase', 'ivise', 'curmase', 'prelungise'],
      correctAnswer: 'ivise',
    },
  },
  'scq-25': {
    basic: {
      sentenceRo: 'Tata era un gospodar bun, priceput și foarte [îndemânatic].',
      options: ['dibaci', 'vesel', 'stângaci', 'calm'],
      correctAnswer: 'dibaci',
    },
    advanced: {
      sentenceRo: 'În tinerețea sa harnică, Tata fusese un gospodar iscusit și deosebit de [îndemânatic].',
      options: ['dibaci', 'sârguincios', 'stângaci', 'chibzuit'],
      correctAnswer: 'dibaci',
    },
  },
  'scq-26': {
    basic: {
      sentenceRo: 'Camera bună se deschidea rar, numai când veneau [musafirii] de la oraș.',
      options: ['vecinii', 'prietenii', 'sătenii', 'oaspeții'],
      correctAnswer: 'oaspeții',
    },
    advanced: {
      sentenceRo: 'Salonul festiv se deschidea cu parcimonie, exclusiv pentru [musafirii] veniți de la oraș.',
      options: ['vecinii', 'cunoscuții', 'localnicii', 'oaspeții'],
      correctAnswer: 'oaspeții',
    },
  },
  'scq-27': {
    basic: {
      sentenceRo: 'Găseam prin curte unelte grele al căror [rost] nu îl știam.',
      options: ['chip', 'sens', 'preț', 'loc'],
      correctAnswer: 'sens',
    },
    advanced: {
      sentenceRo: 'Descopeream uimit prin șură angrenaje neobișnuite al căror [rost] tainic nu-l pătrundeam.',
      options: ['aspect', 'sens', 'valoare', 'statut'],
      correctAnswer: 'sens',
    },
  },
  'scq-28': {
    basic: {
      sentenceRo: 'Prin curte erau [risipite] peste tot piese vechi de mașini.',
      options: ['strânse', 'împrăștiate', 'ascunse', 'puse'],
      correctAnswer: 'împrăștiate',
    },
    advanced: {
      sentenceRo: 'Pretutindeni prin șură zăceau [risipite] vestigiile îndrăzneței aventuri tehnice a tatălui.',
      options: ['conservate', 'împrăștiate', 'tăinuite', 'rânduite'],
      correctAnswer: 'împrăștiate',
    },
  },
  'scq-29': {
    basic: {
      sentenceRo: 'Casa familiei din Lancrăm era o casă veche, destul de [masivă].',
      options: ['închisă', 'impunătoare', 'mică', 'veselă'],
      correctAnswer: 'impunătoare',
    },
    advanced: {
      sentenceRo: 'Locuința părintească din Lancrăm era o zidire veche și sobră, cu o înfățișare [masivă].',
      options: ['întunecată', 'impunătoare', 'arhaică', 'rezistentă'],
      correctAnswer: 'impunătoare',
    },
  },
  'scq-30': {
    basic: {
      sentenceRo: 'În fața casei erau două grădini mici [împrejmuite] cu gard de lemn.',
      options: ['curățate', 'despărțite', 'construite', 'îngrădite'],
      correctAnswer: 'îngrădite',
    },
    advanced: {
      sentenceRo: 'În fața casei se întindeau două grădinițe geometrice [împrejmuite] cu stâlpi solizi de zid.',
      options: ['ornate', 'delimitate', 'edificate', 'îngrădite'],
      correctAnswer: 'îngrădite',
    },
  },
  'scq-31': {
    basic: {
      sentenceRo: 'În grădină creștea un pin de sub care adunam în [permanență] ace căzute.',
      options: ['treptat', 'puțin', 'uneori', 'continuu'],
      correctAnswer: 'continuu',
    },
    advanced: {
      sentenceRo: 'Aici se ofilea în [permanență] un pin solitar, ale cărui ace uscate le culegeam zilnic.',
      options: ['progresiv', 'pasager', 'frecvent', 'continuu'],
      correctAnswer: 'continuu',
    },
  },
  'scq-32': {
    basic: {
      sentenceRo: 'Mama avea umerii puțin aplecați de muncă, fiind ușor [gârbovită].',
      options: ['adusă din spate', 'slabă și obosită', 'dreaptă ca bradul', 'tăcută și blândă'],
      correctAnswer: 'adusă din spate',
    },
    advanced: {
      sentenceRo: 'Portretul Mamei păstra o siluetă ușor [gârbovită] sub povara grijilor zilnice.',
      options: ['adusă din spate', 'fragilă și palidă', 'zveltă și dreaptă', 'taciturnă și blândă'],
      correctAnswer: 'adusă din spate',
    },
  },
  'scq-33': {
    basic: {
      sentenceRo: 'Mama [făcea uz] des de vorbe frumoase și foarte înțelepte.',
      options: ['se temea', 'se ferea', 'uita', 'se folosea'],
      correctAnswer: 'se folosea',
    },
    advanced: {
      sentenceRo: 'În orice împrejurare familială, Mama [făcea uz] de cuvinte plastice și pline de sevă.',
      options: ['se sfia', 'se ferea', 'se lipsea', 'se folosea'],
      correctAnswer: 'se folosea',
    },
  },
  'scq-34': {
    basic: {
      sentenceRo: 'Între prieteni nu este bine să ajungem la [gâlceavă], ci la pace.',
      options: ['ceartă', 'mândrie', 'răceală', 'tăcere'],
      correctAnswer: 'ceartă',
    },
    advanced: {
      sentenceRo: 'În dialogurile noastre nu trebuie să lunecăm spre [gâlceavă], ci să cultivăm consensul.',
      options: ['ceartă', 'orgoliu', 'detașare', 'muțenie'],
      correctAnswer: 'ceartă',
    },
  },
  'scq-35': {
    basic: {
      sentenceRo: 'Iubirea nu are cuvinte rele care ar putea striga [porunci].',
      options: ['îndemnuri', 'ordine', 'sfaturi', 'rugăminți'],
      correctAnswer: 'ordine',
    },
    advanced: {
      sentenceRo: 'În limba ta luminoasă lipsesc cuvintele autoritare ce ar putea striga [porunci].',
      options: ['îndemnuri', 'ordine', 'recomandări', 'implorări'],
      correctAnswer: 'ordine',
    },
  },
  'scq-36': {
    basic: {
      sentenceRo: 'Tu ești cea mai [pașnică] putere și aperi binele în lume.',
      options: ['tăcută', 'liniștită', 'blândă', 'tare'],
      correctAnswer: 'liniștită',
    },
    advanced: {
      sentenceRo: 'Ești consacrată drept cea mai [pașnică] putere ce veghează asupra omeniei lumii.',
      options: ['taciturnă', 'liniștită', 'duioasă', 'statornică'],
      correctAnswer: 'liniștită',
    },
  },
  'scq-37': {
    basic: {
      sentenceRo: '[Doar] la o vorbă caldă a ta steaua se întoarce pe cer.',
      options: ['Numai', 'Însă', 'Chiar', 'Totuși'],
      correctAnswer: 'Numai',
    },
    advanced: {
      sentenceRo: '[Doar] la o șoaptă tainică a ta, astrele căzute revin pe bolta cerească.',
      options: ['Numai', 'Însă', 'Chiar', 'Totuși'],
      correctAnswer: 'Numai',
    },
  },
  'scq-38': {
    basic: {
      sentenceRo: 'Uite, păsările [se duc] departe, iar frunzele cad din copac.',
      options: ['rămân', 'coboară', 'vin', 'pleacă'],
      correctAnswer: 'pleacă',
    },
    advanced: {
      sentenceRo: 'În decorul autumnal, rândunelele [se duc] spre zări calde, iar frunzele de nuc se scutură.',
      options: ['stăruie', 'coboară', 'zboară', 'pleacă'],
      correctAnswer: 'pleacă',
    },
  },
  'scq-39': {
    basic: {
      sentenceRo: 'Toamna târziu se pune [bruma] albă și rece peste câmpuri.',
      options: ['ceața', 'roua', 'chiciura', 'ploaia'],
      correctAnswer: 'chiciura',
    },
    advanced: {
      sentenceRo: 'În amurgul toamnei târzii se așază tăcut [bruma] argintie peste viile pustii.',
      options: ['ceața', 'roua', 'chiciura', 'negura'],
      correctAnswer: 'chiciura',
    },
  },
  'scq-40': {
    basic: {
      sentenceRo: 'Pentru că tu [înseninezi] mereu sufletul meu cu zâmbetul tău.',
      options: ['mângâi', 'ajuți', 'luminezi', 'încălzești'],
      correctAnswer: 'luminezi',
    },
    advanced: {
      sentenceRo: 'Căci prin prezența ta tu [înseninezi] necontenit viața sufletului meu.',
      options: ['alungi', 'ocrotești', 'luminezi', 'încălzești'],
      correctAnswer: 'luminezi',
    },
  },
  'scq-41': {
    basic: {
      sentenceRo: 'Vreau să [razim] încet capul meu obosit pe umărul tău.',
      options: ['aplec', 'sprijin', 'așez', 'odihnesc'],
      correctAnswer: 'sprijin',
    },
    advanced: {
      sentenceRo: 'Îngăduie-mi să [razim] cu duioșie fruntea obosită de sânul tău ocrotitor.',
      options: ['aplec', 'sprijin', 'aștern', 'odihnesc'],
      correctAnswer: 'sprijin',
    },
  },
  'scq-42': {
    basic: {
      sentenceRo: 'Vino din nou lângă mine, să te privesc cu mult [nesaț] și drag.',
      options: ['lăcomie', 'emoție', 'regret', 'uimire'],
      correctAnswer: 'lăcomie',
    },
    advanced: {
      sentenceRo: 'Reîntoarce-te în brațele mele, spre a-ți contempla chipul cu nesfârșit [nesaț].',
      options: ['lăcomie', 'emoție', 'regret', 'uimire'],
      correctAnswer: 'lăcomie',
    },
  },
  'scq-43': {
    basic: {
      sentenceRo: 'Cât de mult am [admirat] mereu poezia ta frumoasă!',
      options: ['prețuit', 'recitit', 'înțeles', 'păstrat'],
      correctAnswer: 'prețuit',
    },
    advanced: {
      sentenceRo: 'Cât am [admirat] cu venerație sinceră desăvârșita ta creație «Atât de fragedă»!',
      options: ['prețuit', 'aprofundat', 'descifrat', 'remarcat'],
      correctAnswer: 'prețuit',
    },
  },
  'scq-44': {
    basic: {
      sentenceRo: 'Trebuie să păstrezi acel sentiment [tainic] în inima ta.',
      options: ['sincer', 'misterios', 'adânc', 'liniștit'],
      correctAnswer: 'misterios',
    },
    advanced: {
      sentenceRo: 'Se cuvine să cultivi această venerație [tainic] în adâncul propriului tău suflet.',
      options: ['sincer', 'misterios', 'sacru', 'liniștit'],
      correctAnswer: 'misterios',
    },
  },
  'scq-45': {
    basic: {
      sentenceRo: 'Privești ființa dragă pe care o iubești și o [divinizezi] mult.',
      options: ['apreciezi', 'cunoști', 'adori', 'prețuiești'],
      correctAnswer: 'adori',
    },
    advanced: {
      sentenceRo: 'Te închini în fața propriei creațiuni ca înaintea ființei ideale pe care o [divinizezi].',
      options: ['apreciezi', 'contempli', 'adori', 'venerezi'],
      correctAnswer: 'adori',
    },
  },
  'scq-46': {
    basic: {
      sentenceRo: 'Te rog frumos să nu fii [ipocrit] cu mine nici măcar o clipă.',
      options: ['fățarnic', 'tăcut', 'rece', 'nesigur'],
      correctAnswer: 'fățarnic',
    },
    advanced: {
      sentenceRo: 'Îți solicit ferm să nu devii [ipocrit] față de sinceritatea mea absolută niciun moment.',
      options: ['fățarnic', 'reținut', 'distant', 'echivoc'],
      correctAnswer: 'fățarnic',
    },
  },
  'scq-47': {
    basic: {
      sentenceRo: 'Simt deja ce lucruri grele îmi aduce [soarta] în viață.',
      options: ['destinul', 'întâmplarea', 'lumea', 'vremea'],
      correctAnswer: 'destinul',
    },
    advanced: {
      sentenceRo: 'Întrevăd cu luciditate dureroasă toate încercările pe care mi le rezervă [soarta].',
      options: ['destinul', 'hazardul', 'conjunctura', 'vremelnicia'],
      correctAnswer: 'destinul',
    },
  },
  'scq-48': {
    basic: {
      sentenceRo: 'Am găsit într-o carte o [epistolă] veche trimisă poetului.',
      options: ['poveste', 'scrisoare', 'poză', 'notiță'],
      correctAnswer: 'scrisoare',
    },
    advanced: {
      sentenceRo: 'Am descoperit în fondul arhivistic o emoționantă [epistolă] adresată marelui poet.',
      options: ['cronică', 'scrisoare', 'adnotare', 'mărturie'],
      correctAnswer: 'scrisoare',
    },
  },
  'scq-49': {
    basic: {
      sentenceRo: 'Lia [conteni] brusc din mers și ne privi serios în parc.',
      options: ['se opri', 'alergă', 'se ascunse', 'veni'],
      correctAnswer: 'se opri',
    },
    advanced: {
      sentenceRo: 'Femeia enigmatică [conteni] brusc din mers, fixându-ne tăios cu privirea ei sigură.',
      options: ['se opri', 'acceleră', 'se retrase', 'avansa'],
      correctAnswer: 'se opri',
    },
  },
  'scq-50': {
    basic: {
      sentenceRo: 'Adevărul pe care ți-l voi [destăinui] nu îl vei uita niciodată.',
      options: ['explica', 'mărturisi', 'aminti', 'promite'],
      correctAnswer: 'mărturisi',
    },
    advanced: {
      sentenceRo: 'Taina pe care ți-o voi [destăinui] acum nu a cutezat nimeni să o rostească vreodată.',
      options: ['clarifica', 'mărturisi', 'evoca', 'garanta'],
      correctAnswer: 'mărturisi',
    },
  },
  'scq-51': {
    basic: {
      sentenceRo: 'Chiar și cea mai [plăpândă] gâză zboară sigur spre floarea ei.',
      options: ['blândă', 'mică', 'fragilă', 'calmă'],
      correctAnswer: 'fragilă',
    },
    advanced: {
      sentenceRo: 'Până și cea mai [plăpândă] vietate înaintează spre floarea ei cu o năzuință neînvinsă.',
      options: ['blândă', 'taciturnă', 'fragilă', 'senină'],
      correctAnswer: 'fragilă',
    },
  },
  'scq-52': {
    basic: {
      sentenceRo: 'Lucrul cel mai [tulburător] erau bilețelele date pe furiș în pauză.',
      options: ['misterios', 'important', 'emoționant', 'ciudat'],
      correctAnswer: 'emoționant',
    },
    advanced: {
      sentenceRo: 'Experiența cu ecoul cel mai [tulburător] rămânea ritualul discret al bilețelelor din liceu.',
      options: ['enigmatic', 'esențial', 'emoționant', 'insolit'],
      correctAnswer: 'emoționant',
    },
  },
  'scq-53': {
    basic: {
      sentenceRo: 'De [îndată ce] suna clopoțelul, ieșeam repede pe coridor.',
      options: ['imediat ce', 'înainte să', 'mereu când', 'după ce'],
      correctAnswer: 'imediat ce',
    },
    advanced: {
      sentenceRo: 'De [îndată ce] ora didactică lua sfârșit, destinele ni se intersectau automat pe coridor.',
      options: ['imediat ce', 'anterior', 'oricând', 'ulterior'],
      correctAnswer: 'imediat ce',
    },
  },
  'scq-54': {
    basic: {
      sentenceRo: 'Când lecția [se încheia], toți colegii ieșeau bucuroși afară.',
      options: ['se amâna', 'se termina', 'începea', 'continua'],
      correctAnswer: 'se termina',
    },
    advanced: {
      sentenceRo: 'De îndată ce cursul [se încheia], coridorul liceului devenea scena complicității noastre.',
      options: ['se suspenda', 'se termina', 'se prelungea', 'se relua'],
      correctAnswer: 'se termina',
    },
  },
  'scq-55': {
    basic: {
      sentenceRo: 'Aceste vorbe frumoase dădeau [solemnitate] unei pauze simple.',
      options: ['frumusețe', 'sinceritate', 'seriozitate', 'căldură'],
      correctAnswer: 'seriozitate',
    },
    advanced: {
      sentenceRo: 'Acel scurt însemn conferea o [solemnitate] neașteptată unui gest altminteri banal.',
      options: ['armonie', 'autenticitate', 'seriozitate', 'intensitate'],
      correctAnswer: 'seriozitate',
    },
  },
  'scq-56': {
    basic: {
      sentenceRo: 'Mă bucur mult după orice gând [deslușit] găsit într-o carte bună.',
      options: ['nou', 'adânc', 'clar', 'lung'],
      correctAnswer: 'clar',
    },
    advanced: {
      sentenceRo: 'Mă simt spiritualiceste îmbogățit de orice înțeles [deslușit] printre filele cărții.',
      options: ['inedit', 'profund', 'clar', 'redactat'],
      correctAnswer: 'clar',
    },
  },
  'scq-57': {
    basic: {
      sentenceRo: 'Din cărțile vechi iese o floare vie, [doldora] de putere și viață.',
      options: ['bogată', 'mândră', 'plină', 'veselă'],
      correctAnswer: 'plină',
    },
    advanced: {
      sentenceRo: 'Din tomurile vechi, atinse de timp, înflorește o energie vie, [doldora] de sevă spirituală.',
      options: ['abundentă', 'semeață', 'plină', 'fericită'],
      correctAnswer: 'plină',
    },
  },
  'scq-58': {
    basic: {
      sentenceRo: 'Intru într-o cameră liniștită de cărți cu un [licăr] slab de lumină.',
      options: ['zgomot', 'vânt', 'frig', 'sclipire'],
      correctAnswer: 'sclipire',
    },
    advanced: {
      sentenceRo: 'Pășesc cu emoție în camera cărților bătrâne, vegheată de un [licăr] discret.',
      options: ['tăcere', 'freamăt', 'umbră', 'sclipire'],
      correctAnswer: 'sclipire',
    },
  },
  'scq-59': {
    basic: {
      sentenceRo: 'Unele foi foarte vechi [se preschimbă] încet în praf fin.',
      options: ['se păstrează', 'se rup', 'se pierd', 'se transformă'],
      correctAnswer: 'se transformă',
    },
    advanced: {
      sentenceRo: 'Fraze ilustre ale trecutului [se preschimbă] treptat în pulbere fină peste alte rafturi.',
      options: ['se conservă', 'se destramă', 'se disipează', 'se transformă'],
      correctAnswer: 'se transformă',
    },
  },
  'scq-60': {
    basic: {
      sentenceRo: 'Unele cărți noi [se agită] ușor parcă vor să fie citite repede.',
      options: ['se ascund', 'cad', 'dorm', 'se neliniștesc'],
      correctAnswer: 'se neliniștesc',
    },
    advanced: {
      sentenceRo: 'Volume recente par că [se agită] nerăbdătoare pe polițele bibliotecii, chemându-și cititorii.',
      options: ['se ascund', 'se înclină', 'repauzează', 'se neliniștesc'],
      correctAnswer: 'se neliniștesc',
    },
  },
  'scq-61': {
    basic: {
      sentenceRo: 'În lumina [spălăcită] a serii se văd greu filele îngălbenite.',
      options: ['mică', 'ștearsă', 'rece', 'calmă'],
      correctAnswer: 'ștearsă',
    },
    advanced: {
      sentenceRo: 'În penumbra [spălăcită] a unei raze rătăcite se disting paginile vechi.',
      options: ['îngustă', 'ștearsă', 'răcoroasă', 'tăcută'],
      correctAnswer: 'ștearsă',
    },
  },
  'scq-62': {
    basic: {
      sentenceRo: 'Seara mergeam des prin oraș și [cutreieram] toate librăriile noi.',
      options: ['străbăteam', 'vedeam', 'căutam', 'întrebam'],
      correctAnswer: 'străbăteam',
    },
    advanced: {
      sentenceRo: 'La lăsarea serii părăseam odaia și [cutreieram] cu pasiune librăriile și anticariatele.',
      options: ['străbăteam', 'admiram', 'cercetam', 'chestionam'],
      correctAnswer: 'străbăteam',
    },
  },
  'scq-63': {
    basic: {
      sentenceRo: 'Vara, când afară era mare [arșiță], stăteam în casă și citeam.',
      options: ['ploaie', 'lumină', 'caniculă', 'liniște'],
      correctAnswer: 'caniculă',
    },
    advanced: {
      sentenceRo: 'În miezul verii, pe [arșiță] toridă, rămâneam retras în odaie absorbit de lectură.',
      options: ['zăpușeală', 'strălucire', 'caniculă', 'tihnă'],
      correctAnswer: 'caniculă',
    },
  },
  'scq-64': {
    basic: {
      sentenceRo: 'Bătrâna nu era supărată pe mine, ci foarte curioasă și [intrigată].',
      options: ['plictisită', 'contrariată', 'rușinată', 'veselă'],
      correctAnswer: 'contrariată',
    },
    advanced: {
      sentenceRo: 'În realitate, bătrâna gazdă nu era iritată, ci sincer [intrigată] de pasiunea mea neobosită.',
      options: ['plictisită', 'contrariată', 'intimidată', 'înduioșată'],
      correctAnswer: 'contrariată',
    },
  },
  'scq-65': {
    basic: {
      sentenceRo: 'De multe ori gazda voia să mă [descoase] cu întrebări despre viața mea.',
      options: ['iscodească', 'ajute', 'sfătuiască', 'lase'],
      correctAnswer: 'iscodească',
    },
    advanced: {
      sentenceRo: 'În repetate rânduri, bătrâna căuta șireată să mă [descoase] despre studiile și planurile mele.',
      options: ['iscodească', 'stimuleze', 'îndrume', 'descurajeze'],
      correctAnswer: 'iscodească',
    },
  },
  'scq-66': {
    basic: {
      sentenceRo: 'Apoi bătrâna iar m-a [sâcâit] toată ziua cu aceleași întrebări.',
      options: ['ajutat mult', 'bătut la cap', 'chemat la masă', 'lăsat în pace'],
      correctAnswer: 'bătut la cap',
    },
    advanced: {
      sentenceRo: 'Curând însă, gazda iscoditoare m-a [sâcâit] din nou cu îndemnurile ei utilitariste.',
      options: ['luat în derâdere', 'bătut la cap', 'evacuat din odaie', 'lăsat în tihnă'],
      correctAnswer: 'bătut la cap',
    },
  },
  'scq-67': {
    basic: {
      sentenceRo: 'Dacă spui ceva nou și ieși din aceste [clișee] banale, lumea se miră.',
      options: ['șabloane', 'întrebări', 'glume', 'povești'],
      correctAnswer: 'șabloane',
    },
    advanced: {
      sentenceRo: 'Orice tentativă intelectuală de a evada din aceste [clișee] cotidiene provoacă o uimire generală.',
      options: ['șabloane', 'interogații', 'anecdote', 'rememorări'],
      correctAnswer: 'șabloane',
    },
  },
  'scq-68': {
    basic: {
      sentenceRo: 'Oamenii vorbesc rar cu pasiune despre calitățile și [cusururile] unei cărți.',
      options: ['ideile', 'meritele', 'paginile', 'defectele'],
      correctAnswer: 'defectele',
    },
    advanced: {
      sentenceRo: 'Dezbaterile elevate despre virtuțile estetice și [cusururile] unui autor rămân rarisime.',
      options: ['tezisurile', 'meritele', 'operele', 'defectele'],
      correctAnswer: 'defectele',
    },
  },
  'scq-69': {
    basic: {
      sentenceRo: 'Un profesor leneș [perpetuează] idei vechi, chiar dacă știința le-a corectat.',
      options: ['uită repede', 'lasă deoparte', 'schimbă ușor', 'transmite mai departe'],
      correctAnswer: 'transmite mai departe',
    },
    advanced: {
      sentenceRo: 'Acel dascăl blazat [perpetuează] decenii la rând o eroare istorică demontată de cercetările recente.',
      options: ['elimină din curs', 'ignorează deliberat', 'revizuiește critic', 'transmite mai departe'],
      correctAnswer: 'transmite mai departe',
    },
  },
  'scq-70': {
    basic: {
      sentenceRo: 'Între timp, oamenii de știință au [rectificat] greșeala veche din manual.',
      options: ['căutat', 'corectat', 'citit', 'păstrat'],
      correctAnswer: 'corectat',
    },
    advanced: {
      sentenceRo: 'Cercetările istorice contemporane au [rectificat] între timp cronologia eronată a acelei epoci.',
      options: ['investigat', 'corectat', 'ratificat', 'menținut'],
      correctAnswer: 'corectat',
    },
  },
};
