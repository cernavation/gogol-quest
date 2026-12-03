import type { VariantTaskItem } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type VariantTaskTierOverride = Partial<
  Pick<
    VariantTaskItem,
    'instructionRu' | 'promptRo' | 'hintRu' | 'subPrompts' | 'options' | 'puzzleTokens' | 'modelAnswerRo' | 'shortAnswerRu'
  >
>;

export type VariantTierBundle = Partial<Record<VocabLevel, Record<number, VariantTaskTierOverride>>>;

export const VARIANT_TIERS_123: Record<string, VariantTierBundle> = {
  'var-1': {
    basic: {
      1: {
        instructionRu:
          'Замените 3 выделенных слова простыми синонимами: «Mama avea [nădejdea] că medicul va ajuta, dar băiatul nu spusese nici [barem] cuvintele de [temelie] ale vieții.»',
        modelAnswerRo:
          'Mama avea speranța că medicul va ajuta, dar băiatul nu spusese nici măcar cuvintele de bază ale vieții.',
      },
      2: {
        promptRo: 'Вставьте правильную форму глагола в каждое из 3 предложений:',
        hintRu: '1) прямое действие (a înțelege); 2) взаимное действие (a se înțelege); 3) притяжательное значение в дательном падеже (a-și înțelege).',
        subPrompts: [
          { label: '1) (a înțelege) Copilul ___ bine toate întrebările mamei.', answer: 'înțelegea', accepted: ['înțelegea', 'înțelege', 'a înțeles'], ruMeanings: ['понимал'] },
          { label: '2) (a se înțelege) Părinții și copiii ___ foarte bine acasă.', answer: 'se înțeleg', accepted: ['se înțeleg', 'se înțelegeau', 's-au înțeles'], ruMeanings: ['ладят'] },
          { label: '3) (a-și înțelege) Mama ___ datoria față de copilul ei.', answer: 'își înțelege', accepted: ['își înțelege', 'și-a înțeles', 'își înțelegea'], ruMeanings: ['понимает свой долг'] },
        ],
        modelAnswerRo:
          '1) Copilul înțelegea bine toate întrebările mamei.\n2) Părinții și copiii se înțeleg foarte bine acasă.\n3) Mama își înțelege datoria față de copilul ei.',
      },
      3: {
        puzzleTokens: [
          'Mama este un personaj bun și important din cartea «Hronicul și cântecul vârstelor» de Lucian Blaga.',
          'Ea este o femeie grijulie, pentru că merge cu Lucian la doctor când vede că băiatul încă nu vorbește.',
          'Totodată, Mama are răbdare și îi vorbește cu binișorul ca să îl ajute să vorbească ușor.',
          'O respect mult pe Mama pentru dragostea și grija ei mare față de copilul ei.',
        ],
        modelAnswerRo:
          'Mama este un personaj bun și important din cartea «Hronicul și cântecul vârstelor» de Lucian Blaga. Ea este o femeie grijulie, pentru că merge cu Lucian la doctor când vede că băiatul încă nu vorbește. Totodată, Mama are răbdare și îi vorbește cu binișorul ca să îl ajute să vorbească ușor. O respect mult pe Mama pentru dragostea și grija ei mare față de copilul ei.',
      },
      4: {
        puzzleTokens: [
          'În primul rând, privirea lui era foarte vie și arăta clar că înțelege toate întrebările.',
          'În al doilea rând, auzul lui era foarte bun și reacționa corect la tot ce îi cereau părinții.',
          'În al treilea rând, când a început să vorbească, a spus cuvintele întregi și curate.',
        ],
        modelAnswerRo:
          'În primul rând, privirea lui era foarte vie și arăta clar că înțelege toate întrebările. În al doilea rând, auzul lui era foarte bun și reacționa corect la tot ce îi cereau părinții. În al treilea rând, când a început să vorbească, a spus cuvintele întregi și curate.',
      },
      5: {
        puzzleTokens: [
          'Apreciez faptul că Tata s-a bucurat mult și l-a lăudat pe Lucian cu vorba «Bravo!»,',
          'deoarece lauda părinților îi dă copilului curaj și încredere în el.',
        ],
        modelAnswerRo:
          'Apreciez faptul că Tata s-a bucurat mult și l-a lăudat pe Lucian cu vorba «Bravo!», deoarece lauda părinților îi dă copilului curaj și încredere în el.',
      },
      6: {
        instructionRu: 'Раскройте скобки, согласуя прилагательные и выбирая формы глаголов: «M-am uitat la mama cu ochi (limpede, viu) și ea ___ (a-și aminti – imperfect) mereu de acele zile.»',
        hintRu: '«Ochi» (un ochi – doi ochi) — м.р. мн.ч., а глагол «a-și aminti» стоит в длительном прошедшем времени (Imperfect).',
      },
      7: {
        puzzleTokens: [
          'Proverbul arată că primii ani de viață sunt cei mai buni pentru a învăța ușor.',
          'Acest lucru se vede la micul Lucian Blaga, care a învățat cuvintele curate ale satului încă de mic.',
          'În viața noastră, copiii care aud vorbe frumoase și citesc cresc cu multe cunoștințe.',
          'Deci familia are un rol foarte mare în educația copilului.',
        ],
        modelAnswerRo:
          'Proverbul arată că primii ani de viață sunt cei mai buni pentru a învăța ușor. Acest lucru se vede la micul Lucian Blaga, care a învățat cuvintele curate ale satului încă de mic. În viața noastră, copiii care aud vorbe frumoase și citesc cresc cu multe cunoștințe. Deci familia are un rol foarte mare în educația copilului.',
      },
      8: {
        puzzleTokens: [
          '— Bună ziua, Isidor! M-am întors din oraș de la doctor cu Lucian.',
          '— Bine ați venit acasă, Ana! Ce a spus doctorul despre băiat?',
          '— Doctorul m-a liniștit și a zis că Lucian este întreg și sănătos.',
          '— Ce veste bună! Cum crezi că îl putem ajuta să spună primele cuvinte?',
          '— Mă gândeam să îl iau cu binișorul și să vorbesc cu el ca cu un băiat mare.',
          '— Sunt de acord cu tine: răbdarea și vorba calmă ajută mai mult decât graba.',
          '— Ai dreptate, voi avea grijă să îl încurajez în fiecare zi cu dragoste.',
          '— Îți mulțumesc mult, Ana, pentru grija și iubirea ta față de fiul nostru!',
        ],
        modelAnswerRo:
          '— Bună ziua, Isidor! M-am întors din oraș de la doctor cu Lucian.\n— Bine ați venit acasă, Ana! Ce a spus doctorul despre băiat?\n— Doctorul m-a liniștit și a zis că Lucian este întreg și sănătos.\n— Ce veste bună! Cum crezi că îl putem ajuta să spună primele cuvinte?\n— Mă gândeam să îl iau cu binișorul și să vorbesc cu el ca cu un băiat mare.\n— Sunt de acord cu tine: răbdarea și vorba calmă ajută mai mult decât graba.\n— Ai dreptate, voi avea grijă să îl încurajez în fiecare zi cu dragoste.\n— Îți mulțumesc mult, Ana, pentru grija și iubirea ta față de fiul nostru!',
      },
    },
    advanced: {
      3: {
        puzzleTokens: [
          'Mama (Ana Blaga) întruchipează axa morală a căminului din «Hronicul și cântecul vârstelor» de Lucian Blaga.',
          'Ea este o ființă grijulie și profund responsabilă, fapt dovedit când îl conduce pe Lucian la medicul din oraș din neliniște maternă.',
          'De asemenea, probează răbdare și tact matern, hotărând să îl ia cu binișorul pentru a-i dezlega darul rostirii.',
          'Nutresc o profundă venerație față de Mama pentru devotamentul necondiționat și înțelepciunea ei firească.',
        ],
        modelAnswerRo:
          'Mama (Ana Blaga) întruchipează axa morală a căminului din «Hronicul și cântecul vârstelor» de Lucian Blaga. Ea este o ființă grijulie și profund responsabilă, fapt dovedit când îl conduce pe Lucian la medicul din oraș din neliniște maternă. De asemenea, probează răbdare și tact matern, hotărând să îl ia cu binișorul pentru a-i dezlega darul rostirii. Nutresc o profundă venerație față de Mama pentru devotamentul necondiționat și înțelepciunea ei firească.',
      },
      4: {
        puzzleTokens: [
          'În primul rând, privirea sa pătrunzătoare răspundea cu o lumină vie și înțelegătoare la toate întrebările.',
          'În al doilea rând, auzul său fin percepea fără scăderi vorbirea celor din preajmă, reacționând adecvat prin fapte.',
          'În al treilea rând, odată declanșată vorbirea, a rostit cuvintele întregi, curate și lipsite de trunchieri.',
        ],
        modelAnswerRo:
          'În primul rând, privirea sa pătrunzătoare răspundea cu o lumină vie și înțelegătoare la toate întrebările. În al doilea rând, auzul său fin percepea fără scăderi vorbirea celor din preajmă, reacționând adecvat prin fapte. În al treilea rând, odată declanșată vorbirea, a rostit cuvintele întregi, curate și lipsite de trunchieri.',
      },
      5: {
        puzzleTokens: [
          'Apreciez faptul că Tata a reacționat cu o bucurie solemnă exclamând «Bravo!» la rostirea lui «r»,',
          'deoarece validarea autentică a progresului copilului îi fortifică acestuia încrederea și ambiția.',
        ],
        modelAnswerRo:
          'Apreciez faptul că Tata a reacționat cu o bucurie solemnă exclamând «Bravo!» la rostirea lui «r», deoarece validarea autentică a progresului copilului îi fortifică acestuia încrederea și ambiția.',
      },
      8: {
        puzzleTokens: [
          '— Bună ziua, Isidor! Tocmai am revenit de la oraș împreună cu micuțul nostru Lucian.',
          '— Bine ați sosit acasă, Ana! Spune-mi fără zăbavă ce diagnostic a formulat medicul.',
          '— Medicul m-a încredințat că băiatul este absolut întreg și perfect sănătos.',
          '— Slavă Domnului! Prin ce strategie tacticoasă îl putem stimula acum să pășească spre rostire?',
          '— Am hotărât să îl iau cu binișorul, vorbindu-i calm ca unui copil mare și demn.',
          '— Subscriu pe deplin la această viziune: blândețea și răbdarea întrec orice constrângere.',
          '— Ai perfectă dreptate; îl vom călăuzi zilnic cu tact, dragoste și răbdare.',
          '— Îți exprim întreaga mea recunoștință, Ana, pentru devotamentul exemplar față de fiul nostru!',
        ],
        modelAnswerRo:
          '— Bună ziua, Isidor! Tocmai am revenit de la oraș împreună cu micuțul nostru Lucian.\n— Bine ați sosit acasă, Ana! Spune-mi fără zăbavă ce diagnostic a formulat medicul.\n— Medicul m-a încredințat că băiatul este absolut întreg și perfect sănătos.\n— Slavă Domnului! Prin ce strategie tacticoasă îl putem stimula acum să pășească spre rostire?\n— Am hotărât să îl iau cu binișorul, vorbindu-i calm ca unui copil mare și demn.\n— Subscriu pe deplin la această viziune: blândețea și răbdarea întrec orice constrângere.\n— Ai perfectă dreptate; îl vom călăuzi zilnic cu tact, dragoste și răbdare.\n— Îți exprim întreaga mea recunoștință, Ana, pentru devotamentul exemplar față de fiul nostru!',
      },
    },
  },

  'var-2': {
    basic: {
      1: {
        instructionRu: 'Замените 3 выделенных слова простыми синонимами: «Adesea mă [furișam] în cameră, unde se spunea de tata, un gospodar [îndemânatic], și de legenda [odioasă].»',
        modelAnswerRo: 'Adesea mă strecuram în cameră, unde se spunea de tata, un gospodar dibaci, și de legenda dezgustătoare.',
      },
      3: {
        puzzleTokens: [
          'Tata, preotul Isidor Blaga, este un om foarte respectat în familia și satul din cartea lui Blaga.',
          'Când era tânăr a fost gospodar harnic și a adus mașini agricole noi să ușureze munca oamenilor.',
          'De asemenea, el iubea mult cărțile și citea cărți nemțești până noaptea târziu.',
          'Îl admir pe Tata pentru bunătatea lui față de săteni și pentru dragostea lui de lectură.',
        ],
        modelAnswerRo:
          'Tata, preotul Isidor Blaga, este un om foarte respectat în familia și satul din cartea lui Blaga. Când era tânăr a fost gospodar harnic și a adus mașini agricole noi să ușureze munca oamenilor. De asemenea, el iubea mult cărțile și citea cărți nemțești până noaptea târziu. Îl admir pe Tata pentru bunătatea lui față de săteni și pentru dragostea lui de lectură.',
      },
      4: {
        puzzleTokens: [
          'În primul rând, Mama era sprijinul principal al casei, având grijă de toate treburile familiei.',
          'În al doilea rând, ea nu se gândea niciodată la sine, ci doar la binele copiilor săi.',
          'În al treilea rând, prin vorbele ei calde și înțelepte, ea aducea liniște și pace acasă.',
        ],
        modelAnswerRo:
          'În primul rând, Mama era sprijinul principal al casei, având grijă de toate treburile familiei. În al doilea rând, ea nu se gândea niciodată la sine, ci doar la binele copiilor săi. În al treilea rând, prin vorbele ei calde și înțelepte, ea aducea liniște și pace acasă.',
      },
      5: {
        puzzleTokens: [
          'Nu accept faptul că sătenii au inventat o bârfă urâtă despre moșul Simion,',
          'deoarece el a vrut doar să aducă o bucurie familiei lui după procesul pierdut.',
        ],
        modelAnswerRo:
          'Nu accept faptul că sătenii au inventat o bârfă urâtă despre moșul Simion, deoarece el a vrut doar să aducă o bucurie familiei lui după procesul pierdut.',
      },
      7: {
        puzzleTokens: [
          'Proverbul arată că adesea copiii seamănă cu părinții lor la fapte și caracter.',
          'Acest lucru se vede în familia Blaga, unde dragostea tatălui pentru cărți l-a inspirat pe Lucian.',
          'În viața reală, tinerii care văd acasă respect și citit preiau ușor aceste obiceiuri bune.',
          'În concluzie, părinții rămân cel mai puternic exemplu pentru copiii lor.',
        ],
        modelAnswerRo:
          'Proverbul arată că adesea copiii seamănă cu părinții lor la fapte și caracter. Acest lucru se vede în familia Blaga, unde dragostea tatălui pentru cărți l-a inspirat pe Lucian. În viața reală, tinerii care văd acasă respect și citit preiau ușor aceste obiceiuri bune. În concluzie, părinții rămân cel mai puternic exemplu pentru copiii lor.',
      },
      8: {
        puzzleTokens: [
          '— Bună ziua, bunicule! Fac un proiect la română despre generații și hobby-uri.',
          '— Bună ziua, dragul meu! Cu mare drag te ajut, spune-mi ce vrei să știi.',
          '— Mă interesează mult ce activități făceau tinerii când erați tânăr.',
          '— Atunci ne întâlneam cu prietenii în sat, citeam cărți și povesteam seara.',
          '— A fost, sigur, o vreme foarte frumoasă! Ce cărți vă plăceau cel mai mult?',
          '— Îmi amintesc cu drag de poeziile lui Eminescu și de poveștile citite iarna acasă.',
          '— Ce frumos! Ce sfat ne dați nouă, tinerilor de astăzi?',
          '— Vă spun să prețuiți cărțile și familia! — Vă mulțumesc mult pentru sfatul bun!',
        ],
        modelAnswerRo:
          '— Bună ziua, bunicule! Fac un proiect la română despre generații și hobby-uri.\n— Bună ziua, dragul meu! Cu mare drag te ajut, spune-mi ce vrei să știi.\n— Mă interesează mult ce activități făceau tinerii când erați tânăr.\n— Atunci ne întâlneam cu prietenii în sat, citeam cărți și povesteam seara.\n— A fost, sigur, o vreme foarte frumoasă! Ce cărți vă plăceau cel mai mult?\n— Îmi amintesc cu drag de poeziile lui Eminescu și de poveștile citite iarna acasă.\n— Ce frumos! Ce sfat ne dați nouă, tinerilor de astăzi?\n— Vă spun să prețuiți cărțile și familia! — Vă mulțumesc mult pentru sfatul bun!',
      },
    },
    advanced: {
      3: {
        puzzleTokens: [
          'Preotul Isidor Blaga reprezintă autoritatea intelectuală a căminului din «Hronicul și cântecul vârstelor».',
          'În tinerețe s-a remarcat prin spirit întreprinzător, introducând mașini agricole menite să cruțe puterile sătenilor.',
          'Totodată, el este un pasionat om al cărții și cultivat, absorbit de lectura volumelor germane până târziu noaptea.',
          'Îl admir pe Tata pentru armonizarea spiritului practic cu generozitatea față de comunitate și pasiunea cărturărească.',
        ],
        modelAnswerRo:
          'Preotul Isidor Blaga reprezintă autoritatea intelectuală a căminului din «Hronicul și cântecul vârstelor». În tinerețe s-a remarcat prin spirit întreprinzător, introducând mașini agricole menite să cruțe puterile sătenilor. Totodată, el este un pasionat om al cărții și cultivat, absorbit de lectura volumelor germane până târziu noaptea. Îl admir pe Tata pentru armonizarea spiritului practic cu generozitatea față de comunitate și pasiunea cărturărească.',
      },
      8: {
        puzzleTokens: [
          '— Bună ziua, bunicule! Elaborez un proiect tematic despre dialogul dintre generații și preocupări culturale.',
          '— Bună ziua, dragul meu! Cu nespusă plăcere te sprijin; formulează întrebările care te preocupă.',
          '— Manifest un viu interes față de pasiunile și idealurile generației dumneavoastră în tinerețe.',
          '— În tinerețea mea ne reuneam adesea în sat, lecturam cu pasiune și purtam discuții substanțiale.',
          '— Cu certitudine a constituit o experiență de neuitat! Ce creații literare preferați în mod deosebit?',
          '— Evoc cu emoție versurile eminesciene și istorisirile citite în tihna iernilor de odinioară.',
          '— Apreciez profund acest cult al cărții! Ce îndrumare ne adresați nouă, generației actuale?',
          '— Vă îndemn să onorați familia și lectura! — Vă mulțumim din inimă pentru înțelepciunea împărtășită!',
        ],
        modelAnswerRo:
          '— Bună ziua, bunicule! Elaborez un proiect tematic despre dialogul dintre generații și preocupări culturale.\n— Bună ziua, dragul meu! Cu nespusă plăcere te sprijin; formulează întrebările care te preocupă.\n— Manifest un viu interes față de pasiunile și idealurile generației dumneavoastră în tinerețe.\n— În tinerețea mea ne reuneam adesea în sat, lecturam cu pasiune și purtam discuții substanțiale.\n— Cu certitudine a constituit o experiență de neuitat! Ce creații literare preferați în mod deosebit?\n— Evoc cu emoție versurile eminesciene și istorisirile citite în tihna iernilor de odinioară.\n— Apreciez profund acest cult al cărții! Ce îndrumare ne adresați nouă, generației actuale?\n— Vă îndemn să onorați familia și lectura! — Vă mulțumim din inimă pentru înțelepciunea împărtășită!',
      },
    },
  },

  'var-3': {
    basic: {
      1: {
        instructionRu: 'Замените 3 выделенных слова простыми синонимами: «Lia [conteni] din mers, s-a așezat lângă Nina și i-a vorbit cu [mister], însă Cristian nu avea curaj în acele clipe [cumplite].»',
        modelAnswerRo: 'Lia se opri din mers, s-a așezat lângă Nina și i-a vorbit cu taină, însă Cristian nu avea curaj în acele clipe teribile.',
      },
      3: {
        puzzleTokens: [
          'Lia este personajul principal al cărții «Lia» de Nicolae Rusu, o fată foarte frumoasă.',
          'În parc ea este misterioasă și sigură pe ea, merge calm și vorbește serios cu Nina.',
          'De asemenea, Lia este mândră și cam rece, fiindcă o supără pe Nina cu acel «ghicit» în palmă.',
          'Cred că Lia este un personaj interesant, dar mândria ei aduce suferință celor din jur.',
        ],
        modelAnswerRo:
          'Lia este personajul principal al cărții «Lia» de Nicolae Rusu, o fată foarte frumoasă. În parc ea este misterioasă și sigură pe ea, merge calm și vorbește serios cu Nina. De asemenea, Lia este mândră și cam rece, fiindcă o supără pe Nina cu acel «ghicit» în palmă. Cred că Lia este un personaj interesant, dar mândria ei aduce suferință celor din jur.',
      },
      4: {
        puzzleTokens: [
          'În primul rând, Cristian este prins între logodnica Nina și Lia, femeia pe care o iubește.',
          'În al doilea rând, el nu are curaj să o oprească pe Lia când vorbește rece în fața Ninei.',
          'În al treilea rând, dorința lui de a alerga după Lia se bate cu promisiunea dată Ninei.',
        ],
        modelAnswerRo:
          'În primul rând, Cristian este prins între logodnica Nina și Lia, femeia pe care o iubește. În al doilea rând, el nu are curaj să o oprească pe Lia când vorbește rece în fața Ninei. În al treilea rând, dorința lui de a alerga după Lia se bate cu promisiunea dată Ninei.',
      },
      5: {
        puzzleTokens: [
          'Nu accept faptul că Cristian o lasă pe Nina tristă și nu îi spune adevărul,',
          'deoarece sinceritatea și respectul sunt necesare pentru orice om de lângă noi.',
        ],
        modelAnswerRo:
          'Nu accept faptul că Cristian o lasă pe Nina tristă și nu îi spune adevărul, deoarece sinceritatea și respectul sunt necesare pentru orice om de lângă noi.',
      },
      7: {
        puzzleTokens: [
          'Această idee arată diferența dintre o simpatie scurtă și iubirea adevărată care apare o dată.',
          'Acest lucru se vede la Cristian și Lia, care nu se pot uita chiar dacă trec anii.',
          'În viața reală, tinerii confundă uneori emoțiile trecătoare cu sentimentul profund și curat.',
          'Deci când întâlnim iubirea adevărată, trebuie să fim curajoși și sinceri.',
        ],
        modelAnswerRo:
          'Această idee arată diferența dintre o simpatie scurtă și iubirea adevărată care apare o dată. Acest lucru se vede la Cristian și Lia, care nu se pot uita chiar dacă trec anii. În viața reală, tinerii confundă uneori emoțiile trecătoare cu sentimentul profund și curat. Deci când întâlnim iubirea adevărată, trebuie să fim curajoși și sinceri.',
      },
      8: {
        puzzleTokens: [
          '— Salut, Elena! Ce crezi despre scena din parc din cartea «Lia» de Nicolae Rusu?',
          '— Salut, Victor! Mi s-a părut o scenă foarte tensionată, unde se vede caracterul fiecăruia.',
          '— Crezi că Lia a procedat bine când i-a spus Ninei adevărul despre Cristian?',
          '— Nu sunt de acord cu ea: acel «ghicit» a fost prea rece și dureros pentru Nina.',
          '— Dar nu crezi că și Cristian este vinovat, fiindcă a rămas nehotărât?',
          '— Sunt complet de acord! Dacă spunea adevărul la timp, Nina nu suferea atât de mult.',
          '— Deci din această carte învățăm că iubirea cere sinceritate și curaj.',
          '— Ai spus foarte bine! Îți mulțumesc mult pentru această discuție frumoasă.',
        ],
        modelAnswerRo:
          '— Salut, Elena! Ce crezi despre scena din parc din cartea «Lia» de Nicolae Rusu?\n— Salut, Victor! Mi s-a părut o scenă foarte tensionată, unde se vede caracterul fiecăruia.\n— Crezi că Lia a procedat bine când i-a spus Ninei adevărul despre Cristian?\n— Nu sunt de acord cu ea: acel «ghicit» a fost prea rece și dureros pentru Nina.\n— Dar nu crezi că și Cristian este vinovat, fiindcă a rămas nehotărât?\n— Sunt complet de acord! Dacă spunea adevărul la timp, Nina nu suferea atât de mult.\n— Deci din această carte învățăm că iubirea cere sinceritate și curaj.\n— Ai spus foarte bine! Îți mulțumesc mult pentru această discuție frumoasă.',
      },
    },
    advanced: {
      3: {
        puzzleTokens: [
          'Lia este protagonista romanului omonim semnat de Nicolae Rusu, o tânără înzestrată cu o frumusețe enigmatică.',
          'În episodul din parc, ea emană siguranță de sine și mister, adresându-i-se Ninei cu o politețe tăioasă.',
          'Totodată, Lia manifestă un orgoliu rece și imprevizibil, umilindu-și rivala prin acel «ghicit» ironic în palmă.',
          'Apreciez că Lia rămâne o figură psihologică fascinantă și contradictorie, al cărei orgoliu îi sabotează împlinirea.',
        ],
        modelAnswerRo:
          'Lia este protagonista romanului omonim semnat de Nicolae Rusu, o tânără înzestrată cu o frumusețe enigmatică. În episodul din parc, ea emană siguranță de sine și mister, adresându-i-se Ninei cu o politețe tăioasă. Totodată, Lia manifestă un orgoliu rece și imprevizibil, umilindu-și rivala prin acel «ghicit» ironic în palmă. Apreciez că Lia rămâne o figură psihologică fascinantă și contradictorie, al cărei orgoliu îi sabotează împlinirea.',
      },
      8: {
        puzzleTokens: [
          '— Salut, Elena! Cum interpretezi confruntarea psihologică din parc din romanul «Lia» de Nicolae Rusu?',
          '— Salut, Victor! Scena concentrează o tensiune dramatică rară, dezvăluind resorturile interioare ale personajelor.',
          '— Consideri justificată inițiativa Liei de a-i dezvălui Ninei adevărul privind sentimentele lui Cristian?',
          '— Dezaprob categoric modalitatea aleasă: acel «ghicit» sarcastic a constituit o cruzime gratuită față de Nina.',
          '— Totuși, nu apreciezi că principala responsabilitate morală îi revine lui Cristian, paralizat de indecizie?',
          '— Subscriu fără rezerve! Dacă ar fi dovedit curaj și onestitate la timp, ar fi preîntâmpinat această umilință.',
          '— Din analiza textului deducem că iubirea autentică pretinde asumare lucidă din partea ambilor parteneri.',
          '— Ai articulat o sinteză impecabilă! Îți mulțumesc pentru acest schimb de reflecții profunde.',
        ],
        modelAnswerRo:
          '— Salut, Elena! Cum interpretezi confruntarea psihologică din parc din romanul «Lia» de Nicolae Rusu?\n— Salut, Victor! Scena concentrează o tensiune dramatică rară, dezvăluind resorturile interioare ale personajelor.\n— Consideri justificată inițiativa Liei de a-i dezvălui Ninei adevărul privind sentimentele lui Cristian?\n— Dezaprob categoric modalitatea aleasă: acel «ghicit» sarcastic a constituit o cruzime gratuită față de Nina.\n— Totuși, nu apreciezi că principala responsabilitate morală îi revine lui Cristian, paralizat de indecizie?\n— Subscriu fără rezerve! Dacă ar fi dovedit curaj și onestitate la timp, ar fi preîntâmpinat această umilință.\n— Din analiza textului deducem că iubirea autentică pretinde asumare lucidă din partea ambilor parteneri.\n— Ai articulat o sinteză impecabilă! Îți mulțumesc pentru acest schimb de reflecții profunde.',
      },
    },
  },
};
