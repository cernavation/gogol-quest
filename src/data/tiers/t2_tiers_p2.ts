import type { VocabLevel } from '../../types/vocab';
import type { VerbTierOverride } from './t2_tiers_p1';

export const VERB_TIERS_P2: Record<string, Partial<Record<VocabLevel, VerbTierOverride>>> = {
  // === Task 2.3: form (v-form-01..30) ===
  'v-form-01': {
    basic: { sentenceRo: 'Mama ___ la oraș cu fiul ei la medic.' },
    advanced: { sentenceRo: 'Cuprinsă de neliniște, Mama ___ la oraș cu Lucian spre a consulta medicul.' },
  },
  'v-form-02': {
    basic: { sentenceRo: 'Băiatul ___ cu drag de ziua când a spus primul «r».' },
    advanced: { sentenceRo: 'Memorialistul ___ cu profundă satisfacție de izbânda rostirii primului «r».' },
  },
  'v-form-03': {
    basic: { sentenceRo: 'Lia a vrut ___ de iubirea cea mare cu Cristian.' },
    advanced: { sentenceRo: 'Protagonista năzuia ___ din plin de pasiunea împărtășită alături de Cristian.' },
  },
  'v-form-04': {
    basic: { sentenceRo: 'Poetul Lucian Blaga ___ la 9 mai 1895 în satul Lancrăm.' },
    advanced: { sentenceRo: 'Marele gânditor și poet Lucian Blaga ___ la 9 mai 1895 în Lancrămul ardelean.' },
  },
  'v-form-05': {
    basic: { sentenceRo: 'Eu ___ cultura la bibliotecă, citind zilnic cărți bune.' },
    advanced: { sentenceRo: 'În anii de ucenicie spirituală, eu ___ cultura citind necontenit opere esențiale.' },
  },
  'v-form-06': {
    basic: { sentenceRo: 'Biblioteca a fost locul unde eu ___ cu gânduri și cărți bune.' },
    advanced: { sentenceRo: 'Sala de lectură a devenit sanctuarul unde eu ___ spiritual cu mari capodopere.' },
  },
  'v-form-07': {
    basic: { sentenceRo: 'Atunci eu ___ în caiet toate titlurile bune din bibliotecă.' },
    advanced: { sentenceRo: 'Sistematic, atunci eu ___ la fișier absolut toate titlurile prețioase existente.' },
  },
  'v-form-08': {
    basic: { sentenceRo: 'Eu ___ de mulți eroi buni din cărțile citite.' },
    advanced: { sentenceRo: 'Încă din tinerețe, eu ___ iremediabil de nenumărate destine și caractere literare.' },
  },
  'v-form-09': {
    basic: { sentenceRo: 'Dacă tu ___ bine, vezi legătura între viață și cărți.' },
    advanced: { sentenceRo: 'Dacă tu ___ lucid, poți stabili o paralelă convingătoare între existență și literatură.' },
  },
  'v-form-10': {
    basic: { sentenceRo: 'Toamna târziu, bruma ___ rece peste vii și câmpuri.' },
    advanced: { sentenceRo: 'În amurgul toamnei târzii, bruma argintie ___ tăcut peste viile pustii.' },
  },
  'v-form-11': {
    basic: { sentenceRo: 'Mai ții minte cum pe-atunci noi ___ fericiți prin pădure?' },
    advanced: { sentenceRo: 'Mai evocă inima ta cum pe-atunci noi ___ tăcuți prin văi și lunci?' },
  },
  'v-form-12': {
    basic: { sentenceRo: 'Tu trebuie ___ cu respect la propria ta operă.' },
    advanced: { sentenceRo: 'Se cuvine ca tu ___ la propria-ți creațiune ca la o ființă venerată.' },
  },
  'v-form-13': {
    basic: { sentenceRo: 'Această decizie grea eu ___ singură din respect pentru tine.' },
    advanced: { sentenceRo: 'Această renunțare dureroasă eu ___ lucid din considerație față de liniștea ta.' },
  },
  'v-form-14': {
    basic: { sentenceRo: 'Omul trebuie ___ lucrurile dragi în inimă, nu în buzunar.' },
    advanced: { sentenceRo: 'Fiecare ființă trebuie ___ comorile autentice în sanctuarul propriului suflet.' },
  },
  'v-form-15': {
    basic: { sentenceRo: 'Nu îți fie rușine ___ și să îți repari greșelile.' },
    advanced: { sentenceRo: 'Nu șovăi ___ deschis propriile scăpări, rectificându-le cu demnitate.' },
  },
  'v-form-16': {
    basic: { sentenceRo: 'Eu ___ puțin să nu spun ceva greșit acum.' },
    advanced: { sentenceRo: 'Mărturisesc sincer că eu ___ să nu-mi pierd luciditatea sub presiunea emoției.' },
  },
  'v-form-17': {
    basic: { sentenceRo: 'Am vrut să strig tare: «Lia, ___ o clipă lângă mine!»' },
    advanced: { sentenceRo: 'Împins de un elan irezistibil, am strigat: «Lia, ___ o clipă!»' },
  },
  'v-form-18': {
    basic: { sentenceRo: 'Cristian urmează ___ peste câteva zile cu Nina.' },
    advanced: { sentenceRo: 'Peste doar câteva zile, Cristian urmează ___ oficial cu logodnica sa Nina.' },
  },
  'v-form-19': {
    basic: { sentenceRo: 'La prima întâlnire în magazin, Lia ___ foarte rece și mândră.' },
    advanced: { sentenceRo: 'Încă de la întâlnirea inaugurală din magazin, Lia ___ enigmatic și distant.' },
  },
  'v-form-20': {
    basic: { sentenceRo: 'Oamenii vorbesc mult de reguli, dar uneori ___.' },
    advanced: { sentenceRo: 'Aparențele mondene reclamă respectabilitate formală, însă mulți interlocutori ___.' },
  },
  'v-form-21': {
    basic: { sentenceRo: 'Doctorul care ___ diploma nu mai deschide nicio carte.' },
    advanced: { sentenceRo: 'Medicul care ___ licența universitară abandonează ulterior orice studiu științific.' },
  },
  'v-form-22': {
    basic: { sentenceRo: 'Fosta studentă a terminat școala, ___ și nu mai citește nimic.' },
    advanced: { sentenceRo: 'Fosta chiriașă a absolvit facultatea, ___ și a renunțat definitiv la lectură.' },
  },
  'v-form-23': {
    basic: { sentenceRo: 'Acum ___ și dumneata pe treabă, că ai terminat școala!' },
    advanced: { sentenceRo: 'Acum mai ___ și dumneata pe rânduiala vieții, că a trecut vremea studiului!' },
  },
  'v-form-24': {
    basic: { sentenceRo: 'Îmi ___ în gând să devin cândva arhitect de biserici.' },
    advanced: { sentenceRo: 'Cu ambiție copilărească, îmi ___ în gând să devin «zidar de biserici», adică arhitect.' },
  },
  'v-form-25': {
    basic: { sentenceRo: 'Fetița veselă, care ___ pașii prin bucătărie, a căzut jos.' },
    advanced: { sentenceRo: 'Micuța Lelia, care ___ zburdălnicia nevinovată prin bucătărie, s-a împiedicat tragic.' },
  },
  'v-form-26': {
    basic: { sentenceRo: 'Orice elev bun vrea ___ greșelile înainte de examen.' },
    advanced: { sentenceRo: 'Fiecare candidat responsabil năzuiește ___ eventualele erori anterior evaluării.' },
  },
  'v-form-27': {
    basic: { sentenceRo: 'Gazda a văzut rafturile și ___ de atâtea cărți noi.' },
    advanced: { sentenceRo: 'Intrând în odaie, bătrâna a cercetat rafturile și ___ de mulțimea volumelor.' },
  },
  'v-form-28': {
    basic: { sentenceRo: 'Când ___ cât de frumoasă este iubirea, m-am bucurat mult.' },
    advanced: { sentenceRo: 'De la început, când ___ ce lumină s-a pogorât în sufletul meu, m-am bucurat senin.' },
  },
  'v-form-29': {
    basic: { sentenceRo: 'După ce a văzut diploma, bătrâna ___ că tânărul chiar este profesor.' },
    advanced: { sentenceRo: 'Examinând documentele universitare, gazda ___ deplin că chiriașul este profesor licențiat.' },
  },
  'v-form-30': {
    basic: { sentenceRo: 'Elevii din clasă ___ recunoștința față de doamna bibliotecară.' },
    advanced: { sentenceRo: 'Membrii Cercului literar ___ profunda recunoștință față de sprijinul bibliotecarei.' },
  },

  // === Task 2.4: error_hardcore (v-err-01..30) ===
  'v-err-01': {
    basic: { sentenceRo: '❌ Elevul își prezintă lucrarea sa la școală.' },
  },
  'v-err-02': {
    advanced: { sentenceRo: '❌ Memorialistul s-a amintit cu duioșie de jocurile tovarășilor din Lancrăm.' },
  },
  'v-err-03': {
    basic: {
      sentenceRo: '❌ Fiecare elev trebuie să-și știe obligațiile sale.',
      correctAnswer: 'să-și știe obligațiile',
      acceptedAnswers: ['să-și știe obligațiile', 'Fiecare elev trebuie să-și știe obligațiile.'],
    },
  },
  'v-err-04': {
    advanced: { sentenceRo: '❌ Bătrânul Simion a întors de la Viena purtând un orologiu auriu.' },
  },
  'v-err-06': {
    advanced: { sentenceRo: '❌ Liceenii se prezintă excelent? Da, ei și-au prezentat la concursul literar.' },
  },
  'v-err-07': {
    advanced: { sentenceRo: '❌ Protagonistul s-a înțeles eroarea comisă și a solicitat iertare.' },
  },
  'v-err-08': {
    advanced: { sentenceRo: '❌ Copilul sfios și-a uitat spre mama sa cu ochi limpezi și înțelegători.' },
  },
  'v-err-10': {
    advanced: { sentenceRo: '❌ Cei doi parteneri înțeleg armonios și cooperează responsabil în proiect.' },
  },
  'v-err-11': {
    advanced: { sentenceRo: '❌ Mama și-a bucurat profund când fiul ei a rostit primele cuvinte articulate.' },
  },
  'v-err-12': {
    advanced: { sentenceRo: '❌ Epistolierea își exprimă trăirile sale autentice în paginile scrisorii.' },
  },
  'v-err-13': {
    advanced: { sentenceRo: '❌ Lia s-a dat seama tardiv de suferința provocată prin jocul ei ironic.' },
  },
  'v-err-14': {
    advanced: { sentenceRo: '❌ Copilul sfios își temea să rostească sunete în prezența străinilor.' },
  },
  'v-err-15': {
    advanced: { sentenceRo: '❌ Tânărul cărturar își schimbă opinia sa după replica ironică a gazdei.' },
  },
  'v-err-16': {
    advanced: { sentenceRo: '❌ Medicul s-a luat diploma universitară și a abandonat definitiv lectura.' },
  },
  'v-err-17': {
    advanced: { sentenceRo: '❌ Copilul curios a furișat tăcut în salon să asculte orologiul vienez.' },
  },
  'v-err-18': {
    advanced: { sentenceRo: '❌ Protagonistul și-a pierdut calmul său în timpul confruntării tensionate.' },
  },
  'v-err-19': {
    advanced: { sentenceRo: '❌ Opera contemporană semnată de Nicolae Rusu își numește «Lia».' },
  },
  'v-err-21': {
    advanced: { sentenceRo: '❌ Candidatul și-a pregătit conștiincios pentru evaluarea semestrială.' },
  },
  'v-err-22': {
    advanced: {
      sentenceRo: '❌ Colega s-a pregătit alocuțiunea ei cu o minuțiozitate exemplară.',
      correctAnswer: 'și-a pregătit alocuțiunea',
      acceptedAnswers: ['și-a pregătit alocuțiunea', 'Colega și-a pregătit alocuțiunea cu o minuțiozitate exemplară.'],
    },
  },
  'v-err-23': {
    advanced: { sentenceRo: '❌ Copilul Lucian a împrietenit sincer cu Vasile, Roman și Adam în sat.' },
  },
  'v-err-24': {
    advanced: { sentenceRo: '❌ Copilul visător s-a pus în cap să devină zidar de biserici.' },
  },
  'v-err-26': {
    advanced: { sentenceRo: '❌ Între obște și oraș și-a iscat un litigiu îndelungat.' },
  },
  'v-err-27': {
    advanced: { sentenceRo: '❌ Cristian și-a dus grăbit spre gară spre a o revedea pe Lia.' },
  },
  'v-err-28': {
    advanced: { sentenceRo: '❌ Naratorul se imaginează nostalgică reîntâlnirea cu tovarășii din sat.' },
  },
  'v-err-29': {
    advanced: { sentenceRo: '❌ Bătrâna bănuitoare și-a convins într-un final că tânărul este profesor.' },
  },
};
