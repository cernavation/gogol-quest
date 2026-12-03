import type { GrammarExercise } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type GrammarTierOverride = Partial<
  Pick<GrammarExercise, 'promptRu' | 'sentenceRo' | 'options' | 'correctAnswer' | 'acceptedAnswers' | 'hintRu'>
>;

export const GRAMMAR_TIERS: Record<string, Partial<Record<VocabLevel, GrammarTierOverride>>> = {
  'gr-adj-01': {
    advanced: { sentenceRo: 'O babă era cumsecade. / Niște intelectuali păreau cumsecade.' },
  },
  'gr-adj-04': {
    basic: {
      sentenceRo: 'În grădină am auzit povești (frumos) și (real).',
      options: ['frumoși și reali', 'frumoasă și reală', 'frumoase și reale', 'frumoase și real'],
      correctAnswer: 'frumoase și reale',
      acceptedAnswers: ['frumoase și reale'],
    },
    advanced: { sentenceRo: 'Sub castanul bătrân circulau istorisiri (fabulos) și (real).' },
  },
  'gr-adj-05': {
    basic: { sentenceRo: 'Poezia ___ ne vorbește despre iubire.' },
    advanced: { sentenceRo: 'Creația lirică ___ ilustrează sublimul dorului romantic.' },
  },
  'gr-adj-06': {
    basic: { sentenceRo: 'Un elev ___ nu este respectat în clasă.' },
    advanced: { sentenceRo: 'Un comportament ___ contravine normelor de urbanitate civică.' },
  },
  'gr-adj-07': {
    basic: { sentenceRo: 'Copilăria stătea sub semnul unei ___ tăceri. (fabulos)' },
    advanced: { sentenceRo: 'Începuturile memorialistului stau sub semnul unei ___ absențe a cuvântului. (fabulos)' },
  },
  'gr-adj-08': {
    basic: { sentenceRo: 'Bunei și ___ mame nu îi este greu să ajute. (iubitor)' },
    advanced: { sentenceRo: 'Adevăratei și ___ mame niciodată nu îi este greu să-și călăuzească fiul. (iubitor)' },
  },
  'gr-adj-09': {
    basic: { sentenceRo: 'Lucram cu niște unelte ___. (comunicativ)' },
    advanced: { sentenceRo: 'Orice exercițiu al uneltelor ___ îi dezvolta capacitatea de expresie. (comunicativ)' },
  },
  'gr-adj-10': {
    basic: { sentenceRo: 'Acesta este [cel mai bun] sfat de la mama.' },
    advanced: { sentenceRo: 'Acesta rămâne [cel mai bun] îndemn primit vreodată de la mentori.' },
  },
  'gr-adj-11': {
    basic: { sentenceRo: 'Această carte este [tot așa de bună] ca prima.' },
    advanced: { sentenceRo: 'Romanul «Lia» se dovedește [tot așa de captivant] ca memorialistica blagiană.' },
  },
  'gr-adj-12': {
    basic: { sentenceRo: 'Fetița era [nespus de dulce].' },
    advanced: { sentenceRo: 'Lelia era [nespus de grațioasă], iar copilul avea o rostire [grozav de curată].' },
  },
  'gr-adj-13': {
    basic: { sentenceRo: 'În centru s-a deschis o școală ___.' },
    advanced: { sentenceRo: 'În centrul metropolei a fost inaugurată o bibliotecă ___.' },
  },
  'gr-adj-14': {
    advanced: { sentenceRo: 'Adolescentul păstra mereu o privire ageră și ___.' },
  },
  'gr-adj-15': {
    advanced: { sentenceRo: 'Noul coleg manifestă un temperament deschis și profund ___.' },
  },
  'gr-adj-16': {
    advanced: { sentenceRo: 'Am reîntâlnit doi ___ tovarăși ai familiei din Lancrăm.' },
  },
  'gr-adj-17': {
    advanced: { sentenceRo: 'Întreaga viață să îi rămâi recunoscător ___ tată pentru sacrificii. (neobosit)' },
  },
  'gr-adj-18': {
    advanced: { sentenceRo: 'Evocările ___ străbunici trezeau emoție în sânul familiei. (înțelept)' },
  },
  'gr-pr-01': {
    basic: { sentenceRo: 'Băiatul citește mult. Tatăl ___ dă un bun exemplu.' },
    advanced: { sentenceRo: 'Copilul descifrează lumea. Tatăl său ___ oferă un veritabil model cărturăresc.' },
  },
  'gr-pr-02': {
    basic: { sentenceRo: 'Lucian și Rafira se joacă. Lionel ___ face o glumă.' },
    advanced: { sentenceRo: 'Lucian și Rafira cultivau o legătură curată. Fratele mai mare ___ născocește o farsă.' },
  },
  'gr-pr-03': {
    basic: {
      sentenceRo: 'Casa avea camere mari. Tata nu ___ folosea zilnic.',
      hintRu: '«Camere» (o cameră – două camere) — женский род мн. ч.; на вопрос «кого/что? их» отвечает форма Acuzativ.',
    },
    advanced: { sentenceRo: 'Șura cuprindea odăi spațioase și misterioase. Tata nu ___ întreținea ordonat.' },
  },
  'gr-pr-04': {
    basic: { sentenceRo: 'Eu ___ mă bucuram când citea tata.' },
    advanced: { sentenceRo: 'Eu ___ mă simțeam fascinat de pasiunea neobosită a tatălui.' },
  },
  'gr-pr-05': {
    basic: { sentenceRo: 'Ea ___ era fericită în lumea ei liniștită.' },
    advanced: { sentenceRo: 'Ea ___ vibra profund în acea atmosferă tainică a serilor de lectură.' },
  },
  'gr-pr-06': {
    advanced: { sentenceRo: 'Noi ___ rămâneam uimiți de înțelepciunea firească a mamei.' },
  },
  'gr-pr-07': {
    advanced: { sentenceRo: 'Nici vouă ___ nu v-ar fi indiferentă tăcerea prelungită a mamei.' },
  },
  'gr-pr-09': {
    basic: {
      promptRu: 'Замените выделенное дополнение «mesajul» местоимением в Perfectul compus (стр. 47 № 37):',
      sentenceRo: 'am scris mesajul → ___',
      hintRu: '«Un mesaj – două mesaje» в ед. ч. согласуется как мужской род («l-» перед «am»).',
    },
  },
  'gr-vb-01': {
    advanced: { sentenceRo: 'În anii copilăriei, eu nu prea (a avea – imperfect) volume tipărite acasă.' },
  },
  'gr-vb-02': {
    advanced: { sentenceRo: 'Pasiunea literară m-a determinat (a ajunge – conjunctiv prezent) scriitorul de azi.' },
  },
  'gr-vb-03': {
    advanced: { sentenceRo: 'Adevărata mea casă spirituală (a fi – perfectul compus) dintotdeauna Biblioteca.' },
  },
  'gr-vb-14': {
    advanced: { sentenceRo: 'Un dascăl autentic trebuie ___ deopotrivă exigent și tolerant.' },
  },
  'gr-vb-15': {
    advanced: { sentenceRo: 'Unchiul Nicanor ___ o pauză semnificativă, privindu-și solemn nepotul.' },
  },
  'gr-vb-16': {
    advanced: { sentenceRo: 'Lia a decis ___ o epistolă lămuritoare înainte de sosirea la Chișinău.' },
  },
  'gr-vb-20': {
    advanced: { sentenceRo: 'Fiecare licean cultivat se cuvine ___ zilnic spre a-și nuanța exprimarea. (a lectura)' },
  },
};
