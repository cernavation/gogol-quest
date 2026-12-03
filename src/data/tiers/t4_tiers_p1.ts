import type { ArgumentExercise } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type ArgumentTierOverride = Partial<
  Pick<ArgumentExercise, 'miniTextRo' | 'thesisRo' | 'options' | 'correctOptions' | 'puzzleTokens' | 'correctAnswer'>
>;

export const ARGUMENT_TIERS_P1: Record<string, Partial<Record<VocabLevel, ArgumentTierOverride>>> = {
  'arg-sel-01': {
    basic: {
      thesisRo: 'Tăcerea micului Lucian nu arăta lipsă de minte sau inteligență.',
      options: [
        'În al doilea rând, băiatul a început să spună primele silabe abia la șapte ani, greșind des.',
        'În primul rând, privirea lui era foarte vie și arăta clar că înțelege toate întrebările.',
        'Pe de altă parte, părinții îi interziceau să vorbească acasă când tatăl citea cărți.',
        'Totodată, când a început să vorbească, a spus toate cuvintele curat și fără greșeli.',
        'De asemenea, doctorul a găsit un defect grav sub limbă și a cerut o operație rapidă.',
        'În plus, auzul lui era foarte bun și înțelegea imediat tot ce vorbeau oamenii din casă.',
      ],
      correctOptions: [
        'În primul rând, privirea lui era foarte vie și arăta clar că înțelege toate întrebările.',
        'În plus, auzul lui era foarte bun și înțelegea imediat tot ce vorbeau oamenii din casă.',
        'Totodată, când a început să vorbească, a spus toate cuvintele curat și fără greșeli.',
      ],
    },
    advanced: {
      thesisRo: 'Muțenia aparentă a copilului Lucian nu trăda nicidecum o deficiență intelectuală.',
      options: [
        'În al doilea rând, copilul a articulat primele silabe abia la vârsta de șapte ani, stâlcind frecvent cuvintele.',
        'În primul rând, lumina vie și pătrunzătoare a privirii sale răspundea inteligent la orice îndemn.',
        'Pe de altă parte, părinții îi impuneau tăcere absolută în casă pentru a nu tulbura lectura Tatălui.',
        'Totodată, odată declanșată vorbirea, băiatul a rostit cuvintele curat și integral, fără trunchieri sau stâlciri.',
        'De asemenea, medicul a diagnosticat o afecțiune severă sub limbă, recomandând o intervenție chirurgicală urgentă.',
        'În plus, auzul său de o finețe exemplară recepta impecabil sensul cuvintelor celor din preajmă.',
      ],
      correctOptions: [
        'În primul rând, lumina vie și pătrunzătoare a privirii sale răspundea inteligent la orice îndemn.',
        'În plus, auzul său de o finețe exemplară recepta impecabil sensul cuvintelor celor din preajmă.',
        'Totodată, odată declanșată vorbirea, băiatul a rostit cuvintele curat și integral, fără trunchieri sau stâlciri.',
      ],
    },
  },
  'arg-sel-02': {
    basic: {
      thesisRo: 'Mama a avut mare grijă și multă răbdare cu fiul ei.',
      options: [
        'În primul rând, ea a văzut cu grijă că băiatul tace și s-a îngrijorat pentru sănătatea lui.',
        'Pe de altă parte, ea a crezut că doar pedepsele grele îl pot face pe băiat să vorbească.',
        'Totodată, acasă ea l-a luat cu binișorul și i-a vorbit cald, ca unui copil mare.',
        'În al doilea rând, ea a mers cu el la oraș să îl vadă un doctor bun, prieten cu familia.',
        'De asemenea, după doctor, Mama l-a certat tare în fața familiei până când copilul a plâns.',
        'În plus, Mama l-a lăsat singur la oraș la doctor până va pronunța clar sunetul «r».',
      ],
      correctOptions: [
        'În primul rând, ea a văzut cu grijă că băiatul tace și s-a îngrijorat pentru sănătatea lui.',
        'În al doilea rând, ea a mers cu el la oraș să îl vadă un doctor bun, prieten cu familia.',
        'Totodată, acasă ea l-a luat cu binișorul și i-a vorbit cald, ca unui copil mare.',
      ],
    },
    advanced: {
      thesisRo: 'Mama a manifestat o grijă maternă exemplară și o răbdare plină de tact față de fiul ei.',
      options: [
        'În primul rând, a sesizat cu atenție tăcerea prelungită a copilului, manifestând o firească neliniște maternă.',
        'Pe de altă parte, a considerat că doar sancțiunile severe îi pot înfrânge fiului timiditatea acasă.',
        'Totodată, reveniți acasă, a ales să-l ia cu binișorul, apelând cu tact la demnitatea lui de copil mare.',
        'În al doilea rând, a acționat chibzuit, conducându-l la oraș pentru evaluarea atentă a unui medic de încredere.',
        'De asemenea, ulterior consultației, Mama l-a mustrat categoric în fața familiei până la cedare.',
        'În plus, Mama a decis internarea prelungită la oraș până la articularea pură a consoanei «r».',
      ],
      correctOptions: [
        'În primul rând, a sesizat cu atenție tăcerea prelungită a copilului, manifestând o firească neliniște maternă.',
        'În al doilea rând, a acționat chibzuit, conducându-l la oraș pentru evaluarea atentă a unui medic de încredere.',
        'Totodată, reveniți acasă, a ales să-l ia cu binișorul, apelând cu tact la demnitatea lui de copil mare.',
      ],
    },
  },
  'arg-sel-03': {
    basic: {
      thesisRo: 'Prietenia din copilărie i-a adus lui Lucian multă bucurie și idei frumoase.',
      options: [
        'De asemenea, cei trei colegi l-au convins pe Lucian să lase joaca și să citească germană.',
        'Pe de altă parte, Vasile și Roman erau mai mari decât Lionel și veneau rar doar iarna.',
        'În al doilea rând, împreună construiau în nisip biserici și case cu multă imaginație.',
        'Totodată, colegii nu se jucau cu Lucian din cauza mândriei lui și fugeau la moșul Simion.',
        'În plus, jocurile acestea frumoase i-au dat copilului dorința de a deveni mare arhitect.',
        'În primul rând, prietenii lui îl strigau în fiecare dimineață la poartă cu drag.',
      ],
      correctOptions: [
        'În primul rând, prietenii lui îl strigau în fiecare dimineață la poartă cu drag.',
        'În al doilea rând, împreună construiau în nisip biserici și case cu multă imaginație.',
        'În plus, jocurile acestea frumoase i-au dat copilului dorința de a deveni mare arhitect.',
      ],
    },
    advanced: {
      thesisRo: 'Prietenia din anii copilăriei a constituit o sursă esențială de bucurie și elan creator pentru Lucian.',
      options: [
        'De asemenea, cei trei tovarăși l-au determinat pe Lucian să abandoneze jocurile pentru studiul limbii germane.',
        'Pe de altă parte, Vasile și Roman depășeau vârsta fratelui Lionel și apăreau exclusiv în sezonul hibernal.',
        'În al doilea rând, prin construcțiile ingenioase din nisip, copilul și-a exersat fantezia arhitecturală.',
        'Totodată, tovarășii îl ocoleau frecvent din pricina orgoliului său, preferând compania moșului Simion.',
        'În plus, această complicitate creatoare i-a trezit băiatului primul ideal existențial: vocația de arhitect.',
        'În primul rând, prietenii din Lancrăm îi exprimau zilnic un atașament sincer, strigându-l cu dor din curte.',
      ],
      correctOptions: [
        'În primul rând, prietenii din Lancrăm îi exprimau zilnic un atașament sincer, strigându-l cu dor din curte.',
        'În al doilea rând, prin construcțiile ingenioase din nisip, copilul și-a exersat fantezia arhitecturală.',
        'În plus, această complicitate creatoare i-a trezit băiatului primul ideal existențial: vocația de arhitect.',
      ],
    },
  },
  'arg-sel-04': {
    basic: {
      thesisRo: 'Generația Alpha învață altfel decât părinții și bunicii ei.',
      options: [
        'De asemenea, copiii Alpha stau sub o oră pe telefon și nu deschid niciun site modern.',
        'Pe de altă parte, elevii Alpha nu vor să vorbească cu adulții și nu se gândesc la meserii.',
        'În plus, pun foarte des întrebări curioase și vor lecții moderne și interesante.',
        'Totodată, acești elevi preferă să învețe lecțiile pe de rost fără să gândească practic.',
        'În primul rând, tinerii Alpha folosesc zilnic calculatorul și caută singuri informații noi.',
        'În al doilea rând, ei preferă exerciții practice ca să înțeleagă «cum și de ce» merg lucrurile.',
      ],
      correctOptions: [
        'În primul rând, tinerii Alpha folosesc zilnic calculatorul și caută singuri informații noi.',
        'În al doilea rând, ei preferă exerciții practice ca să înțeleagă «cum și de ce» merg lucrurile.',
        'În plus, pun foarte des întrebări curioase și vor lecții moderne și interesante.',
      ],
    },
    advanced: {
      thesisRo: 'Generația Alpha manifestă o paradigmă de învățare distinctă față de generațiile precedente.',
      options: [
        'De asemenea, reprezentanții generației Alpha limitează expunerea la ecrane sub o oră și evită inovațiile.',
        'Pe de altă parte, cercetările conchid că elevii Alpha resping dialogul cu adulții și sunt indiferenți la carieră.',
        'În plus, curiozitatea lor accentuată îi determină să formuleze întrebări și să adopte metode interactive.',
        'Totodată, studiile demonstrează preferința lor clară pentru memorarea mecanică în detrimentul deprinderilor.',
        'În primul rând, nativii Alpha integrează fluent tehnologia digitală și selectează autonom informații relevante.',
        'În al doilea rând, aceștia prioritizează formarea de deprinderi aplicative («cum și de ce»), evitând simpla reproducere.',
      ],
      correctOptions: [
        'În primul rând, nativii Alpha integrează fluent tehnologia digitală și selectează autonom informații relevante.',
        'În al doilea rând, aceștia prioritizează formarea de deprinderi aplicative («cum și de ce»), evitând simpla reproducere.',
        'În plus, curiozitatea lor accentuată îi determină să formuleze întrebări și să adopte metode interactive.',
      ],
    },
  },
  'arg-sel-05': {
    basic: {
      thesisRo: 'Tatăl lui Lucian era și un gospodar harnic, și un om foarte citit.',
      options: [
        'Pe de altă parte, tatăl nu avea grijă deloc de gospodărie și nu ajuta oamenii din sat.',
        'În primul rând, el a adus în sat primele mașini agricole noi ca să ușureze munca.',
        'De asemenea, a interzis familiei să citească din Schiller, zicând că cărțile sunt inutile.',
        'În al doilea rând, a vândut toate cărțile lui nemțești ca să cumpere ceasul din salon.',
        'În plus, citea zilnic cărți nemțești până la ora două noaptea pentru cultura lui.',
        'Totodată, i-a învățat pe țăranii din Lancrăm cum să lucreze corect cu mașina nouă.',
      ],
      correctOptions: [
        'În primul rând, el a adus în sat primele mașini agricole noi ca să ușureze munca.',
        'Totodată, i-a învățat pe țăranii din Lancrăm cum să lucreze corect cu mașina nouă.',
        'În plus, citea zilnic cărți nemțești până la ora două noaptea pentru cultura lui.',
      ],
    },
    advanced: {
      thesisRo: 'Tatăl naratorului întruchipează o personalitate complexă, armonizând spiritul pragmatic cu pasiunea cărturărească.',
      options: [
        'Pe de altă parte, preotul a manifestat indiferență față de progresul gospodăresc și nevoile sătenilor.',
        'În primul rând, în tinerețe a demonstrat spirit întreprinzător, introducând tehnica agricolă modernă în sat.',
        'De asemenea, a interzis familiei lectura operelor lui Schiller, considerând-o o pierdere sterilă de timp.',
        'În al doilea rând, și-a înstrăinat biblioteca germană pentru achiziționarea unui ceas vienez decorativ.',
        'În plus, era un intelectual pasionat, dedicând lecturii volumelor germane ore întregi până noaptea târziu.',
        'Totodată, i-a inițiat cu generozitate pe sătenii din Lancrăm în utilizarea utilajului agricol modern.',
      ],
      correctOptions: [
        'În primul rând, în tinerețe a demonstrat spirit întreprinzător, introducând tehnica agricolă modernă în sat.',
        'Totodată, i-a inițiat cu generozitate pe sătenii din Lancrăm în utilizarea utilajului agricol modern.',
        'În plus, era un intelectual pasionat, dedicând lecturii volumelor germane ore întregi până noaptea târziu.',
      ],
    },
  },
  'arg-sel-06': {
    basic: {
      thesisRo: 'Iubirea conduce lumea prin blândețe și pace, nu prin putere dură.',
      options: [
        'În primul rând, iubirea nu poartă simboluri de rege dur, precum coroana sau sceptrul greu.',
        'De asemenea, poetul scrie că iubirea poartă o coroană de aur ca să cucerească țări noi.',
        'Totodată, poezia arată că dragostea dă mereu porunci aspre cu o voce foarte tare.',
        'Pe de altă parte, autorul zice că florile de trandafir sunt slabe și nu pot ajuta pe nimeni.',
        'În plus, ea este numită cea mai pașnică putere, care apără omenia cu flori de trandafir.',
        'În al doilea rând, vorbele ei nu sunt porunci grele, ci sună dulce ca un cântec de leagăn.',
      ],
      correctOptions: [
        'În primul rând, iubirea nu poartă simboluri de rege dur, precum coroana sau sceptrul greu.',
        'În al doilea rând, vorbele ei nu sunt porunci grele, ci sună dulce ca un cântec de leagăn.',
        'În plus, ea este numită cea mai pașnică putere, care apără omenia cu flori de trandafir.',
      ],
    },
    advanced: {
      thesisRo: 'Iubirea exercită o autoritate spirituală prin blândețe și frumusețe, respingând constrângerea.',
      options: [
        'În primul rând, iubirea refuză însemnele puterii autoritare, respingând explicit coroana sau sceptrul greu.',
        'De asemenea, în viziunea lirică, acest sentiment revendică coroana împărătească spre a supune popoarele.',
        'Totodată, poetul subliniază că dragostea își impune dominația prin porunci inflexibile și severe.',
        'Pe de altă parte, versurile sugerează neputința trandafirilor de a înfrunta ostilitatea timpului.',
        'În plus, este consacrată drept «cea mai pașnică putere», ocrotind omenia cu «oastea ta de trandafiri».',
        'În al doilea rând, limbajul ei exclude orice ton imperativ, asemănându-se cu «un dulce leagăn pentru prunci».',
      ],
      correctOptions: [
        'În primul rând, iubirea refuză însemnele puterii autoritare, respingând explicit coroana sau sceptrul greu.',
        'În al doilea rând, limbajul ei exclude orice ton imperativ, asemănându-se cu «un dulce leagăn pentru prunci».',
        'În plus, este consacrată drept «cea mai pașnică putere», ocrotind omenia cu «oastea ta de trandafiri».',
      ],
    },
  },
  'arg-sel-07': {
    basic: {
      thesisRo: 'Natura tristă de toamnă arată dorul și singurătatea poetului.',
      options: [
        'De asemenea, viile verzi și pline de flori de primăvară arată o bucurie mare în poezie.',
        'Totodată, rândunelele care vin primăvara și soarele cald arată liniștea sufletului său.',
        'În al doilea rând, frunzele care cad și bruma rece fac o atmosferă tristă de dor.',
        'Pe de altă parte, iubita stă lângă poet și îl face să uite de frigul toamnei.',
        'În primul rând, toamna târzie și păsările care pleacă arată despărțirea și trecerea vremii.',
        'În plus, câmpurile goale și pustii din final arată golul din suflet și singurătatea.',
      ],
      correctOptions: [
        'În primul rând, toamna târzie și păsările care pleacă arată despărțirea și trecerea vremii.',
        'În al doilea rând, frunzele care cad și bruma rece fac o atmosferă tristă de dor.',
        'În plus, câmpurile goale și pustii din final arată golul din suflet și singurătatea.',
      ],
    },
    advanced: {
      thesisRo: 'Peisajul autumnal constituie o proiecție simbolică a melancoliei și solitudinii eului liric.',
      options: [
        'De asemenea, tabloul viilor înflorite de primăvară conferă versurilor o certitudine luminoasă a revederii.',
        'Totodată, întoarcerea stolurilor și arșița verii reflectă seninătatea interioară a eului poetic.',
        'În al doilea rând, căderea frunzelor și așternerea brumei creează un decor rece, consonant cu durerea dorului.',
        'Pe de altă parte, prezența constantă a iubitei îl detașează pe poet de dezolarea toamnei.',
        'În primul rând, motivul toamnei târzii și migrarea rândunelelor sugerează despărțirea și efemeritatea.',
        'În plus, imaginea «lanurilor pustii» din final potențează acut sentimentul de vid sufletesc și izolare.',
      ],
      correctOptions: [
        'În primul rând, motivul toamnei târzii și migrarea rândunelelor sugerează despărțirea și efemeritatea.',
        'În al doilea rând, căderea frunzelor și așternerea brumei creează un decor rece, consonant cu durerea dorului.',
        'În plus, imaginea «lanurilor pustii» din final potențează acut sentimentul de vid sufletesc și izolare.',
      ],
    },
  },
  'arg-sel-08': {
    basic: {
      thesisRo: 'Scrisoarea Veronicăi Micle arată și durere mare, și mult respect și sinceritate.',
      options: [
        'De asemenea, Veronica îl ceartă cu furie pe poet și nu mai vrea deloc să fie prietenă cu el.',
        'În primul rând, ea recunoaște sincer că plânge și suferă pentru că se simte uitată.',
        'Pe de altă parte, ea scrie că a redactat scrisoarea foarte veselă și fără nicio durere.',
        'Totodată, ea îi cere să se prefacă prieteni în fața oamenilor, chiar dacă nu se respectă.',
        'În al doilea rând, arată suflet bun spunând calm că nu este supărată și nu îi face reproșuri.',
        'În plus, îl roagă cu respect să nu fie ipocrit și să păstreze o prietenie sinceră.',
      ],
      correctOptions: [
        'În primul rând, ea recunoaște sincer că plânge și suferă pentru că se simte uitată.',
        'În al doilea rând, arată suflet bun spunând calm că nu este supărată și nu îi face reproșuri.',
        'În plus, îl roagă cu respect să nu fie ipocrit și să păstreze o prietenie sinceră.',
      ],
    },
    advanced: {
      thesisRo: 'Epistola Veronicăi Micle armonizează sfâșierea sufletească cu demnitatea morală și cultul sincerității.',
      options: [
        'De asemenea, epistolierea îl acuză vehement pe poet și respinge categoric orice legătură amicală.',
        'În primul rând, mărturisește cu o sinceritate dezarmantă durerea provocată de sentimentul uitării («plâng lacrimi de durere»).',
        'Pe de altă parte, declară că rândurile au fost așternute într-o dispoziție senină, lipsită de regrete.',
        'Totodată, îi propune să întrețină o relație convențională și fățarnică în fața societății.',
        'În al doilea rând, probează noblețe sufletească afirmând senin că nu nutrește supărare ori resentimente.',
        'În plus, îl imploră cu demnitate să evite ipocrizia și să cultive o «perfectă și sinceră prietenie».',
      ],
      correctOptions: [
        'În primul rând, mărturisește cu o sinceritate dezarmantă durerea provocată de sentimentul uitării («plâng lacrimi de durere»).',
        'În al doilea rând, probează noblețe sufletească afirmând senin că nu nutrește supărare ori resentimente.',
        'În plus, îl imploră cu demnitate să evite ipocrizia și să cultive o «perfectă și sinceră prietenie».',
      ],
    },
  },
  'arg-sel-09': {
    basic: {
      thesisRo: 'Întâlnirea din parc aduce o tensiune mare între Lia, Cristian și Nina.',
      options: [
        'În primul rând, venirea bruscă a Liei lângă logodnica Nina îl pune pe Cristian într-o situație grea.',
        'De asemenea, Cristian vorbește curajos și îi spune imediat Ninei toată povestea lui cu Lia.',
        'În al doilea rând, faptul că Lia îi știe numele Ninei și îi ghicește rece o sperie pe fată.',
        'În plus, Cristian tace blocat de emoție și nu o poate contrazice pe Lia ca să o apere pe Nina.',
        'Pe de altă parte, Lia își cere scuze politicos de la amândoi și vorbește calm despre serviciu.',
        'Totodată, Nina nu se miră deloc când își aude numele și îi zâmbește prietenos Liei.',
      ],
      correctOptions: [
        'În primul rând, venirea bruscă a Liei lângă logodnica Nina îl pune pe Cristian într-o situație grea.',
        'În al doilea rând, faptul că Lia îi știe numele Ninei și îi ghicește rece o sperie pe fată.',
        'În plus, Cristian tace blocat de emoție și nu o poate contrazice pe Lia ca să o apere pe Nina.',
      ],
    },
    advanced: {
      thesisRo: 'Confruntarea din parc generează o tensiune psihologică acută între cele trei personaje.',
      options: [
        'În primul rând, apariția imprevizibilă a Liei în proximitatea logodnicei Nina îl aruncă pe Cristian într-o dilemă dramatică.',
        'De asemenea, Cristian intervine cu fermitate și îi dezvăluie imediat Ninei trecutul său afectiv cu Lia.',
        'În al doilea rând, faptul că Lia îi rostește prenumele și îi interpretează sarcastic destinul o tulbură profund pe Nina.',
        'În plus, Cristian rămâne paralizat sufletește, incapabil să o contrazică pe Lia pentru a-și proteja logodnica.',
        'Pe de altă parte, Lia își prezintă scuzele cu tact și inițiază o conversație relaxată despre profesie.',
        'Totodată, Nina reacționează cu deplină indiferență la rostirea prenumelui său, zâmbindu-i cordial necunoscutei.',
      ],
      correctOptions: [
        'În primul rând, apariția imprevizibilă a Liei în proximitatea logodnicei Nina îl aruncă pe Cristian într-o dilemă dramatică.',
        'În al doilea rând, faptul că Lia îi rostește prenumele și îi interpretează sarcastic destinul o tulbură profund pe Nina.',
        'În plus, Cristian rămâne paralizat sufletește, incapabil să o contrazică pe Lia pentru a-și proteja logodnica.',
      ],
    },
  },
  'arg-sel-10': {
    basic: {
      thesisRo: 'Prima iubire la 14 ani face zilele obișnuite de școală foarte speciale și de neuitat.',
      options: [
        'În al doilea rând, bilețelele date în secret la ore fac întâlnirile din pauză foarte importante.',
        'În primul rând, o simplă privire a fetei face inima băiatului să bată tare și îi dă emoție caldă.',
        'În plus, o scurtă plimbare pe coridor devine un moment misterios și foarte drag lor.',
        'De asemenea, colegii din clasă credeau că bilețelele sunt banale și fără nicio emoție.',
        'Totodată, băiatul spune că pe coridor simțea numai plictiseală și frică de profesori.',
        'Pe de altă parte, băiatul primea scrisori oficiale prin poștă abia la sfârșitul anului.',
      ],
      correctOptions: [
        'În primul rând, o simplă privire a fetei face inima băiatului să bată tare și îi dă emoție caldă.',
        'În al doilea rând, bilețelele date în secret la ore fac întâlnirile din pauză foarte importante.',
        'În plus, o scurtă plimbare pe coridor devine un moment misterios și foarte drag lor.',
      ],
    },
    advanced: {
      thesisRo: 'Prima iubire adolescentină transfigurează banalitatea cotidianului școlar într-o trăire solemnă și memorabilă.',
      options: [
        'În al doilea rând, însemnele discrete transmise în timpul orelor conferă întâlnirilor din pauză o aură solemnă.',
        'În primul rând, simpla privire a colegei îi accelerează pulsul protagonistului, trezindu-i un fior afectiv intens.',
        'În plus, un simplu parcurs pe coridor se transformă într-o veritabilă «fugă în lume», plină de complicitate tainică.',
        'De asemenea, colegii priveau acele bilețele drept simple note administrative, lipsite de orice rezonanță poetică.',
        'Totodată, naratorul mărturisește că pauzele pe coridoare îi inspirau exclusiv monotonie și teamă.',
        'Pe de altă parte, adolescentul recepționa scrisori prin poștă abia la încheierea anului școlar.',
      ],
      correctOptions: [
        'În primul rând, simpla privire a colegei îi accelerează pulsul protagonistului, trezindu-i un fior afectiv intens.',
        'În al doilea rând, însemnele discrete transmise în timpul orelor conferă întâlnirilor din pauză o aură solemnă.',
        'În plus, un simplu parcurs pe coridor se transformă într-o veritabilă «fugă în lume», plină de complicitate tainică.',
      ],
    },
  },
  'arg-sel-11': {
    basic: {
      thesisRo: 'Biblioteca este un loc plin de idei vii, nu doar o cameră cu hârtii vechi.',
      options: [
        'În primul rând, poetul spune că biblioteca este ca un «depozit cu dinamită», pentru că ideile au mare putere.',
        'Pe de altă parte, poetul intră în sală cu teamă, fiindcă cărțile de azi nu au nicio valoare reală.',
        'În plus, chiar din cărțile foarte vechi crește mereu o «floare vie», plină de cunoaștere.',
        'Totodată, autorul zice că volumele vechi nu mai au nicio viață și nu mai ajută pe nimeni.',
        'În al doilea rând, cărțile păstrează vie istoria lumii — fapte mari și gânduri — peste mulți ani.',
        'De asemenea, pânza de păianjen arată că azi nimeni nu mai poate înțelege gândurile vechi.',
      ],
      correctOptions: [
        'În primul rând, poetul spune că biblioteca este ca un «depozit cu dinamită», pentru că ideile au mare putere.',
        'În al doilea rând, cărțile păstrează vie istoria lumii — fapte mari și gânduri — peste mulți ani.',
        'În plus, chiar din cărțile foarte vechi crește mereu o «floare vie», plină de cunoaștere.',
      ],
    },
    advanced: {
      thesisRo: 'Biblioteca reprezintă un sanctuar dinamic al memoriei culturale și al forței ideilor, nu un simplu depozit inert.',
      options: [
        'În primul rând, metafora șocantă a «depozitului cu dinamită» relevă potențialul exploziv și transformator al ideilor.',
        'Pe de altă parte, eul liric pătrunde în bibliotecă dominat de teamă, considerând volumele moderne lipsite de substanță.',
        'În plus, chiar din volumele «mucegăite» de timp răsare o «floare vie», simbol al regenerării spirituale eterne.',
        'Totodată, poetul afirmă că scrierile arhaice și-au pierdut definitiv forța expresivă și utilitatea contemporană.',
        'În al doilea rând, cărțile conservă memoria vie a umanității — «imperii, întâmplări, idei» — înfruntând uitarea.',
        'De asemenea, imaginea pânzei de păianjen sugerează imposibilitatea absolută de a descifra mesajele trecutului.',
      ],
      correctOptions: [
        'În primul rând, metafora șocantă a «depozitului cu dinamită» relevă potențialul exploziv și transformator al ideilor.',
        'În al doilea rând, cărțile conservă memoria vie a umanității — «imperii, întâmplări, idei» — înfruntând uitarea.',
        'În plus, chiar din volumele «mucegăite» de timp răsare o «floare vie», simbol al regenerării spirituale eterne.',
      ],
    },
  },
  'arg-sel-12': {
    basic: {
      thesisRo: 'George Călinescu critică gândul greșit că trebuie să citești numai până termini școala.',
      options: [
        'În primul rând, autorul însuși citește cu bucurie după facultate și arată că cititul este plăcere.',
        'În plus, discuția cu bătrâna arată gândul greșit că doar elevii și studenții mai trebuie să citească.',
        'Totodată, doctorul din text continuă să citească zilnic reviste medicale noi și după diplomă.',
        'De asemenea, gazda îl laudă mult pe profesor pentru că stă în casă și citește toată vara.',
        'În al doilea rând, el critică oamenii cu diplomă care nu mai citesc și rămân cu idei vechi.',
        'Pe de altă parte, autorul spune că profesorii pot lăsa cărțile deoparte imediat după facultate.',
      ],
      correctOptions: [
        'În primul rând, autorul însuși citește cu bucurie după facultate și arată că cititul este plăcere.',
        'În al doilea rând, el critică oamenii cu diplomă care nu mai citesc și rămân cu idei vechi.',
        'În plus, discuția cu bătrâna arată gândul greșit că doar elevii și studenții mai trebuie să citească.',
      ],
    },
    advanced: {
      thesisRo: 'George Călinescu combate ironic preconcepția conform căreia lectura încetează odată cu obținerea diplomei.',
      options: [
        'În primul rând, naratorul însuși cultivă lectura dezinteresată ulterior absolvirii, ilustrând bucuria cunoașterii.',
        'În plus, dialogul cu bătrâna gazdă demască prejudecata socială ce reduce cartea la o simplă corvoadă școlară.',
        'Totodată, medicul evocat în text aprofundează zilnic publicațiile științifice de ultimă oră după diplomă.',
        'De asemenea, gazda își exprimă admirația sinceră față de pasiunea estivală pentru lectură a tânărului chiriaș.',
        'În al doilea rând, scriitorul ironizează intelectualii cu diplome care, abandonând studiul, cad în stagnare și clișee.',
        'Pe de altă parte, autorul justifică renunțarea cadrelor didactice la lectură imediat după absolvirea universității.',
      ],
      correctOptions: [
        'În primul rând, naratorul însuși cultivă lectura dezinteresată ulterior absolvirii, ilustrând bucuria cunoașterii.',
        'În al doilea rând, scriitorul ironizează intelectualii cu diplome care, abandonând studiul, cad în stagnare și clișee.',
        'În plus, dialogul cu bătrâna gazdă demască prejudecata socială ce reduce cartea la o simplă corvoadă școlară.',
      ],
    },
  },
  'arg-sel-13': {
    basic: {
      thesisRo: 'Povestea creionului ne dă sfaturi foarte bune despre cum să devenim oameni mai buni.',
      options: [
        'Totodată, povestea arată că omul deștept nu greșește niciodată și nu are nevoie de nimeni.',
        'În plus, faptul că lasă urme ne arată că fiecare om trebuie să lase fapte bune după el.',
        'De asemenea, unchiul Nicanor spune că creionul stricat trebuie aruncat imediat la gunoi.',
        'În al doilea rând, faptul că putem șterge erorile ne învață să ne corectăm propriile greșeli.',
        'Pe de altă parte, parabola arată că omul este bun doar dacă adună mulți bani și lucruri scumpe.',
        'În primul rând, ascuțirea minei ne arată că succesul cere efort, muncă și curaj în clipe grele.',
      ],
      correctOptions: [
        'În primul rând, ascuțirea minei ne arată că succesul cere efort, muncă și curaj în clipe grele.',
        'În al doilea rând, faptul că putem șterge erorile ne învață să ne corectăm propriile greșeli.',
        'În plus, faptul că lasă urme ne arată că fiecare om trebuie să lase fapte bune după el.',
      ],
    },
    advanced: {
      thesisRo: 'Parabola creionului articulează repere etice fundamentale pentru formarea caracterului integru.',
      options: [
        'Totodată, textul sugerează că individul superior este infailibil și nu solicită vreodată sprijinul semenilor.',
        'În plus, metafora urmei lăsate pe hârtie consacră datoria morală de a contribui durabil la binele comun.',
        'De asemenea, unchiul Nicanor susține că un instrument uzat își pierde rostul și trebuie abandonat fără ezitare.',
        'În al doilea rând, posibilitatea de a șterge erorile simbolizează rectificarea conștientă și asumată a propriilor scăpări.',
        'Pe de altă parte, parabola afirmă că valoarea umană se cuantifică exclusiv prin acumulările materiale.',
        'În primul rând, necesitatea ascuțirii sugerează că perfecționarea pretinde efort susținut și depășirea încercărilor.',
      ],
      correctOptions: [
        'În primul rând, necesitatea ascuțirii sugerează că perfecționarea pretinde efort susținut și depășirea încercărilor.',
        'În al doilea rând, posibilitatea de a șterge erorile simbolizează rectificarea conștientă și asumată a propriilor scăpări.',
        'În plus, metafora urmei lăsate pe hârtie consacră datoria morală de a contribui durabil la binele comun.',
      ],
    },
  },
  'arg-sel-14': {
    basic: {
      thesisRo: 'Adolescenții au curaj și calm și reușesc să treacă peste greutăți.',
      options: [
        'De asemenea, poezia descrie tineri speriați și slabi care nu pot sta pe mare deloc.',
        'În plus, autorul spune că acești tineri stau zvelți și calmi și reușesc să meargă pe valuri.',
        'Totodată, poetul vede că toți tinerii se sperie de primele valuri și fug imediat pe mal.',
        'În primul rând, ei au curajul să încerce «mersul pe valuri», adică să înfrunte provocările vieții.',
        'În al doilea rând, chiar dacă au nevoie de ajutor uneori, ei nu renunță la drumul lor.',
        'Pe de altă parte, privitorul pleacă acasă plictisit și crede că jocul lor este fără rost.',
      ],
      correctOptions: [
        'În primul rând, ei au curajul să încerce «mersul pe valuri», adică să înfrunte provocările vieții.',
        'În al doilea rând, chiar dacă au nevoie de ajutor uneori, ei nu renunță la drumul lor.',
        'În plus, autorul spune că acești tineri stau zvelți și calmi și reușesc să meargă pe valuri.',
      ],
    },
    advanced: {
      thesisRo: 'Adolescenții dovedesc capacitatea de a depăși obstacolele existențiale prin echilibru interior și temeritate.',
      options: [
        'De asemenea, poemul înfățișează tineri timorați și vulnerabili, incapabili să-și mențină verticalitatea pe mare.',
        'În plus, autorul remarcă faptul că protagoniștii rămân «zvelți și calmi», dominând cu grație forța valurilor.',
        'Totodată, observatorul de pe țărm constată abandonul rapid al tinerilor în fața primelor încercări marine.',
        'În primul rând, aceștia cutează să deprindă «mersul pe valuri», metaforă a asumării lucide a provocărilor vieții.',
        'În al doilea rând, chiar solicitând uneori sprijin («de curenți», «de-o rază»), nu abdică de la idealul asumat.',
        'Pe de altă parte, martorul de pe plajă se retrage dezamăgit, apreciind că inițiativa lor este zadarnică.',
      ],
      correctOptions: [
        'În primul rând, aceștia cutează să deprindă «mersul pe valuri», metaforă a asumării lucide a provocărilor vieții.',
        'În al doilea rând, chiar solicitând uneori sprijin («de curenți», «de-o rază»), nu abdică de la idealul asumat.',
        'În plus, autorul remarcă faptul că protagoniștii rămân «zvelți și calmi», dominând cu grație forța valurilor.',
      ],
    },
  },
  'arg-sel-15': {
    basic: {
      thesisRo: 'Toți elevii trebuie să respecte regulile de liniște și grijă în bibliotecă.',
      options: [
        'În plus, regulile bune aduc ordine, liniște și șanse egale tuturor colegilor.',
        'De asemenea, regulamentul dă voie elevilor să sublinieze cu pixul în cărțile școlii.',
        'Totodată, în sala de lectură elevii intră mai ales ca să vorbească tare la telefon.',
        'În al doilea rând, când păstrăm cărțile curate fără urme, și alți colegi le pot citi cu drag.',
        'Pe de altă parte, elevii pot ține cărțile luate acasă câți ani vor, fără niciun termen.',
        'În primul rând, liniștea și telefonul închis ajută toți cititorii să citească atenți.',
      ],
      correctOptions: [
        'În primul rând, liniștea și telefonul închis ajută toți cititorii să citească atenți.',
        'În al doilea rând, când păstrăm cărțile curate fără urme, și alți colegi le pot citi cu drag.',
        'În plus, regulile bune aduc ordine, liniște și șanse egale tuturor colegilor.',
      ],
    },
    advanced: {
      thesisRo: 'Respectarea riguroasă a normelor de conduită în bibliotecă garantează accesul civilizat la cultură.',
      options: [
        'În plus, aplicarea regulamentului asigură un climat propice studiului și acces echitabil pentru întreaga comunitate.',
        'De asemenea, normele interne îngăduie cititorilor să opereze adnotări cu pixul direct pe paginile împrumutate.',
        'Totodată, sala de lectură este destinată prioritar convorbirilor telefonice și dezbaterilor sonore.',
        'În al doilea rând, protejarea integrității fizice a volumelor permite generațiilor următoare să beneficieze de ele.',
        'Pe de altă parte, cititorii beneficiază de dreptul nelimitat de a reține cărțile la domiciliu fără termen.',
        'În primul rând, menținerea liniștii și dezactivarea telefoanelor favorizează concentrarea intelectuală a tuturor.',
      ],
      correctOptions: [
        'În primul rând, menținerea liniștii și dezactivarea telefoanelor favorizează concentrarea intelectuală a tuturor.',
        'În al doilea rând, protejarea integrității fizice a volumelor permite generațiilor următoare să beneficieze de ele.',
        'În plus, aplicarea regulamentului asigură un climat propice studiului și acces echitabil pentru întreaga comunitate.',
      ],
    },
  },
  'arg-sel-16': {
    basic: {
      thesisRo: 'Este foarte bine și util să citim scrisorile vechi ale marilor scriitori.',
      options: [
        'În al doilea rând, scrisorile ne arată cum trăiau oamenii în epoca veche a scriitorilor.',
        'În plus, aceste texte adevărate ne arată cum au scris autorii cărțile lor celebre.',
        'Totodată, publicarea scrisorilor nu ajută deloc elevii să înțeleagă cărțile mari.',
        'În primul rând, scrisorile arată emoțiile reale și gândurile ascunse ale autorilor.',
        'De asemenea, profesorii spun că scrisorile vechi au numai povești inventate fără adevăr.',
        'Pe de altă parte, elevii de azi nu pot înțelege deloc cuvintele din scrisorile vechi.',
      ],
      correctOptions: [
        'În primul rând, scrisorile arată emoțiile reale și gândurile ascunse ale autorilor.',
        'În al doilea rând, scrisorile ne arată cum trăiau oamenii în epoca veche a scriitorilor.',
        'În plus, aceste texte adevărate ne arată cum au scris autorii cărțile lor celebre.',
      ],
    },
    advanced: {
      thesisRo: 'Editarea corespondenței scriitorilor oferă o contribuție documentară neprețuită pentru cititori și cercetători.',
      options: [
        'În al doilea rând, documentele epistolare reconstituie fidel atmosfera culturală și mentalitatea epocii istorice.',
        'În plus, aceste mărturii furnizează repere biografice esențiale privind geneza capodoperelor literare.',
        'Totodată, publicarea epistolelor reprezintă o indiscreție lipsită de orice relevanță pentru receptarea estetică.',
        'În primul rând, scrisorile dezvăluie trăirile autentice și dilemele intime ale creatorilor dincolo de textul publicat.',
        'De asemenea, criticii literari susțin că corespondența personală cuprinde preponderent ficțiuni lipsite de adevăr.',
        'Pe de altă parte, tinerii contemporani nu mai pot descifra registrele stilistice ale secolului al XIX-lea.',
      ],
      correctOptions: [
        'În primul rând, scrisorile dezvăluie trăirile autentice și dilemele intime ale creatorilor dincolo de textul publicat.',
        'În al doilea rând, documentele epistolare reconstituie fidel atmosfera culturală și mentalitatea epocii istorice.',
        'În plus, aceste mărturii furnizează repere biografice esențiale privind geneza capodoperelor literare.',
      ],
    },
  },
  'arg-sel-17': {
    basic: {
      thesisRo: 'Discuția sinceră între tineri și adulți ajută toată familia.',
      options: [
        'În plus, vorbele calme opresc certurile și aduc mult respect și pace în casă.',
        'De asemenea, adulții nu trebuie să vorbească deloc cu tinerii despre tehnologia nouă.',
        'Pe de altă parte, tinerii au nevoie doar de prietenii de pe internet, nu de sfatul părinților.',
        'Totodată, diferența de vârstă nu lasă bunicii și nepoții să se înțeleagă niciodată.',
        'În al doilea rând, tinerii îi ajută pe bunici să înțeleagă telefoanele și lumea nouă.',
        'În primul rând, părinții le dau copiilor sfaturi bune din viața lor și valori morale.',
      ],
      correctOptions: [
        'În primul rând, părinții le dau copiilor sfaturi bune din viața lor și valori morale.',
        'În al doilea rând, tinerii îi ajută pe bunici să înțeleagă telefoanele și lumea nouă.',
        'În plus, vorbele calme opresc certurile și aduc mult respect și pace în casă.',
      ],
    },
    advanced: {
      thesisRo: 'Dialogul intergenerațional generează beneficii reciproce, armonizând tradiția cu modernitatea în sânul familiei.',
      options: [
        'În plus, comunicarea deschisă previne tensiunile inutile și consolidează solidaritatea și respectul familial.',
        'De asemenea, părinții trebuie să evite orice dialog cu generația Alpha din cauza divergenței totale de interese.',
        'Pe de altă parte, generația tânără se poate orienta exclusiv după comunitățile virtuale, ignorând părinții.',
        'Totodată, prăpastia dintre vârste blochează orice transfer autentic de idei între bunici și nepoți.',
        'În al doilea rând, adolescenții facilitează integrarea adulților în universul digital și provocările contemporane.',
        'În primul rând, părinții transmit descendenților sinteza experienței existențiale și repere morale perene.',
      ],
      correctOptions: [
        'În primul rând, părinții transmit descendenților sinteza experienței existențiale și repere morale perene.',
        'În al doilea rând, adolescenții facilitează integrarea adulților în universul digital și provocările contemporane.',
        'În plus, comunicarea deschisă previne tensiunile inutile și consolidează solidaritatea și respectul familial.',
      ],
    },
  },
  'arg-sel-18': {
    basic: {
      thesisRo: 'Prietenia față în față este mult mai puternică decât mesajele de pe ecran.',
      options: [
        'În primul rând, în viața reală vedem privirea caldă, zâmbetul și sinceritatea prietenului.',
        'Pe de altă parte, jocurile din copilărie se uită repede și nu rămân în inima nimănui.',
        'Totodată, mesajele scurte pe telefon apropie oamenii mai mult decât întâlnirile reale.',
        'În plus, vorbind față în față nu apar certuri din greșeală ca pe mesajele scurte.',
        'De asemenea, pe internet nu sunt niciodată probleme și toți oamenii sunt sinceri.',
        'În al doilea rând, plimbările și jocurile împreună fac amintiri frumoase și ajutor la greu.',
      ],
      correctOptions: [
        'În primul rând, în viața reală vedem privirea caldă, zâmbetul și sinceritatea prietenului.',
        'În al doilea rând, plimbările și jocurile împreună fac amintiri frumoase și ajutor la greu.',
        'În plus, vorbind față în față nu apar certuri din greșeală ca pe mesajele scurte.',
      ],
    },
    advanced: {
      thesisRo: 'Prietenia nemijlocită din spațiul real depășește în profunzime interacțiunile exclusiv mediate virtual.',
      options: [
        'În primul rând, contactul nemijlocit dezvăluie autenticitatea emoțiilor, expresivitatea privirii și gestul sincer.',
        'Pe de altă parte, amintirile jocurilor din copilărie se dizolvă rapid, fără ecou durabil în sensibilitate.',
        'Totodată, mesageria instantanee generează legături afective mai profunde decât întâlnirile directe.',
        'În plus, dialogul direct elimină ambiguitățile și lipsa de asumare frecvente în comunicarea virtuală.',
        'De asemenea, mediul digital garantează transparență absolută, prevenind orice neînțelegere sau nesinceritate.',
        'În al doilea rând, experiențele împărtășite concret edifică amintiri perene și oferă solidaritate autentică.',
      ],
      correctOptions: [
        'În primul rând, contactul nemijlocit dezvăluie autenticitatea emoțiilor, expresivitatea privirii și gestul sincer.',
        'În al doilea rând, experiențele împărtășite concret edifică amintiri perene și oferă solidaritate autentică.',
        'În plus, dialogul direct elimină ambiguitățile și lipsa de asumare frecvente în comunicarea virtuală.',
      ],
    },
  },
  'arg-sel-19': {
    basic: {
      thesisRo: 'Cititul este foarte important pentru mintea și viața fiecărui tânăr.',
      options: [
        'Pe de altă parte, după ce terminăm liceul, cărțile devin inutile față de alte hobby-uri.',
        'În plus, cititul ne ajută să gândim critic și să luăm decizii bune când creștem mari.',
        'De asemenea, să citești din obligație doar pentru test ajunge ca să fii cultivat toată viața.',
        'În al doilea rând, prin cărți vedem vieți diferite și înțelegem mai bine emoțiile oamenilor.',
        'Totodată, elevii care citesc mult acasă își pierd toți prietenii reali din clasă.',
        'În primul rând, cititul ne dă multe cuvinte noi și ne ajută să vorbim clar și frumos.',
      ],
      correctOptions: [
        'În primul rând, cititul ne dă multe cuvinte noi și ne ajută să vorbim clar și frumos.',
        'În al doilea rând, prin cărți vedem vieți diferite și înțelegem mai bine emoțiile oamenilor.',
        'În plus, cititul ne ajută să gândim critic și să luăm decizii bune când creștem mari.',
      ],
    },
    advanced: {
      thesisRo: 'Lectura constituie un factor formativ indispensabil în maturizarea intelectuală și morală a adolescentului.',
      options: [
        'Pe de altă parte, ulterior absolvirii liceului, lectura literară își pierde orice utilitate practică.',
        'În plus, exercițiul lecturii rafinează discernământul critic și fantezia, pregătind tânărul pentru decizii responsabile.',
        'De asemenea, lectura utilitară limitată exclusiv la pragul examenelor asigură o cultură solidă pe termen lung.',
        'În al doilea rând, literatura oferă acces la destine variate, cultivând empatia față de trăirile semenilor.',
        'Totodată, tinerii pasionați de lectură riscă izolarea definitivă față de cercul prietenilor reali.',
        'În primul rând, lectura nuanțează vocabularul și perfecționează capacitatea de argumentare lucidă și convingătoare.',
      ],
      correctOptions: [
        'În primul rând, lectura nuanțează vocabularul și perfecționează capacitatea de argumentare lucidă și convingătoare.',
        'În al doilea rând, literatura oferă acces la destine variate, cultivând empatia față de trăirile semenilor.',
        'În plus, exercițiul lecturii rafinează discernământul critic și fantezia, pregătind tânărul pentru decizii responsabile.',
      ],
    },
  },
  'arg-sel-20': {
    basic: {
      thesisRo: 'Familia Blaga era unită prin multă iubire și amintiri comune.',
      options: [
        'Pe de altă parte, Lelia era sora mare și a plecat din sat la școală în alt oraș.',
        'De asemenea, după moartea surioarei Lelia, familia a devenit rece și s-a certat mereu.',
        'În plus, nașterea lui Lucian a adus multă nădejde și bucurie caldă în inimile tuturor.',
        'În al doilea rând, toți din casă au suferit împreună pentru Lelia și i-au păstrat amintirea vie.',
        'Totodată, Letiția era geloasă pe Lucian fiindcă tăcerea lui atrăgea toată grija Mamei.',
        'În primul rând, sora mai mare Letiția îl iubea pe micul Lucian cu o grijă ca de mamă.',
      ],
      correctOptions: [
        'În primul rând, sora mai mare Letiția îl iubea pe micul Lucian cu o grijă ca de mamă.',
        'În al doilea rând, toți din casă au suferit împreună pentru Lelia și i-au păstrat amintirea vie.',
        'În plus, nașterea lui Lucian a adus multă nădejde și bucurie caldă în inimile tuturor.',
      ],
    },
    advanced: {
      thesisRo: 'Familia Blaga se distingea prin coeziune afectivă profundă și solidaritate în fața memoriei comune.',
      options: [
        'Pe de altă parte, Lelia era fiica cea mare care părăsise satul Lancrăm pentru studii universitare la oraș.',
        'De asemenea, ulterior pierderii micuței Lelia, membrii familiei s-au înstrăinat afectiv unii de alții.',
        'În plus, venirea pe lume a lui Lucian a fost întâmpinată cu o «nădejde fierbinte» ca sursă de alinare.',
        'În al doilea rând, familia a împărtășit solidar durerea dispariției Leliei, conservându-i luminoasa amintire.',
        'Totodată, Letiția îl privea pe mezinul Lucian cu resentiment, iritată de grija maternă acordată tăcerii lui.',
        'În primul rând, sora mai mare Letiția îi purta mezinului o afecțiune protectoare aproape maternă.',
      ],
      correctOptions: [
        'În primul rând, sora mai mare Letiția îi purta mezinului o afecțiune protectoare aproape maternă.',
        'În al doilea rând, familia a împărtășit solidar durerea dispariției Leliei, conservându-i luminoasa amintire.',
        'În plus, venirea pe lume a lui Lucian a fost întâmpinată cu o «nădejde fierbinte» ca sursă de alinare.',
      ],
    },
  },
};
