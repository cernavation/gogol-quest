import type { VerbExercise } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type VerbTierOverride = Partial<
  Pick<
    VerbExercise,
    'verbGroup' | 'promptRu' | 'sentenceRo' | 'options' | 'puzzleTokens' | 'correctAnswer' | 'acceptedAnswers' | 'hintRu'
  >
>;

export const VERB_TIERS_P1: Record<string, Partial<Record<VocabLevel, VerbTierOverride>>> = {
  // === Task 2.1: fill (v-fill-01..30) ===
  'v-fill-01': {
    basic: {
      sentenceRo: 'Elevul ___ o poezie frumoasă de Lucian Blaga în clasă.',
    },
    advanced: {
      sentenceRo: 'Liceanul ___ expresiv poemul «Autoportret» de Lucian Blaga în cadrul simpozionului.',
    },
  },
  'v-fill-02': {
    basic: {
      sentenceRo: 'Când a intrat în clasă, noul profesor ___ tuturor elevilor.',
    },
    advanced: {
      sentenceRo: 'Pășind în amfiteatru, noul dascăl ___ cu urbanitate tuturor liceenilor.',
    },
  },
  'v-fill-03': {
    basic: {
      sentenceRo: 'La discuție, fiecare elev ___ părerea clar.',
    },
    advanced: {
      sentenceRo: 'În cadrul dezbaterii argumentate, fiecare licean ___ opinia cu luciditate.',
    },
  },
  'v-fill-04': {
    basic: {
      sentenceRo: 'Tânărul profesor ___ foarte bine cărțile lui Mihai Eminescu.',
    },
    advanced: {
      sentenceRo: 'Tânărul cărturar ___ în profunzime creația poetică a lui Mihai Eminescu.',
    },
  },
  'v-fill-05': {
    basic: {
      sentenceRo: 'Veronica Micle și Mihai Eminescu ___ la Viena când erau tineri.',
    },
    advanced: {
      sentenceRo: 'Veronica Micle și Mihai Eminescu ___ la Viena în anii efervescenți ai tinereții.',
    },
  },
  'v-fill-06': {
    basic: {
      sentenceRo: 'Un elev serios ___ mereu limitele și calitățile.',
    },
    advanced: {
      sentenceRo: 'Un adolescent lucid ___ temeinic atât vulnerabilitățile, cât și calitățile morale.',
    },
  },
  'v-fill-07': {
    basic: {
      sentenceRo: 'Bătrâna gazdă nu ___ de ce profesorul citește mereu.',
    },
    advanced: {
      sentenceRo: 'Gazda mărginită nu ___ nicidecum de ce intelectualul continuă să citească neobosit.',
    },
  },
  'v-fill-08': {
    basic: {
      sentenceRo: 'Lucian și prietenii din sat ___ foarte bine la joacă.',
    },
    advanced: {
      sentenceRo: 'Lucian și tovarășii săi din Lancrăm ___ admirabil în jocurile lor creative.',
    },
  },
  'v-fill-09': {
    basic: {
      sentenceRo: 'După discuția cu mama, băiatul ___ greșeala și a început să vorbească.',
    },
    advanced: {
      sentenceRo: 'Ulterior dialogului matern, copilul ___ reținerea nejustificată și a pășit spre cuvânt.',
    },
  },
  'v-fill-10': {
    basic: {
      sentenceRo: 'Elevul bun ___ cartea la bibliotecă la timp.',
    },
    advanced: {
      sentenceRo: 'Cititorul conștiincios ___ volumul împrumutat la bibliotecă în termenul stabilit.',
    },
  },
  'v-fill-11': {
    basic: {
      sentenceRo: 'Moșul Simion ___ de la Viena cu un ceas frumos de aur.',
    },
    advanced: {
      sentenceRo: 'Moșul Simion ___ de la Viena aducând un orologiu auriu sub clopot de sticlă.',
    },
  },
  'v-fill-12': {
    basic: {
      sentenceRo: 'Când Lia a venit, Cristian ___ privirea spre bancă.',
    },
    advanced: {
      sentenceRo: 'La apariția neașteptată a Liei, Cristian ___ privirea tulburat către bancă.',
    },
  },
  'v-fill-13': {
    basic: {
      sentenceRo: 'În poezia lui Romanciuc, iubirea ___ bunătatea și omenia lumii.',
    },
    advanced: {
      sentenceRo: 'În viziunea lirică a lui Vasile Romanciuc, iubirea ___ neîncetat omenia lumii.',
    },
  },
  'v-fill-14': {
    basic: {
      sentenceRo: 'Micul Lucian ___ de privirile străine punând mâna peste ochi.',
    },
    advanced: {
      sentenceRo: 'Copilul sfios ___ de privirile scrutătoare apărându-și fața sub streașina palmei.',
    },
  },
  'v-fill-15': {
    basic: {
      sentenceRo: 'Cristian nu a putut ___ demnitatea în fața Liei.',
    },
    advanced: {
      sentenceRo: 'Cristian nu a izbutit ___ demnitatea morală în fața ironiei tăioase a Liei.',
    },
  },
  'v-fill-16': {
    basic: {
      sentenceRo: 'Această poză veche îi ___ bunicului de anii copilăriei.',
    },
    advanced: {
      sentenceRo: 'Această fotografie îngălbenită îi ___ bunicului farmecul nostalgic al copilăriei.',
    },
  },
  'v-fill-17': {
    basic: {
      sentenceRo: 'În textul din manual ___ despre educația bună a tatălui.',
    },
    advanced: {
      sentenceRo: 'În studiul criticului ___ adesea despre erudiția și spiritul novator al tatălui.',
    },
  },
  'v-fill-18': {
    basic: {
      sentenceRo: 'Lucian Blaga ___ cu drag de strigătele prietenilor săi din sat.',
    },
    advanced: {
      sentenceRo: 'Lucian Blaga ___ cu duioșie nostalgică de glasurile tovarășilor săi din Lancrăm.',
    },
  },
  'v-fill-19': {
    basic: {
      sentenceRo: 'Profesoara ___ fișele de lectură pentru elevii ei.',
    },
    advanced: {
      sentenceRo: 'Profesoara ___ meticulos fișele de lectură analitică pentru liceenii clasei a X-a.',
    },
  },
  'v-fill-20': {
    basic: {
      sentenceRo: 'Elevul ___ atent în fiecare zi pentru testul de la școală.',
    },
    advanced: {
      sentenceRo: 'Adolescentul ___ conștiincios și sistematic pentru sesiunea semestrială.',
    },
  },
  'v-fill-21': {
    basic: {
      sentenceRo: 'Înainte de lecție, colega mea ___ discursul cu multă grijă.',
    },
    advanced: {
      sentenceRo: 'Anterior dezbaterii literare, colega mea ___ alocuțiunea cu rigurozitate.',
    },
  },
  'v-fill-22': {
    basic: {
      sentenceRo: 'Iosif Vulcan ___ numele poetului din Eminovici în Eminescu.',
    },
    advanced: {
      sentenceRo: 'Mentorul Iosif Vulcan ___ definitiv numele tânărului poet din Eminovici în Eminescu.',
    },
  },
  'v-fill-23': {
    basic: {
      sentenceRo: 'Peste ani, jocurile și visurile tinerilor ___.',
    },
    advanced: {
      sentenceRo: 'De-a lungul generațiilor succesive, preocupările și mentalitatea tinerilor ___.',
    },
  },
  'v-fill-24': {
    basic: {
      sentenceRo: 'Tânărul profesor nu ___ părerea despre citit, chiar dacă bătrâna vorbește mult.',
    },
    advanced: {
      sentenceRo: 'Protagonistul nu ___ convingerea despre valoarea lecturii, în pofida sâcâielilor gazdei.',
    },
  },
  'v-fill-25': {
    basic: {
      sentenceRo: 'Elevii buni nu ___ niciodată sfaturile bune de la profesori.',
    },
    advanced: {
      sentenceRo: 'Discipolii recunoscători nu ___ povețele înțelepte transmise de învățători.',
    },
  },
  'v-fill-26': {
    basic: {
      sentenceRo: 'Micul Lucian ___ la mama lui cu ochi clari și vii.',
    },
    advanced: {
      sentenceRo: 'Micuțul Lucian ___ la mama sa cu aceiași ochi limpezi, vii și înțelegători.',
    },
  },
  'v-fill-27': {
    basic: {
      sentenceRo: 'Din cauza grabei, elevul ___ fișa de lectură acasă.',
    },
    advanced: {
      sentenceRo: 'Copleșit de emoțiile probei, candidatul ___ fișa de lectură acasă.',
    },
  },
  'v-fill-28': {
    basic: {
      sentenceRo: 'Tata ___ pe raftul de sus cartea frumoasă de poezii.',
    },
    advanced: {
      sentenceRo: 'Tata ___ cu venerație în biblioteca casei volumul de versuri al lui Schiller.',
    },
  },
  'v-fill-29': {
    basic: {
      sentenceRo: 'Tot binele gândit de oameni ___ mereu în paginile cărților.',
    },
    advanced: {
      sentenceRo: 'Întregul tezaur al cugetării umane ___ intact în memoria scrisă a cărților.',
    },
  },
  'v-fill-30': {
    basic: {
      sentenceRo: 'Chiar dacă bătrâna întreba mult, profesorul ___ calmul și politețea.',
    },
    advanced: {
      sentenceRo: 'În pofida interogațiilor iscoditoare ale gazdei, profesorul ___ calmul și urbanitatea.',
    },
  },

  // === Task 2.2: puzzle (v-puz-01..30) ===
  'v-puz-01': {
    basic: {
      puzzleTokens: ['Profesoara', 'prezintă', 'azi', 'o', 'carte', 'foarte', 'bună.'],
      correctAnswer: 'Profesoara prezintă azi o carte foarte bună.',
    },
    advanced: {
      puzzleTokens: ['Profesoara', 'prezintă', 'analitic', 'un', 'fragment', 'ilustrativ', 'din', 'romanul', '«Lia».'],
      correctAnswer: 'Profesoara prezintă analitic un fragment ilustrativ din romanul «Lia».',
    },
  },
  'v-puz-02': {
    basic: {
      puzzleTokens: ['Băiatul', 'se', 'prezintă', 'politicos', 'în', 'fața', 'gazdei.'],
      correctAnswer: 'Băiatul se prezintă politicos în fața gazdei.',
    },
    advanced: {
      puzzleTokens: ['Tânărul', 'cărturar', 'se', 'prezintă', 'cu', 'modestie', 'exemplară', 'în', 'fața', 'gazdei.'],
      correctAnswer: 'Tânărul cărturar se prezintă cu modestie exemplară în fața gazdei.',
    },
  },
  'v-puz-03': {
    basic: {
      puzzleTokens: ['Fiecare', 'elev', 'își', 'prezintă', 'ideea', 'calm', 'la', 'oră.'],
      correctAnswer: 'Fiecare elev își prezintă ideea calm la oră.',
    },
    advanced: {
      puzzleTokens: ['Fiecare', 'licean', 'își', 'prezintă', 'argumentat', 'viziunea', 'în', 'atelierul', 'de', 'discuție.'],
      correctAnswer: 'Fiecare licean își prezintă argumentat viziunea în atelierul de discuție.',
    },
  },
  'v-puz-04': {
    basic: {
      puzzleTokens: ['Elevii', 'cunosc', 'viața', 'poetului', 'Lucian', 'Blaga.'],
      correctAnswer: 'Elevii cunosc viața poetului Lucian Blaga.',
    },
    advanced: {
      puzzleTokens: ['Liceenii', 'cunosc', 'temeinic', 'reperul', 'biografic', 'al', 'lui', 'Lucian', 'Blaga.'],
      correctAnswer: 'Liceenii cunosc temeinic reperul biografic al lui Lucian Blaga.',
    },
  },
  'v-puz-05': {
    basic: {
      puzzleTokens: ['Cristian', 'și', 'Lia', 's-au', 'cunoscut', 'într-un', 'magazin', 'mare.'],
      correctAnswer: 'Cristian și Lia s-au cunoscut într-un magazin mare.',
    },
    advanced: {
      puzzleTokens: ['Cristian', 'și', 'Lia', 's-au', 'cunoscut', 'întâmplător', 'într-un', 'magazin', 'din', 'oraș.'],
      correctAnswer: 'Cristian și Lia s-au cunoscut întâmplător într-un magazin din oraș.',
    },
  },
  'v-puz-06': {
    basic: {
      puzzleTokens: ['Un', 'elev', 'bun', 'își', 'cunoaște', 'regulile', 'la', 'bibliotecă.'],
      correctAnswer: 'Un elev bun își cunoaște regulile la bibliotecă.',
    },
    advanced: {
      puzzleTokens: ['Un', 'cititor', 'disciplinat', 'își', 'cunoaște', 'riguros', 'obligațiile', 'în', 'sala', 'de', 'lectură.'],
      correctAnswer: 'Un cititor disciplinat își cunoaște riguros obligațiile în sala de lectură.',
    },
  },
  'v-puz-07': {
    basic: {
      puzzleTokens: ['Copilul', 'înțelegea', 'toate', 'vorbele', 'calde', 'ale', 'mamei.'],
      correctAnswer: 'Copilul înțelegea toate vorbele calde ale mamei.',
    },
    advanced: {
      puzzleTokens: ['Copilul', 'tăcut', 'înțelegea', 'pătrunzător', 'întrebările', 'și', 'îndemnurile', 'mamei', 'sale.'],
      correctAnswer: 'Copilul tăcut înțelegea pătrunzător întrebările și îndemnurile mamei sale.',
    },
  },
  'v-puz-08': {
    basic: {
      puzzleTokens: ['Cei', 'trei', 'prieteni', 'se', 'înțelegeau', 'bine', 'la', 'joacă.'],
      correctAnswer: 'Cei trei prieteni se înțelegeau bine la joacă.',
    },
    advanced: {
      puzzleTokens: ['Cei', 'trei', 'tovarăși', 'se', 'înțelegeau', 'de', 'minune', 'clădind', 'biserici', 'din', 'nisip.'],
      correctAnswer: 'Cei trei tovarăși se înțelegeau de minune clădind biserici din nisip.',
    },
  },
  'v-puz-09': {
    basic: {
      puzzleTokens: ['Tata', 'își', 'înțelege', 'datoria', 'mare', 'față', 'de', 'familie.'],
      correctAnswer: 'Tata își înțelege datoria mare față de familie.',
    },
    advanced: {
      puzzleTokens: ['Tata', 'își', 'înțelege', 'profund', 'responsabilitatea', 'morală', 'de', 'preot', 'și', 'părinte.'],
      correctAnswer: 'Tata își înțelege profund responsabilitatea morală de preot și părinte.',
    },
  },
  'v-puz-10': {
    basic: {
      puzzleTokens: ['Bătrâna', 'întoarce', 'încet', 'pagina', 'cărții', 'vechi.'],
      correctAnswer: 'Bătrâna întoarce încet pagina cărții vechi.',
    },
    advanced: {
      puzzleTokens: ['Bătrâna', 'întoarce', 'cu', 'grijă', 'evlavioasă', 'pagina', 'volumului', 'îngălbenit.'],
      correctAnswer: 'Bătrâna întoarce cu grijă evlavioasă pagina volumului îngălbenit.',
    },
  },
  'v-puz-11': {
    basic: {
      puzzleTokens: ['Steaua', 'se', 'întoarce', 'pe', 'cer', 'la', 'glasul', 'iubirii.'],
      correctAnswer: 'Steaua se întoarce pe cer la glasul iubirii.',
    },
    advanced: {
      puzzleTokens: ['Steaua', 'căzută', 'se', 'întoarce', 'tainic', 'pe', 'boltă', 'la', 'șoapta', 'iubirii.'],
      correctAnswer: 'Steaua căzută se întoarce tainic pe boltă la șoapta iubirii.',
    },
  },
  'v-puz-12': {
    basic: {
      puzzleTokens: ['Mama', 'și-a', 'întors', 'privirea', 'caldă', 'spre', 'copilul', 'ei.'],
      correctAnswer: 'Mama și-a întors privirea caldă spre copilul ei.',
    },
    advanced: {
      puzzleTokens: ['Mama', 'și-a', 'întors', 'privirea', 'cu', 'duioșie', 'nemărginită', 'către', 'fiul', 'ei.'],
      correctAnswer: 'Mama și-a întors privirea cu duioșie nemărginită către fiul ei.',
    },
  },
  'v-puz-13': {
    basic: {
      puzzleTokens: ['Dragostea', 'apără', 'omenia', 'lumii', 'cu', 'flori', 'de', 'trandafir.'],
      correctAnswer: 'Dragostea apără omenia lumii cu flori de trandafir.',
    },
    advanced: {
      puzzleTokens: ['Dragostea', 'apără', 'neîntrerupt', 'omenia', 'lumii', 'cu', 'oastea', 'ei', 'de', 'trandafiri.'],
      correctAnswer: 'Dragostea apără neîntrerupt omenia lumii cu oastea ei de trandafiri.',
    },
  },
  'v-puz-14': {
    basic: {
      puzzleTokens: ['Copilul', 'timid', 'se', 'apăra', 'de', 'priviri', 'cu', 'mâna', 'lui.'],
      correctAnswer: 'Copilul timid se apăra de priviri cu mâna lui.',
    },
    advanced: {
      puzzleTokens: ['Copilul', 'sfios', 'se', 'apăra', 'de', 'privirile', 'scrutătoare', 'sub', 'palma', 'protectoare.'],
      correctAnswer: 'Copilul sfios se apăra de privirile scrutătoare sub palma protectoare.',
    },
  },
  'v-puz-15': {
    basic: {
      puzzleTokens: ['Profesorul', 'își', 'apără', 'dreptul', 'de', 'a', 'citi', 'cărți', 'zilnic.'],
      correctAnswer: 'Profesorul își apără dreptul de a citi cărți zilnic.',
    },
    advanced: {
      puzzleTokens: ['Intelectualul', 'își', 'apără', 'cu', 'demnitate', 'dreptul', 'de', 'a', 'citi', 'dezinteresat.'],
      correctAnswer: 'Intelectualul își apără cu demnitate dreptul de a citi dezinteresat.',
    },
  },
  'v-puz-16': {
    basic: {
      puzzleTokens: ['Poezia', 'lui', 'Eminescu', 'exprimă', 'dorul', 'mare', 'de', 'iubire.'],
      correctAnswer: 'Poezia lui Eminescu exprimă dorul mare de iubire.',
    },
    advanced: {
      puzzleTokens: ['Romanța', 'eminesciană', 'exprimă', 'melancolia', 'profundă', 'a', 'eului', 'îndrăgostit.'],
      correctAnswer: 'Romanța eminesciană exprimă melancolia profundă a eului îndrăgostit.',
    },
  },
  'v-puz-17': {
    basic: {
      puzzleTokens: ['Mama', 'Ana', 'se', 'exprima', 'mereu', 'prin', 'cuvinte', 'foarte', 'înțelepte.'],
      correctAnswer: 'Mama Ana se exprima mereu prin cuvinte foarte înțelepte.',
    },
    advanced: {
      puzzleTokens: ['Mama', 'Ana', 'se', 'exprima', 'pitoresc', 'prin', 'cugetări', 'plastice', 'și', 'pline', 'de', 'sevă.'],
      correctAnswer: 'Mama Ana se exprima pitoresc prin cugetări plastice și pline de sevă.',
    },
  },
  'v-puz-18': {
    basic: {
      puzzleTokens: ['Veronica', 'Micle', 'își', 'exprimă', 'sincer', 'respectul', 'în', 'scrisoare.'],
      correctAnswer: 'Veronica Micle își exprimă sincer respectul în scrisoare.',
    },
    advanced: {
      puzzleTokens: ['Veronica', 'Micle', 'își', 'exprimă', 'cu', 'noblețe', 'sentimentele', 'autentice', 'în', 'epistolă.'],
      correctAnswer: 'Veronica Micle își exprimă cu noblețe sentimentele autentice în epistolă.',
    },
  },
  'v-puz-19': {
    basic: {
      puzzleTokens: ['Ceasul', 'auriu', 'amintește', 'familiei', 'de', 'drumul', 'la', 'Viena.'],
      correctAnswer: 'Ceasul auriu amintește familiei de drumul la Viena.',
    },
    advanced: {
      puzzleTokens: ['Orologiul', 'auriu', 'amintește', 'neîncetat', 'familiei', 'de', 'călătoria', 'imperială', 'la', 'Viena.'],
      correctAnswer: 'Orologiul auriu amintește neîncetat familiei de călătoria imperială la Viena.',
    },
  },
  'v-puz-20': {
    basic: {
      puzzleTokens: ['În', 'primul', 'text', 'se', 'amintește', 'despre', 'tăcerea', 'copilului.'],
      correctAnswer: 'În primul text se amintește despre tăcerea copilului.',
    },
    advanced: {
      puzzleTokens: ['În', 'capitolul', 'inaugural', 'se', 'amintește', 'evocativ', 'despre', 'muțenia', 'copilului.'],
      correctAnswer: 'În capitolul inaugural se amintește evocativ despre muțenia copilului.',
    },
  },
  'v-puz-21': {
    basic: {
      puzzleTokens: ['Poetul', 'își', 'amintește', 'cu', 'drag', 'de', 'casa', 'părinților.'],
      correctAnswer: 'Poetul își amintește cu drag de casa părinților.',
    },
    advanced: {
      puzzleTokens: ['Memorialistul', 'își', 'amintește', 'cu', 'duioșie', 'nostalgică', 'de', 'căminul', 'părintesc.'],
      correctAnswer: 'Memorialistul își amintește cu duioșie nostalgică de căminul părintesc.',
    },
  },
  'v-puz-22': {
    basic: {
      puzzleTokens: ['Din', 'banca', 'lui,', 'băiatul', 'vedea', 'zâmbetul', 'cald', 'al', 'colegei.'],
      correctAnswer: 'Din banca lui, băiatul vedea zâmbetul cald al colegei.',
    },
    advanced: {
      puzzleTokens: ['Din', 'banca', 'sa,', 'adolescentul', 'contempla', 'vrăjit', 'chipul', 'luminos', 'al', 'colegei.'],
      correctAnswer: 'Din banca sa, adolescentul contempla vrăjit chipul luminos al colegei.',
    },
  },
  'v-puz-23': {
    basic: {
      puzzleTokens: ['Cei', 'doi', 'colegi', 'se', 'vedeau', 'mereu', 'în', 'pauză', 'pe', 'coridor.'],
      correctAnswer: 'Cei doi colegi se vedeau mereu în pauză pe coridor.',
    },
    advanced: {
      puzzleTokens: ['Cei', 'doi', 'tineri', 'se', 'vedeau', 'înfiorați', 'în', 'fiecare', 'pauză', 'pe', 'coridoarele', 'liceului.'],
      correctAnswer: 'Cei doi tineri se vedeau înfiorați în fiecare pauză pe coridoarele liceului.',
    },
  },
  'v-puz-24': {
    basic: {
      puzzleTokens: ['Tânărul', 'își', 'vede', 'de', 'citit', 'în', 'liniștea', 'camerei.'],
      correctAnswer: 'Tânărul își vede de citit în liniștea camerei.',
    },
    advanced: {
      puzzleTokens: ['Chiriașul', 'își', 'vede', 'nestingherit', 'de', 'lectură', 'în', 'tihna', 'odăii', 'sale.'],
      correctAnswer: 'Chiriașul își vede nestingherit de lectură în tihna odăii sale.',
    },
  },
  'v-puz-25': {
    basic: {
      puzzleTokens: ['Moșul', 'Simion', 'a', 'pierdut', 'procesul', 'pentru', 'dealul', 'satului.'],
      correctAnswer: 'Moșul Simion a pierdut procesul pentru dealul satului.',
    },
    advanced: {
      puzzleTokens: ['Bătrânul', 'Simion', 'a', 'pierdut', 'litigiul', 'patrimonial', 'pentru', 'dealul', 'comunal.'],
      correctAnswer: 'Bătrânul Simion a pierdut litigiul patrimonial pentru dealul comunal.',
    },
  },
  'v-puz-26': {
    basic: {
      puzzleTokens: ['Anii', 'copilăriei', 'nu', 'se', 'pierd', 'niciodată', 'din', 'inima', 'noastră.'],
      correctAnswer: 'Anii copilăriei nu se pierd niciodată din inima noastră.',
    },
    advanced: {
      puzzleTokens: ['Ecourile', 'acelei', 'tăceri', 'se', 'pierd', 'treptat', 'în', 'negura', 'vremii.'],
      correctAnswer: 'Ecourile acelei tăceri se pierd treptat în negura vremii.',
    },
  },
  'v-puz-27': {
    basic: {
      puzzleTokens: ['Tânărul', 'nu', 'și-a', 'pierdut', 'calmul', 'în', 'discuția', 'cu', 'gazda.'],
      correctAnswer: 'Tânărul nu și-a pierdut calmul în discuția cu gazda.',
    },
    advanced: {
      puzzleTokens: ['Naratorul', 'nu', 'și-a', 'pierdut', 'stăpânirea', 'de', 'sine', 'în', 'dialogul', 'cu', 'bătrâna.'],
      correctAnswer: 'Naratorul nu și-a pierdut stăpânirea de sine în dialogul cu bătrâna.',
    },
  },
  'v-puz-28': {
    basic: {
      puzzleTokens: ['Bătrâna', 'îl', 'întreba', 'mereu', 'pe', 'profesor', 'de', 'ce', 'citește.'],
      correctAnswer: 'Bătrâna îl întreba mereu pe profesor de ce citește.',
    },
    advanced: {
      puzzleTokens: ['Gazda', 'iscoditoare', 'îl', 'întreba', 'neîncetat', 'pe', 'cărturar', 'pentru', 'ce', 'studiază.'],
      correctAnswer: 'Gazda iscoditoare îl întreba neîncetat pe cărturar pentru ce studiază.',
    },
  },
  'v-puz-29': {
    basic: {
      puzzleTokens: ['Cristian', 'se', 'întreba', 'mirat', 'de', 'unde', 'o', 'știe', 'Lia', 'pe', 'Nina.'],
      correctAnswer: 'Cristian se întreba mirat de unde o știe Lia pe Nina.',
    },
    advanced: {
      puzzleTokens: ['Cristian', 'se', 'întreba', 'nedumerit', 'cum', 'de', 'îi', 'cunoaște', 'Lia', 'numele', 'Ninei.'],
      correctAnswer: 'Cristian se întreba nedumerit cum de îi cunoaște Lia numele Ninei.',
    },
  },
  'v-puz-30': {
    basic: {
      puzzleTokens: ['Tinerii', 'își', 'întreabă', 'bunicii', 'despre', 'cărțile', 'din', 'tinerețe.'],
      correctAnswer: 'Tinerii își întreabă bunicii despre cărțile din tinerețe.',
    },
    advanced: {
      puzzleTokens: ['Adolescenții', 'își', 'întreabă', 'cu', 'interes', 'bunicii', 'despre', 'aspirațiile', 'generației', 'lor.'],
      correctAnswer: 'Adolescenții își întreabă cu interes bunicii despre aspirațiile generației lor.',
    },
  },
};
