import type { VocabLevel } from '../../types/vocab';
import type { ProverbTierOverride } from './t7_tiers_p1';

function ord(list: string[]): ProverbTierOverride {
  return { sentences: list, orderedSentences: list };
}

export const PROVERB_TIERS_P2: Record<string, Partial<Record<VocabLevel, ProverbTierOverride>>> = {
  'pv-ord-01': {
    basic: ord([
      'Această idee arată că prietenia contează prin sinceritate, nu prin cât de mult durează.',
      'Acest lucru se vede și la Lucian Blaga, care nu îi uită pe Rafira și pe colegii săi.',
      'În viața noastră, chiar și o prietenie scurtă din tabără lasă amintiri foarte frumoase.',
      'În concluzie, trebuie să prețuim fiecare om care ne-a fost prieten sincer.',
    ]),
    advanced: ord([
      'Această cugetare evidențiază valoarea intrinsecă a prieteniei, măsurată prin autenticitate, nu prin durată.',
      'Ideea se regăsește exemplar în memorialistica lui Lucian Blaga, unde copilul păstrează vie afecțiunea pentru Rafira.',
      'În experiența cotidiană, chiar și o legătură efemeră dintr-o tabără lasă o amprentă sufletească durabilă.',
      'În concluzie, se cuvine să onorăm fiecare ființă care ne-a dăruit loialitate și sprijin sincer.',
    ]),
  },
  'pv-ord-02': {
    basic: ord([
      'Proverbul arată că prietenul bun se vede în zilele grele, nu doar când ești fericit.',
      'La Blaga, grija lui Lucian când a auzit zvonul despre Rafira arată cât de mult o prețuia.',
      'De exemplu, un coleg adevărat îți dă lecțiile acasă când ai lipsit din cauza bolii.',
      'Deci prietenii adevărați se cunosc după fapte bune și după ajutorul dat.',
    ]),
    advanced: ord([
      'Proverbul relevă faptul că prietenia autentică este validată în împrejurările potrivnice, nu în momentele senine.',
      'În proza lui Blaga, neliniștea băiatului la vestea privind-o pe Rafira demonstrează devotamentul său sincer.',
      'Bunăoară, un coleg devotat îți oferă sprijin necondiționat la lecții atunci când te confrunți cu boala.',
      'Prin urmare, prietenii autentici se disting prin solidaritate concretă și gesturi altruiste.',
    ]),
  },
  'pv-ord-03': {
    basic: ord([
      'Această comparație arată că omul are nevoie de prieteni ca să nu fie singur.',
      'Așa se vede și din jocurile lui Lucian cu Vasile, Roman și Adam, care îl bucurau mereu.',
      'În viață, reușim mult mai ușor orice lucru când avem lângă noi oameni buni.',
      'Așadar, prietenia este un ajutor foarte mare pentru fiecare om.',
    ]),
    advanced: ord([
      'Această comparație plastică ilustrează faptul că omul își găsește împlinirea doar prin comuniunea cu prietenii.',
      'Adevărul reiese din evocarea jocurilor copilului Lucian alături de Vasile, Roman și Adam, surse de bucurie creativă.',
      'În realitatea socială, orice ideal devine accesibil atunci când beneficiezi de tovarăși de încredere.',
      'Așadar, prietenia constituie o temelie de neînlocuit pentru echilibrul nostru spiritual.',
    ]),
  },
  'pv-ord-04': {
    basic: ord([
      'Proverbul spune că prietenii noștri ne arată caracterul și ne schimbă purtarea.',
      'La fel, la Blaga, băieții din Lancrăm iubeau toți să construiască biserici din nisip.',
      'La școală, colegii serioși ne ajută să învățăm mai bine și să spunem adevărul.',
      'De aceea, este bine să alegem prieteni sinceri, harnici și respectuoși.',
    ]),
    advanced: ord([
      'Proverbul exprimă ideea că persoanele apropiate ne reflectă opțiunile etice și ne influențează evoluția.',
      'Analog, în memorialistica lui Blaga, tovarășii din Lancrăm împărtășeau aceeași vocație creativă a construcției.',
      'În mediul liceal, un anturaj exigent stimulează rigoarea intelectuală și asumarea responsabilităților.',
      'Prin urmare, selectarea prietenilor trebuie fundamentată pe probitate morală și respect reciproc.',
    ]),
  },
  'pv-ord-05': {
    basic: ord([
      'Proverbul ne spune să cunoaștem prieteni noi, dar să nu îi uităm pe cei vechi.',
      'De exemplu, Lucian Blaga scrie cu mult drag după ani despre prietenii lui din sat.',
      'Și noi trebuie să prețuim colegii din copilărie, chiar dacă mergem la un liceu nou.',
      'În final, fidelitatea față de prietenii vechi aduce multă căldură în viața noastră.',
    ]),
    advanced: ord([
      'Proverbul ne îndeamnă spre deschidere socială, cultivând simultan recunoștința față de legăturile originare.',
      'Elocvent este exemplul lui Lucian Blaga, care evocă peste decenii, cu nostalgie, prietenii din Lancrăm.',
      'Într-un mod similar, adolescentul modern își onorează colegii din copilărie în ciuda schimbării mediului școlar.',
      'În concluzie, statornicia față de prietenii vechi conferă continuitate și căldură existenței noastre.',
    ]),
  },
  'pv-ord-06': {
    basic: ord([
      'Acest proverb arată că mintea copilului prinde ușor și repede orice lucru bun.',
      'Dovadă este micul Lucian Blaga, care a vorbit curat graiul satului fără greșeli.',
      'De exemplu, copilul care citește de mic știe multe cuvinte și gândește clar.',
      'Deci anii copilăriei sunt foarte prețioși pentru citit și învățare.',
    ]),
    advanced: ord([
      'Acest proverb evidențiază receptivitatea excepțională a minții copilului față de asimilarea cunoștințelor.',
      'Dovadă incontestabilă rămâne Lucian Blaga, care și-a însușit graiul curat al satului anterior primelor rostiri.',
      'Bunăoară, lectura timpurie formează un vocabular nuanțat și o gândire logică impecabilă.',
      'Prin urmare, etapa copilăriei trebuie valorificată intensiv prin curiozitate intelectuală și studiu.',
    ]),
  },
  'pv-ord-07': {
    basic: ord([
      'Proverbul arată că faptele și obiceiurile părinților se văd și la copiii lor.',
      'Așa este în familia Blaga, unde dragostea tatălui pentru cărți și bunătatea mamei l-au crescut pe poet.',
      'Acasă, dacă părinții citesc și muncesc cinstit, și copiii fac la fel.',
      'În concluzie, părinții sunt mereu primul exemplu bun pentru copii.',
    ]),
    advanced: ord([
      'Proverbul sugerează că profilul moral, pasiunile și reperele părinților se transmit firesc descendenților.',
      'Fenomenul devine limpede în familia Blaga, unde pasiunea cărturărească a tatălui și înțelepciunea mamei l-au format pe autor.',
      'În viața cotidiană, exemplul părinților dedicați lecturii și muncii inspiră natural aceleași conduite copiilor.',
      'În concluzie, familia de origine rămâne modelul formativ primordial al destinului nostru.',
    ]),
  },
  'pv-ord-08': {
    basic: ord([
      'Acest proverb arată că vorba caldă rezolvă problemele mai bine decât cearta.',
      'Un exemplu clar este Mama lui Lucian, care l-a luat cu binișorul și l-a ajutat să vorbească.',
      'Și la școală sau acasă, un sfat calm ne convinge mai ușor decât un ton dur.',
      'Așadar, blândețea și calmul au o putere mai mare decât vorbele rele.',
    ]),
    advanced: ord([
      'Acest proverb demonstrează că tactul și blândețea soluționează situațiile delicate mult mai eficient decât severitatea.',
      'Elocvent este gestul Mamei lui Lucian, care a ales să-l ia cu binișorul, dezlegându-i astfel darul rostirii.',
      'Analog, atât în liceu cât și acasă, o observație formulată cu calm convinge mai temeinic decât dojana.',
      'Așadar, bunătatea și măsura dispun de o forță persuasivă superioară reproșului aspru.',
    ]),
  },
  'pv-ord-09': {
    basic: ord([
      'Această idee arată cât de bine este să ascultăm sfaturile bune de la părinți și profesori.',
      'La sfârșitul poveștii lui Aurelian Silvestru, vedem că au noroc elevii care ascultă mentorii.',
      'Azi, un elev serios se gândește la sfatul familiei când face o alegere grea.',
      'Deci arătăm respect atunci când punem în practică sfaturile primite.',
    ]),
    advanced: ord([
      'Această reflecție evidențiază imperativul moral de a prețui și aplica povețele primite de la formatori.',
      'În epilogul parabolei lui Aurelian Silvestru, naratorul elogiază elevii receptivi la îndrumarea mentorilor.',
      'În societatea contemporană, tânărul responsabil își fundamentează opțiunile majore pe înțelepciunea familiei.',
      'Prin urmare, recunoștința autentică se validează prin transpunerea în fapte a lecțiilor asimilate.',
    ]),
  },
  'pv-ord-10': {
    basic: ord([
      'Această idee arată că acasă învățăm primele lucruri bune și simțim iubire.',
      'În cartea lui Blaga, casa din Lancrăm și părinții rămân foarte dragi inimii sale.',
      'Fiecare om se simte liniștit și în siguranță când vine acasă la părinți.',
      'În concluzie, amintirea casei natale ne încălzește sufletul toată viața.',
    ]),
    advanced: ord([
      'Această metaforă subliniază faptul că spațiul familial generează matricea primelor noastre valori și trăiri.',
      'În «Hronicul și cântecul vârstelor», gospodăria din Lancrăm și părinții devin simboluri tutelare ale formării poetului.',
      'Fiecare ființă resimte un sentiment de ocrotire și echilibru revenind în sanctuarul familiei.',
      'În concluzie, memoria casei părintești constituie un reper moral neclintit pe întreaga durată a existenței.',
    ]),
  },
  'pv-ord-11': {
    basic: ord([
      'Ideea lui Nicolae Iorga ne arată că iubirea cere să înțelegi și să accepți celălalt suflet.',
      'Din contră, tăcerea și lipsa de sinceritate între Cristian și Nina din «Lia» aduc suferință.',
      'În viața reală, oamenii nu se mai ceartă când se ascultă cu calm și răbdare.',
      'În concluzie, înțelegerea și grija țin iubirea vie și puternică.',
    ]),
    advanced: ord([
      'Cugetarea lui Nicolae Iorga relevă faptul că iubirea matură transcende egoismul, implicând acceptare și empatie.',
      'Dimpotrivă, blocajul comunicațional dintre Cristian și Nina în romanul «Lia» ilustrează suferința generată de neînțelegere.',
      'În relațiile autentice, tensiunile se atenuează ori de câte ori partenerii manifestă răbdare și receptivitate afectivă.',
      'În concluzie, empatia și comprehensiunea conferă trăinicie legăturii sufletești.',
    ]),
  },
  'pv-ord-12': {
    basic: ord([
      'Această idee arată că iubirea sinceră se dă din suflet și nu așteaptă o plată.',
      'De exemplu, în scrisorile către Eminescu, Veronica Micle îi dorește binele chiar dacă suferă.',
      'Și azi, legăturile adevărate țin prin respect și bunătate, nu prin calcule de interes.',
      'Deci dragostea adevărată se oferă curat, fără egoism.',
    ]),
    advanced: ord([
      'Această maximă exprimă caracterul absolut dezinteresat al iubirii autentice, străină de orice calcul utilitar.',
      'Bunăoară, în corespondența cu Eminescu, Veronica Micle îi dorește senină fericirea chiar în toiul suferinței.',
      'În societatea actuală, relațiile autentice rezistă prin devotament gratuit și considerație, excluzând interesul.',
      'Prin urmare, iubirea veritabilă se manifestă fără condiționări egoiste.',
    ]),
  },
  'pv-ord-13': {
    basic: ord([
      'Propoziția arată că iubirea învinge răul prin blândețe, nu prin forță și certuri.',
      'Acest gând este în poezia lui Vasile Romanciuc, unde iubirea apără lumea cu trandafiri.',
      'În viața de zi cu zi, un gest cald și bun oprește ușor o ceartă.',
      'Așadar, numai dragostea poate păstra bunătatea și omenia în lume.',
    ]),
    advanced: ord([
      'Enunțul sugerează că forța constructivă a iubirii biruie ostilitatea prin blândețe, respingând constrângerea și poruncile.',
      'Acest adevăr liric se degajă din poemul lui Vasile Romanciuc, unde iubirea ocrotește lumea prin «oastea ta de trandafiri».',
      'În existența cotidiană, un gest de toleranță și afecțiune dezamorsează prompt orice conflict.',
      'Așadar, dragostea rămâne unica putere morală capabilă să prezerve omenia.',
    ]),
  },
  'pv-ord-14': {
    basic: ord([
      'Acest gând al Liei din cartea lui Nicolae Rusu face diferența între simpatie și iubirea mare.',
      'Chiar dacă Cristian și Lia se despart, legătura lor rămâne unică în amintirea lor.',
      'Tinerii confundă uneori o emoție de o zi cu iubirea mare care rezistă în timp.',
      'În concluzie, iubirea adevărată este rară și trebuie păzită cu curaj.',
    ]),
    advanced: ord([
      'Această reflecție a Liei din proza lui Nicolae Rusu disociază atracția efemeră de iubirea profundă, irepetabilă.',
      'În pofida separării dintre Cristian și Lia, legătura lor sufletească rămâne unică și nealterată în memorie.',
      'În tinerețe, elanurile pasagere se confundă frecvent cu sentimentul profund, validat exclusiv de proba timpului.',
      'În concluzie, iubirea autentică reprezintă o raritate morală ce merită apărată cu asumare.',
    ]),
  },
  'pv-ord-15': {
    basic: ord([
      'Această idee arată că iubirea bună îi dă omului bucurie și lumină în suflet.',
      'În poezia lui Eminescu «De ce nu-mi vii», iubita luminează mereu viața poetului.',
      'De exemplu, când iubești sincer, devii mai bun, mai cald și mai atent cu toți.',
      'Deci sentimentul adevărat aduce putere pozitivă și mare speranță.',
    ]),
    advanced: ord([
      'Această idee reliefează faptul că dragostea autentică conferă spiritului uman inspirație și lumină interioară.',
      'În elegia eminesciană «De ce nu-mi vii», prezența ființei iubite «înseninează mereu viața sufletului».',
      'Bunăoară, sentimentul autentic înnobilează sensibilitatea tânărului, sporindu-i receptivitatea față de frumos.',
      'Prin urmare, iubirea sinceră devine o sursă inepuizabilă de elevare și speranță.',
    ]),
  },
  'pv-ord-16': {
    basic: ord([
      'Proverbul spune că școala și cărțile îi dau omului o minte de două ori mai clară.',
      'Așa face și profesorul lui George Călinescu, care citește mereu ca să evite ideile banale.',
      'Un elev care citește zilnic înțelege ușor oamenii și scrie clar la examen.',
      'În concluzie, cititul ne deschide mintea și ne ferește de greșeli.',
    ]),
    advanced: ord([
      'Proverbul transmite ideea că instrucția și lectura conferă individului o luciditate dublă în descifrarea lumii.',
      'Acest fapt este elocvent în schița lui George Călinescu, unde protagonistul citește asiduu spre a depăși clișeele.',
      'Un licean obișnuit cu lectura zilnică interpretează subtil realitatea și își argumentează elevat ideile la evaluări.',
      'În concluzie, lectura ne lărgește orizontul intelectual și previne plafonarea spirituală.',
    ]),
  },
  'pv-ord-17': {
    basic: ord([
      'Proverbul spune că învățăm toată viața, nu numai cât mergem la școală.',
      'La fel gândește profesorul din textul lui Călinescu, care citește cu drag și după facultate.',
      'Și azi, un doctor sau un inginer trebuie să citească mereu ca să fie foarte bun.',
      'De aceea, nu trebuie să lăsăm cărțile și curiozitatea după ce terminăm școala.',
    ]),
    advanced: ord([
      'Proverbul consfințește adevărul că procesul cunoașterii se extinde pe întreaga durată a vieții, depășind anii de studii.',
      'Aceeași convingere o apără naratorul călinescian, care aprofundează lectura cu pasiune ulterior obținerii diplomei.',
      'Inclusiv în profesiile moderne exigente, medicul ori inginerul își actualizează neîntrerupt competențele prin studiu.',
      'Prin urmare, exercițiul lecturii și curiozitatea intelectuală nu trebuie abandonate niciodată.',
    ]),
  },
  'pv-ord-18': {
    basic: ord([
      'Vorba lui Miron Costin arată că cititul este și foarte util, și foarte frumos pentru suflet.',
      'La fel, în poezia «Biblioteca» de Nicolae Dabija, din cărți crește o lumină vie.',
      'În timpul liber, o carte bună ne odihnește mai bine decât jocurile pe telefon.',
      'Deci cititul ne dezvoltă mintea și ne aduce bucurie în inimă.',
    ]),
    advanced: ord([
      'Cugetarea cronicarului Miron Costin evidențiază sinteza ideală dintre utilitatea instrucției și desfătarea estetică a lecturii.',
      'În deplin acord, poemul «Biblioteca» de Nicolae Dabija transformă volumele într-o «floare vie» a spiritualității.',
      'În timpul liber, o operă valoroasă asigură o reconfortare sufletească superioară oricărui divertisment efemer.',
      'Prin urmare, lectura răspunde deopotrivă exigenței cognitive și aspirației spre frumos.',
    ]),
  },
  'pv-ord-19': {
    basic: ord([
      'Acest proverb arată legătura clară dintre școală, cărți și succesul în viață.',
      'La Lucian Blaga, tot satul îl respecta pe tatăl său pentru că citea multe cărți.',
      'Un tânăr care învață bine găsește mai ușor o meserie bună și câștigă respect.',
      'În concluzie, timpul dat pentru învățare aduce cele mai bune roade.',
    ]),
    advanced: ord([
      'Acest proverb românesc consacră legătura indisolubilă dintre nivelul de instrucție și împlinirea existențială.',
      'În proza lui Blaga, tatăl se bucura de un prestigiu aparte în comunitate tocmai ca «pasionat om al cărții».',
      'Tânărul temeinic pregătit accede mai sigur la profesia dorită și dobândește considerația semenilor.',
      'În concluzie, investiția perseverentă în propriul capital intelectual produce cele mai durabile roade.',
    ]),
  },
  'pv-ord-20': {
    basic: ord([
      'Această idee ne învață că munca zilnică și corectarea greșelilor duc la succes.',
      'În povestea creionului de la pagina 10, guma care șterge greșelile arată exact acest drum.',
      'La școală, elevul care își verifică greșelile după test ia o notă mai mare data viitoare.',
      'Astfel, munca serioasă și sinceritatea aduc mereu un rezultat bun.',
    ]),
    advanced: ord([
      'Această reflecție evidențiază faptul că perseverența și asumarea lucidă a erorilor garantează desăvârșirea.',
      'În parabola de la pagina 10, ascuțirea creionului și ștergerea greșelilor ilustrează simbolic procesul maturizării.',
      'În parcursul școlar, elevul care își analizează critic erorile înregistrează un progres remarcabil la evaluările următoare.',
      'Astfel, consecvența în efort și onestitatea intelectuală asigură performanța durabilă.',
    ]),
  },
};
