import type { VocabLevel } from '../../types/vocab';
import type { CharacterTierOverride, HeroTierOverride } from './t3_tiers_p1';

export const HERO_TIERS: Record<string, Partial<Record<VocabLevel, HeroTierOverride>>> = {
  'lucian-copil': {
    basic: {
      traits: [
        'tăcut și gânditor (молчаливый, вдумчивый)',
        'sensibil și deștept (чуткий, умный)',
        'curios și visător (любознательный, мечтатель)',
        'prieten bun și sincer (верный друг)',
      ],
      sampleSentenceRo:
        'Lucian Blaga este un băiat tăcut, sensibil și curios, care a început să vorbească la patru ani, dar a uimit familia prin mintea lui ageră.',
    },
    advanced: {
      traits: [
        'taciturn și contemplativ (молчаливо-созерцательный)',
        'perspicace și hipersensibil (проницательный и тонко чувствующий)',
        'vizionar și creator (мечтатель-созидатель)',
        'statornic în afecțiune (верный и преданный)',
      ],
      sampleSentenceRo:
        'Lucian Blaga este protagonistul memorialisticii sale, un copil taciturn, perspicace și vizionar, a cărui tăcere inițială ascundea o sensibilitate precoce.',
    },
  },
  'mama-ana': {
    basic: {
      traits: [
        'grijulie și iubitoare (заботливая, любящая)',
        'harnică și bună acasă (трудолюбивая, верная семье)',
        'înțeleaptă la vorbă (мудрая)',
        'răbdătoare și caldă (терпеливая, мягкая)',
      ],
      sampleSentenceRo:
        'Mama este o femeie grijulie, harnică și înțeleaptă, care are mare grijă de toată familia Blaga.',
    },
    advanced: {
      traits: [
        'vigilentă și necondiționat devotată (чуткая и беззаветно преданная)',
        'altruistă și tenace (самоотверженная и стойкая)',
        'înzestrată cu înțelepciune populară (обладающая народной мудростью)',
        'tacticoasă și ocrotitoare (тактичная и оберегающая)',
      ],
      sampleSentenceRo:
        'Mama (Ana Blaga) întruchipează axa morală a căminului din Lancrăm, o femeie grijulie, expresivă și necondiționat devotată destinului copiilor săi.',
    },
  },
  'tata-isidor': {
    basic: {
      traits: [
        'iubitor de cărți (любитель книг)',
        'harnic și modern (предприимчивый)',
        'serios și strict (строгий)',
        'respectat de tot satul (уважаемый в селе)',
      ],
      sampleSentenceRo:
        'Tata este un om harnic și serios, care a adus mașini agricole noi în sat și citea foarte multe cărți.',
    },
    advanced: {
      traits: [
        'cărturar erudit și pasionat (эрудированный книголюб)',
        'spirit întreprinzător și novator (предприимчивый новатор)',
        'auster în aparență și autoritar (строгий и авторитетный)',
        'reper intelectual al comunității (интеллектуальный ориентир)',
      ],
      sampleSentenceRo:
        'Preotul Isidor Blaga armonizează spiritul practic, demonstrat prin modernizarea muncii sătenilor, cu o pasiune cărturărească neobosită.',
    },
  },
  lelia: {
    basic: {
      traits: [
        'dulce și veselă (милая и живая)',
        'harnică și bună cu toți (отзывчивая)',
        'mereu cu zâmbet cald (улыбчивая)',
        'curajoasă când suferea (стойкая в боли)',
      ],
      sampleSentenceRo:
        'Lelia a fost o fetiță dulce, veselă și bună, care ajuta pe toți din casă și zâmbea chiar și când suferea.',
    },
    advanced: {
      traits: [
        'făptură dulce și vioaie (светлое, живое создание)',
        'altruism spontan și generos (спонтанная щедрость)',
        'seninătate luminoasă (лучезарность)',
        'stoicism îngeresc în suferință (ангельская стойкость)',
      ],
      sampleSentenceRo:
        'Lelia rămâne o prezență angelică în memoria familiei, o copilă săritoare și de o bunătate rară, ce întâmpina durerea cu un surâs luminos.',
    },
  },
  'lia-cristian': {
    basic: {
      traits: [
        'Lia: frumoasă, misterioasă, mândră',
        'Cristian: bun, îndrăgostit, nehotărât',
        'Nina: sinceră, liniștită, cuminte',
      ],
      sampleSentenceRo:
        'Lia este o fată frumoasă și mândră, iar Cristian este un bărbat bun, dar nehotărât între promisiunea făcută Ninei și iubirea pentru Lia.',
    },
    advanced: {
      traits: [
        'Lia: enigmatică, orgolioasă, imprevizibilă, magnetică',
        'Cristian: sensibil, șovăitor, măcinat de dileme',
        'Nina: candidă, devotată, vulnerabilă în sinceritatea ei',
      ],
      sampleSentenceRo:
        'Lia se remarcă prin fascinație și orgoliu enigmatic, în timp ce Cristian se zbate neputincios în dilema morală dintre datoria față de Nina și pasiune.',
    },
  },
  'profesor-baba': {
    basic: {
      traits: [
        'Profesorul: deștept, modest, calm, iubitor de cărți',
        'Baba: curioasă, șireată, vorbăreață, bănuitor-practică',
      ],
      sampleSentenceRo:
        'Tânărul profesor este un om modest și calm care citește zilnic cu plăcere, spre deosebire de gazda lui curioasă.',
    },
    advanced: {
      traits: [
        'Profesorul: cărturar erudit, disciplinat, tolerant și fin ironic',
        'Baba: iscoditoare, suspicioasă, loquace și mărginită cultural',
      ],
      sampleSentenceRo:
        'Naratorul întruchipează intelectualul autentic, cultivat și tolerant, în contrast izbitor cu mentalitatea utilitaristă și mărginită a bătrânei gazde.',
    },
  },
};

export const CHARACTER_TIERS_P2: Record<string, Partial<Record<VocabLevel, CharacterTierOverride>>> = {
  'ch-agr-01': {
    basic: {
      contextRo: 'Mama este o femeie (bun, înțelegător, harnic).',
      options: ['bună, înțelegătoare, harnică', 'bună, înțelegătoare, harnice', 'buni, înțelegători, harnici', 'bun, înțelegător, harnic'],
      correctAnswer: 'bună, înțelegătoare, harnică',
      hintRu: '«O femeie» — женский род, единственное число.',
    },
  },
  'ch-agr-04': {
    medium: {
      options: ['dulcă, vioaie, generoasă', 'dulce, vioiă, generoasă', 'dulce, vioaie, generoasă', 'dulci, vioaie, generoase'],
      correctAnswer: 'dulce, vioaie, generoasă',
    },
  },
  'ch-agr-05': {
    medium: {
      options: ['frumosă, misterioasă, mândră', 'frumoasă, misteriosă, mândru', 'frumoasă, misterioasă, mândră', 'frumoase, misterioase, mândre'],
      correctAnswer: 'frumoasă, misterioasă, mândră',
    },
  },
  'ch-4s-01': {
    basic: {
      options: [
        'Lucian este eroul principal al cărții «Hronicul și cântecul vârstelor», singurul fiu al unui învățător.',
        'Lucian este băiatul principal din cartea «Hronicul și cântecul vârstelor», al nouălea copil din familia preotului din Lancrăm.',
        'Lucian este un elev de paisprezece ani din București care povestește cu drag despre prima lui vacanță la bunici.',
      ],
      correctAnswer: 'Lucian este băiatul principal din cartea «Hronicul și cântecul vârstelor», al nouălea copil din familia preotului din Lancrăm.',
    },
    advanced: {
      options: [
        'Lucian este protagonistul romanului memorialistic «Hronicul și cântecul vârstelor», unic fiu în familia unui învățător ardelean.',
        'Lucian este personajul-narator al operei autobiografice «Hronicul și cântecul vârstelor», mezinul al nouălea în familia preotului din Lancrăm.',
        'Lucian este un adolescent bucureștean de paisprezece ani ce evocă melancolic prima vacanță estivală la bunici.',
      ],
      correctAnswer: 'Lucian este personajul-narator al operei autobiografice «Hronicul și cântecul vârstelor», mezinul al nouălea în familia preotului din Lancrăm.',
    },
  },
  'ch-4s-02': {
    basic: {
      options: [
        'După o mică operație făcută la doctor în oraș, copilul a început să scrie poezii la trei ani.',
        'Până la aproape patru ani nu a vorbit deloc, însă ochii lui clari și vii arătau că înțelege tot.',
        'Deși vorbea ușor de la doi ani, Lucian nu voia să asculte poveștile mamei și nu se juca cu nimeni.',
      ],
      correctAnswer: 'Până la aproape patru ani nu a vorbit deloc, însă ochii lui clari și vii arătau că înțelege tot.',
    },
    advanced: {
      options: [
        'Ulterior unei intervenții chirurgicale la oraș, băiatul a redactat versuri și a parcurs publicații germane la trei ani.',
        'Deși muțenia sa aparentă s-a prelungit aproape până la patru ani, lumina vie și înțelegătoare a privirii atesta o inteligență rară.',
        'Deși articula fluent încă de la doi ani, copilul respingea poveștile materne și evita compania tovarășilor sătești.',
      ],
      correctAnswer: 'Deși muțenia sa aparentă s-a prelungit aproape până la patru ani, lumina vie și înțelegătoare a privirii atesta o inteligență rară.',
    },
  },
  'ch-4s-03': {
    basic: {
      options: [
        'Copilul era foarte vorbăreț și curajos din prima zi, vorbind tare cu toți musafirii din salon.',
        'El era timid și sensibil, dar foarte creativ: își punea mâna pe ochi când vorbea și făcea biserici din nisip.',
        'Lucian avea un caracter vesel acasă, fiindcă părinții îl lăsau mereu să stea toată ziua afară.',
      ],
      correctAnswer: 'El era timid și sensibil, dar foarte creativ: își punea mâna pe ochi când vorbea și făcea biserici din nisip.',
    },
    advanced: {
      options: [
        'Copilul dovedea o sociabilitate exuberantă încă din fragedă pruncie, întreținând dialoguri cu toți oaspeții salonului.',
        'El îmbina sfiala sensibilă cu o imaginație creatoare aparte, apărându-și ochii cu palma la rostire și clădind biserici din nisip.',
        'Lucian manifesta un temperament jovial și relaxat, părinții acordându-i deplină libertate pe ulițele satului.',
      ],
      correctAnswer: 'El îmbina sfiala sensibilă cu o imaginație creatoare aparte, apărându-și ochii cu palma la rostire și clădind biserici din nisip.',
    },
  },
  'ch-4s-04': {
    basic: {
      options: [
        'În final, cred că acest băiat a avut o copilărie destul de grea și păcat că l-au dus la medic.',
        'Îl admir pe micul Lucian pentru mintea lui creativă și pentru dragostea lui de prieteni și cuvinte.',
        'Din text se vede că Lucian avea mulți prieteni în sat și se juca mereu în nisip cu băieții.',
      ],
      correctAnswer: 'Îl admir pe micul Lucian pentru mintea lui creativă și pentru dragostea lui de prieteni și cuvinte.',
    },
    advanced: {
      options: [
        'În concluzie, apreciez că protagonistul a traversat o copilărie dificilă, consultația medicală dovedindu-se superfluă.',
        'Îl admir profund pe copilul Lucian pentru fantezia lui creatoare și delicatețea cu care descifra lumea cuvântului și a prieteniei.',
        'Din lectura fragmentului reiese că băiatul întreținea numeroase legături amicale în satul natal Lancrăm.',
      ],
      correctAnswer: 'Îl admir profund pe copilul Lucian pentru fantezia lui creatoare și delicatețea cu care descifra lumea cuvântului și a prieteniei.',
    },
  },
  'ch-4s-05': {
    basic: {
      options: [
        'Mama era o profesoară din București care preda lecții la școală și citea ziare germane.',
        'Mama este o femeie bogată și tăcută din povestea lui George Călinescu de la oraș.',
        'Mama (Ana Blaga) este omul principal din casa familiei Blaga, o femeie simplă și foarte înțeleaptă.',
      ],
      correctAnswer: 'Mama (Ana Blaga) este omul principal din casa familiei Blaga, o femeie simplă și foarte înțeleaptă.',
    },
    advanced: {
      options: [
        'Mama era o profesoară bucureșteană devotată catedrei și presei literare germane.',
        'Mama reprezintă o proprietară înstărită din proza lui George Călinescu, absorbită de viața mondenă urbană.',
        'Mama (Ana Blaga) constituie figura tutelară a familiei din Lancrăm, înzestrată cu o înțelepciune arhaică autentică.',
      ],
      correctAnswer: 'Mama (Ana Blaga) constituie figura tutelară a familiei din Lancrăm, înzestrată cu o înțelepciune arhaică autentică.',
    },
  },
  'ch-4s-06': {
    basic: {
      options: [
        'Deși era foarte severă și rece, Mama conducea casa cu ordine dure și stătea tăcută mereu.',
        'În amintirea fiului, ea citea poezii toată ziua în salon și lăsa treburile pe alți oameni.',
        'În amintirea fiului, ea are părul alb, ochi mari frumoși și ține toată rânduiala casei.',
      ],
      correctAnswer: 'În amintirea fiului, ea are părul alb, ochi mari frumoși și ține toată rânduiala casei.',
    },
    advanced: {
      options: [
        'Austeră și inaccesibilă afectiv, Mama impunea rânduiala gospodăriei prin directive rigide și tăcere glacială.',
        'În evocarea memorialistică, ea își consacra timpul lecturii lirice în salon, delegând treburile casnice servitorilor.',
        'În memoria afectivă a poetului, chipul cu păr alb și ochi de basm devine «substanța activă» a rânduielilor căminului.',
      ],
      correctAnswer: 'În memoria afectivă a poetului, chipul cu păr alb și ochi de basm devine «substanța activă» a rânduielilor căminului.',
    },
  },
  'ch-4s-07': {
    basic: {
      options: [
        'Mama este rea și nerăbdătoare cu băiatul, certându-l tare în bucătărie până spune «r».',
        'Ea este grijulie, blândă și bună: îl duce la doctor, îl ia cu binișorul și spune vorbe înțelepte.',
        'Ea este o mamă muncitoare acasă, având nouă copii în sat și primind mereu oaspeți.',
      ],
      correctAnswer: 'Ea este grijulie, blândă și bună: îl duce la doctor, îl ia cu binișorul și spune vorbe înțelepte.',
    },
    advanced: {
      options: [
        'Mama manifestă severitate rigidă față de mezin, sancționându-l aspru până la rostirea consoanei «r».',
        'Ea probează grijă maternă, tact și altruism deplin, conducându-l la medic, luându-l «cu binișorul» și rostind vorbe pline de sevă.',
        'Ea este o gospodină harnică, dedicată creșterii celor nouă copii și ospitalității față de musafirii din oraș.',
      ],
      correctAnswer: 'Ea probează grijă maternă, tact și altruism deplin, conducându-l la medic, luându-l «cu binișorul» și rostind vorbe pline de sevă.',
    },
  },
  'ch-4s-08': {
    basic: {
      options: [
        'Cred că Mama Ana este un personaj interesant, chiar dacă nu avea școală și nu înțelegea lumea.',
        'O respect și o admir mult pe Mama pentru iubirea ei curată și grija pentru toți copiii ei.',
        'În concluzie, Mama apare cel mai des la început când băiatul tace și merge la medic.',
      ],
      correctAnswer: 'O respect și o admir mult pe Mama pentru iubirea ei curată și grija pentru toți copiii ei.',
    },
    advanced: {
      options: [
        'Consider că Mama Ana rămâne o figură literară pitorească, în pofida lipsei de instrucție formală.',
        'Nutresc o profundă venerație față de Mama pentru devotamentul ei necondiționat și echilibrul moral sădit în familie.',
        'În concluzie, personajul matern deține ponderea narativă majoră exclusiv în episodul consultației medicale.',
      ],
      correctAnswer: 'Nutresc o profundă venerație față de Mama pentru devotamentul ei necondiționat și echilibrul moral sădit în familie.',
    },
  },
  'ch-4s-09': {
    basic: {
      options: [
        'Tata era un negustor bogat din oraș care cumpăra fiului jucării scumpe în fiecare săptămână.',
        'Tata, preotul Isidor Blaga, este capul familiei din Lancrăm și un om foarte respectat în sat.',
        'Tata era bunicul Simion din familie, care a mers la Viena să câștige pădurea satului.',
      ],
      correctAnswer: 'Tata, preotul Isidor Blaga, este capul familiei din Lancrăm și un om foarte respectat în sat.',
    },
    advanced: {
      options: [
        'Tata era un comerciant prosper din Bălgrad, preocupat să-și orienteze fiul spre cariera financiară.',
        'Tata, preotul Isidor Blaga, reprezintă autoritatea paternă din Lancrăm și un prestigios reper intelectual al satului.',
        'Tata se identifică cu moșul Simion, cel care a susținut procesele patrimoniale ale obștii la Viena.',
      ],
      correctAnswer: 'Tata, preotul Isidor Blaga, reprezintă autoritatea paternă din Lancrăm și un prestigios reper intelectual al satului.',
    },
  },
  'ch-4s-10': {
    basic: {
      options: [
        'După procese lungi la Viena, el a rămas doar cu câteva hârtii și nu mai citea nicio carte acasă.',
        'În tinerețe nu voia mașini noi din oraș și lucra numai cu unelte foarte vechi la câmp.',
        'În tinerețe a fost gospodar harnic cu mașini agricole noi, iar apoi citea zilnic cărți germane.',
      ],
      correctAnswer: 'În tinerețe a fost gospodar harnic cu mașini agricole noi, iar apoi citea zilnic cărți germane.',
    },
    advanced: {
      options: [
        'Ulterior litigiilor prelungite la Viena, și-a restrâns preocupările, abandonând definitiv biblioteca personală.',
        'În tinerețe a respins orice modernizare tehnică, preferând metodele arhaice și conversațiile cotidiene.',
        'În tinerețe s-a remarcat ca gospodar întreprinzător aducând tehnica agrară în sat, devenind ulterior un «pasionat om al cărții».',
      ],
      correctAnswer: 'În tinerețe s-a remarcat ca gospodar întreprinzător aducând tehnica agrară în sat, devenind ulterior un «pasionat om al cărții».',
    },
  },
  'ch-4s-11': {
    basic: {
      options: [
        'Pentru că era foarte dur, îl certa pe Lucian zilnic la masă și nu se bucura deloc pentru copii.',
        'Tata spunea mereu glume vesele acasă și construia castele din nisip cu băieții în curte.',
        'Deși părea serios și strict, el era atent cu copiii și a strigat bucuros «Bravo!» la primul «r».',
      ],
      correctAnswer: 'Deși părea serios și strict, el era atent cu copiii și a strigat bucuros «Bravo!» la primul «r».',
    },
    advanced: {
      options: [
        'Din pricina exigenței excesive, îl sancționa zilnic pe mezin, ignorându-i evoluția și sensibilitatea.',
        'Tata își manifesta afecțiunea prin umor expansiv, participând constant la jocurile copiilor lângă castan.',
        'În pofida atitudinii aparente de asprime și rezervă, urmărea emoționat progresul fiilor, exclamând solemn «Bravo!» la rostirea lui «r».',
      ],
      correctAnswer: 'În pofida atitudinii aparente de asprime și rezervă, urmărea emoționat progresul fiilor, exclamând solemn «Bravo!» la rostirea lui «r».',
    },
  },
  'ch-4s-12': {
    basic: {
      options: [
        'Cred că un preot de sat trebuia să stea doar la biserică, fără mașini noi și fără cărți germane.',
        'Îl apreciez pe Tata pentru dragostea lui de cărți și curajul de a ajuta satul cu idei noi.',
        'Tata era un om liniștit care citea seara și avea în curte o mașină veche numită Ghibolu.',
      ],
      correctAnswer: 'Îl apreciez pe Tata pentru dragostea lui de cărți și curajul de a ajuta satul cu idei noi.',
    },
    advanced: {
      options: [
        'Consider că misiunea unui preot ardelean exclude implicarea în mecanizarea agrară și lectura germană.',
        'Îl prețuiesc profund pe Tata pentru setea neobosită de cunoaștere și spiritul novator pus în slujba comunității.',
        'Tata rămâne o prezență sobră, pasionată de lectură nocturnă și posesor al mașinii Ghibolu din șură.',
      ],
      correctAnswer: 'Îl prețuiesc profund pe Tata pentru setea neobosită de cunoaștere și spiritul novator pus în slujba comunității.',
    },
  },
  'ch-4s-13': {
    basic: {
      options: [
        'Lia este eroina cărții «Lia» de Nicolae Rusu, o tânără vânzătoare pe care o iubește Cristian.',
        'Lia este o colegă de clasă cu ochi verzi din textul lui Liiceanu care primea bilețele la școală.',
        'Lia este logodnica liniștită a lui Cristian, care merge mereu cu el la plimbare prin parc.',
      ],
      correctAnswer: 'Lia este eroina cărții «Lia» de Nicolae Rusu, o tânără vânzătoare pe care o iubește Cristian.',
    },
    advanced: {
      options: [
        'Lia este protagonista romanului omonim «Lia» de Nicolae Rusu, o tânără vânzătoare ce declanșează pasiunea lui Cristian.',
        'Lia reprezintă colega de liceu din evocarea lui Gabriel Liiceanu, destinatară a însemnelor epistolare.',
        'Lia este logodnica fidelă a revizorului Cristian, parteneră constantă a plimbărilor cotidiene prin parc.',
      ],
      correctAnswer: 'Lia este protagonista romanului omonim «Lia» de Nicolae Rusu, o tânără vânzătoare ce declanșează pasiunea lui Cristian.',
    },
  },
  'ch-4s-14': {
    basic: {
      options: [
        'În text ea este o femeie simplă, puțin tristă de griji, cu păr alb și zâmbet calm de bunică.',
        'Ea este o fată timidă și speriată care ține ochii în jos și fuge de locurile cu mulți oameni.',
        'Ea este foarte frumoasă, pășește liniștit și sigur și toate privirile se întorc după ea în parc.',
      ],
      correctAnswer: 'Ea este foarte frumoasă, pășește liniștit și sigur și toate privirile se întorc după ea în parc.',
    },
    advanced: {
      options: [
        'În descrierea naratorului, ea apare drept o figură modestă și matură, marcată de griji cotidiene.',
        'Ea manifestă o timiditate accentuată, evitând spațiile publice spre a se feri de privirile indiscrete.',
        'Înzestrată cu o frumusețe răpitoare, «ca o zeiță», pășește lin și sigur de sine, captivând privirile tuturor în parc.',
      ],
      correctAnswer: 'Înzestrată cu o frumusețe răpitoare, «ca o zeiță», pășește lin și sigur de sine, captivând privirile tuturor în parc.',
    },
  },
  'ch-4s-15': {
    basic: {
      options: [
        'Lia este o fată simplă și ascultătoare care merge mereu după Cristian fără nicio mândrie.',
        'Lia este foarte bună cu Nina și le urează sincer fericire și casă de piatră în parc.',
        'Lia este misterioasă și mândră: pleacă brusc fără veste și îi «ghicește» rece Ninei în parc.',
      ],
      correctAnswer: 'Lia este misterioasă și mândră: pleacă brusc fără veste și îi «ghicește» rece Ninei în parc.',
    },
    advanced: {
      options: [
        'Lia este o fire docilă și previzibilă, renunțând prompt la orgoliu pentru a-l urma pe Cristian.',
        'Lia demonstrează altruism față de Nina în parc, adresându-i urări calde și gesturi conciliante.',
        'Lia este enigmatică, orgolioasă și imprevizibilă, fapt probat de disparițiile bruște și de «ghicitul» ironic adresat Ninei.',
      ],
      correctAnswer: 'Lia este enigmatică, orgolioasă și imprevizibilă, fapt probat de disparițiile bruște și de «ghicitul» ironic adresat Ninei.',
    },
  },
  'ch-4s-16': {
    basic: {
      options: [
        'La sfârșitul întâlnirii din parc, Lia și Cristian se căsătoresc imediat după ce pleacă Nina.',
        'Cred că Lia este un personaj interesant și greu de înțeles, dar mândria o ține departe de fericire.',
        'După părerea mea, Lia este doar o fată rea și simplă care nu are niciun sentiment adevărat.',
      ],
      correctAnswer: 'Cred că Lia este un personaj interesant și greu de înțeles, dar mândria o ține departe de fericire.',
    },
    advanced: {
      options: [
        'În deznodământul scenei din parc, Lia și Cristian își unesc destinele imediat după retragerea Ninei.',
        'Apreciez că Lia este o construcție psihologică fascinantă și contradictorie, însă orgoliul ei îi sabotează împlinirea afectivă.',
        'În opinia mea, Lia rămâne un personaj schematic și unilateral, acționând în absența oricărui sentiment autentic.',
      ],
      correctAnswer: 'Apreciez că Lia este o construcție psihologică fascinantă și contradictorie, însă orgoliul ei îi sabotează împlinirea afectivă.',
    },
  },
  'ch-4s-17': {
    basic: {
      options: [
        'Cristian este un profesor tânăr din București care stă cu chirie la o bătrână foarte curioasă.',
        'Cristian este bărbatul principal din «Lia» de Nicolae Rusu, revizor la magazine și logodnicul Ninei.',
        'Cristian este un tânăr din poezia lui Eminescu care își cheamă iubita acasă toamna.',
      ],
      correctAnswer: 'Cristian este bărbatul principal din «Lia» de Nicolae Rusu, revizor la magazine și logodnicul Ninei.',
    },
    advanced: {
      options: [
        'Cristian este tânărul cărturar bucureștean găzduit de o bătrână iscoditoare, pasionat de anticariate.',
        'Cristian este protagonistul-narator al fragmentului din romanul «Lia» de Nicolae Rusu, revizor comercial și logodnicul Ninei.',
        'Cristian este eul liric eminescian ce își cheamă melancolic iubita în peisajul autumnal.',
      ],
      correctAnswer: 'Cristian este protagonistul-narator al fragmentului din romanul «Lia» de Nicolae Rusu, revizor comercial și logodnicul Ninei.',
    },
  },
  'ch-4s-18': {
    basic: {
      options: [
        'El se chinuie sufletește între promisiunea dată Ninei și dragostea lui puternică pentru Lia.',
        'El nu vrea deloc să iubească pe cineva, preferând să lucreze liniștit la magazine.',
        'El este foarte liniștit lângă Nina și nu simte nimic când o vede pe Lia în parc.',
      ],
      correctAnswer: 'El se chinuie sufletește între promisiunea dată Ninei și dragostea lui puternică pentru Lia.',
    },
    advanced: {
      options: [
        'El este sfâșiat de un conflict interior acut între datoria cuvântului dat Ninei și pasiunea pentru Lia.',
        'El refuză orice angajament afectiv autentic, dedicându-se exclusiv atribuțiilor sale profesionale.',
        'El își păstrează seninătatea sufletească alături de Nina, rămânând imun la reapariția Liei.',
      ],
      correctAnswer: 'El este sfâșiat de un conflict interior acut între datoria cuvântului dat Ninei și pasiunea pentru Lia.',
    },
  },
  'ch-4s-19': {
    basic: {
      options: [
        'Cristian este curajos și sincer în parc: îi spune totul Ninei și o trimite frumos pe Lia acasă.',
        'Cristian este sensibil și îndrăgostit, dar nehotărât: tace blocat în fața Liei și nu o apără pe Nina.',
        'El este un bărbat nervos și dur cu fetele, certându-se tare pe bancă în fața tuturor.',
      ],
      correctAnswer: 'Cristian este sensibil și îndrăgostit, dar nehotărât: tace blocat în fața Liei și nu o apără pe Nina.',
    },
    advanced: {
      options: [
        'Cristian probează fermitate și transparență în parc, mărturisindu-i adevărul Ninei și îndepărtând-o tacticos pe Lia.',
        'Cristian se dovedește sensibil și pătimaș, însă paralizat de nehotărâre, incapabil să o contrazică pe Lia de față cu Nina.',
        'El manifestă impulsivitate și agresivitate verbală față de femei, provocând un scandal public pe bancă.',
      ],
      correctAnswer: 'Cristian se dovedește sensibil și pătimaș, însă paralizat de nehotărâre, incapabil să o contrazică pe Lia de față cu Nina.',
    },
  },
  'ch-4s-20': {
    basic: {
      options: [
        'În concluzie, Cristian nu iubește pe nimeni cu adevărat și se joacă cu fetele din plictiseală.',
        'Îmi pare rău de suferința lui Cristian, dar în dragoste este nevoie de mai mult curaj și sinceritate.',
        'Cred că Cristian a făcut bine când a tăcut pe bancă, fiindcă minciuna ajută mereu o logodnă.',
      ],
      correctAnswer: 'Îmi pare rău de suferința lui Cristian, dar în dragoste este nevoie de mai mult curaj și sinceritate.',
    },
    advanced: {
      options: [
        'În concluzie, episodul denotă absența sentimentelor autentice, protagonistul acționând din pură frivolitate.',
        'Îl compătimesc pe Cristian pentru zbuciumul său, însă apreciez că iubirea reclamă mai multă asumare și onestitate.',
        'Consider că tăcerea lui Cristian a fost o strategie diplomată salutară pentru protejarea logodnei.',
      ],
      correctAnswer: 'Îl compătimesc pe Cristian pentru zbuciumul său, însă apreciez că iubirea reclamă mai multă asumare și onestitate.',
    },
  },
  'ch-4s-21': {
    basic: {
      options: [
        'Este un student slab la medicină care stă în chirie și ia aspirină înainte de examenele de toamnă.',
        'Este un bătrân vânzător de cărți vechi care vrea să-și vândă biblioteca unui profesor din oraș.',
        'Povestitorul din «Tot mai înveți, maică?» de George Călinescu este un tânăr profesor cu diplomă care stă la o gazdă bătrână.',
      ],
      correctAnswer: 'Povestitorul din «Tot mai înveți, maică?» de George Călinescu este un tânăr profesor cu diplomă care stă la o gazdă bătrână.',
    },
    advanced: {
      options: [
        'Este un student restanțier la medicină ce recurge la aspirină înaintea sesiunii de toamnă.',
        'Este un anticar vârstnic preocupat să își valorifice colecția de cronici către un cadru didactic.',
        'Protagonistul-narator al schiței «Tot mai înveți, maică?» de George Călinescu este un tânăr profesor licențiat găzduit de o bătrână.',
      ],
      correctAnswer: 'Protagonistul-narator al schiței «Tot mai înveți, maică?» de George Călinescu este un tânăr profesor licențiat găzduit de o bătrână.',
    },
  },
  'ch-4s-22': {
    basic: {
      options: [
        'Citește zilnic cu greu numai pentru diplomă, gândind să lase toate cărțile imediat după muncă.',
        'Vara citește toată ziua de plăcere acasă, iar seara caută cărți noi prin librării.',
        'Își petrece timpul liber la cafea cu doctori și vorbește ore întregi numai despre vreme.',
      ],
      correctAnswer: 'Vara citește toată ziua de plăcere acasă, iar seara caută cărți noi prin librării.',
    },
    advanced: {
      options: [
        'Studiază forțat exclusiv pentru obținerea licenței, intenționând să abandoneze lectura după angajare.',
        'Consacră zilele estivale lecturii dezinteresate, cutreierând apoi seara librăriile și anticariatele după volume noi.',
        'Își consumă serile în cercuri mondene alături de medici și profesori, purtând conversații banale despre vreme.',
      ],
      correctAnswer: 'Consacră zilele estivale lecturii dezinteresate, cutreierând apoi seara librăriile și anticariatele după volume noi.',
    },
  },
  'ch-4s-23': {
    basic: {
      options: [
        'El este citit, corect și calm: plătește chiria din timp, își arată diploma și o iartă cu zâmbet pe bătrână.',
        'Deși știa multe, el era nervos și a certat bătrâna, refuzând să-i arate diploma lui de studii.',
        'Profesorul era dezordonat cu banii, așa că gazda se temea mereu și îi ascundea cărțile.',
      ],
      correctAnswer: 'El este citit, corect și calm: plătește chiria din timp, își arată diploma și o iartă cu zâmbet pe bătrână.',
    },
    advanced: {
      options: [
        'El este un intelectual integru și tolerant: achită chiria anticipat, își probează licența cu urbanitate și privește cu indulgență uimirea gazdei.',
        'În pofida erudiției, naratorul manifestă aroganță și irascibilitate, refuzând să își justifice statutul în fața gazdei.',
        'Chiriașul se dovedește neglijent financiar, stârnind suspiciunea îndreptățită a bătrânei proprietare.',
      ],
      correctAnswer: 'El este un intelectual integru și tolerant: achită chiria anticipat, își probează licența cu urbanitate și privește cu indulgență uimirea gazdei.',
    },
  },
  'ch-4s-24': {
    basic: {
      options: [
        'În concluzie, acest text arată că trebuie să citim doar până luăm diploma, ca doctorul din poveste.',
        'Îl admir pe tânărul profesor ca pe un om deștept care arată că cititul este o bucurie pentru toată viața.',
        'Cred că tânărul își pierde tinerețea cu cărțile și trebuie să asculte sfatul simplu al bătrânei.',
      ],
      correctAnswer: 'Îl admir pe tânărul profesor ca pe un om deștept care arată că cititul este o bucurie pentru toată viața.',
    },
    advanced: {
      options: [
        'În concluzie, schița validează teza că studiul încetează legitim odată cu diploma, asemenea medicului evocat.',
        'Îl admir pe tânărul profesor drept prototip al intelectualului autentic, probând că lectura este o nevoie spirituală perpetuă.',
        'Apreciez că naratorul își risipește tinerețea în lecturi sterile, sfidând pragmatismul sănătos al gazdei.',
      ],
      correctAnswer: 'Îl admir pe tânărul profesor drept prototip al intelectualului autentic, probând că lectura este o nevoie spirituală perpetuă.',
    },
  },
};
