import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T6: TaskGuideData = {
 "taskNumber": 6,
 "title": "Грамматика (Verb / Pronume / Adjectiv / Substantiv)",
 "examFormat": "Analiză gramaticală și exerciții de aplicare (строго темы учебника 10 кл., стр. 6–68)",
 "maxPoints": 8,
 "algorithm": [
  "Для АДЪЕКТИВА (стр. 15, 20–23): определи тип (4/3/2/1 формы), согласуй в роде, числе, падеже (в препозиции артикль переходит на прилагательное: «buna soră», «dulcelui grai»!) и проверь степень сравнения.",
  "Для МЕСТОИМЕНИЯ (стр. 35–37, 47–48): различи Dativ (кому? îmi/îți/îi/ne/vă/le) и Acuzativ (кого? mă/te/îl/o/ne/vă/îi/le), поставь дефис (cratima) при слитном произношении и элизии гласного (m-a, l-am, nu-l, să-i, dă-mi), проверь вежливые формы (dumneata/dumitale/dumneavoastră) и усилительные (însumi/însămi/însuși/însăși).",
  "Для СУЩЕСТВИТЕЛЬНОГО (стр. 7, 9, 19, 31, 44, 68): проверь род (в т. ч. neutru: un tablou – două tablouri), артикль (hotărât/nehotărât), родительный падеж (istoria țării / al unei fiice) и различай омографы/омофоны (ácele/acele, mobilă/mobílă, altă dată/altădată, de mult/demult).",
  "Для ГЛАГОЛА (повторение стр. 7–8, 9): Prezent, Perfectul compus (am/ai/a/am/ați/au + participiu), Imperfect (-am/-ai/-a/-am/-ați/-au), Conjunctiv (să + verb, в 3-м лице меняется окончание: lucrează → să lucreze, citește → să citească!)."
 ],
 "templates": [
  {
   "ro": "Dativ neacc.: îmi / îți / îi / ne / vă / le",
   "ru": "кому? (mi-a dat, ți-am spus, i-am scris, să-i dau)"
  },
  {
   "ro": "Acuzativ neacc.: mă / te / îl / o / ne / vă / îi / le",
   "ru": "кого? что? (m-a văzut, l-am citit, am văzut-o, nu-l scriu)"
  },
  {
   "ro": "Pron. de întărire: însumi / însămi / însuși / însăși / înșiși / însele",
   "ru": "сам / сама / сами (строго по роду и числу!)"
  },
  {
   "ro": "Cratima obligatorie: nu-l, n-o, m-a, l-am, să-i, dă-mi, ducându-l",
   "ru": "дефис при элизии или энклитике"
  }
 ],
 "topMistakes": [
  {
   "mistake": "Писать местоимение «o» перед глаголом в Perfectul compus: «o am văzut» ❌.",
   "fix": "Женский род «o» в Perfectul compus ВСЕГДА идёт ПОСЛЕ причастия через дефис: «am văzut-o», «am admirat-o» ✅!"
  },
  {
   "mistake": "Путать «altă dată» (в другой раз) и «altădată» (когда-то в прошлом).",
   "fix": "Стр. 68: «Altă dată (в другой раз) mă ispitea...» vs «Altădată (некогда) oamenii citeau mai mult»."
  },
  {
   "mistake": "Путать «de mult» (давно / долго по времени) и «demult» (в старые времена).",
   "fix": "Стр. 68: «am terminat de mult» (закончил давно/уже много времени прошло) vs «demult» (в старину)."
  },
  {
   "mistake": "Ошибаться в 3-м лице Conjunctiv: «el trebuie să citește» ❌.",
   "fix": "После «să» в 3-м лице всегда особая форма: să citească, să scrie, să meargă, să fie, să aibă."
  },
  {
   "mistake": "Согласование усилительного местоимения: «Ea însuși a spus» ❌.",
   "fix": "Для «ea» (ж. р. ед. ч.) только «însăși» (стр. 37): «Ea însăși se simțea...»."
  }
 ],
 "strictTeachersLove": [
  "Точная постановка дефиса (cratima) в формах типа «mi-ai», «ți-am», «l-a», «să-i», «n-am».",
  "Безошибочное место «-o» после причастия (am citit-o) и в будущем/конъюнктиве (s-o văd / o voi vedea).",
  "Правильное согласование прилагательных в родительном/дательном падеже (unei fete bune, fiecărui copil curios)."
 ],
 "pointsDeductedFor": [
  "Пропущенный или лишний дефис (ma văzut вместо m-a văzut).",
  "Неправильная форма глагола в Imperfect (el era, ei erau — не «el eram»!).",
  "Смешение «al/a/ai/ale» в родительном падеже (cartea al băiatului ❌ → cartea băiatului ✅)."
 ],
 "examples": [
  {
   "title": "Эталон 1: Местоимения с дефисом (стр. 47–48)",
   "source": "Учебник стр. 47–48",
   "prompt": "Преобразуй «citesc poezia» в отрицание, Perfectul compus, Conjunctiv и Imperativ.",
   "goodAnswer": "o citesc → nu o citesc → am citit-o → vreau s-o citesc → Citește-o! / Nu o citi!",
   "explanationRu": "В отличие от «îl» (nu-l, l-am, să-l), местоимение «o» в Perfectul compus ставится в конце через дефис («am citit-o»), а после «să» сливается как «s-o»."
  },
  {
   "title": "Эталон 2: Склонение прилагательного (стр. 21–22)",
   "source": "Учебник стр. 21–22",
   "prompt": "Раскрой скобки в G./D.: «copia fidelă a mamei (înțelegător)», «Începuturile stau sub semnul unei (fabulos) absențe».",
   "goodAnswer": "a mamei înțelegătoare; unei fabuloase absențe.",
   "explanationRu": "В родительном-дательном женского рода единственного числа прилагательное принимает форму множественного числа женского рода (-e/-oare): «absențe» → «fabuloase», «mamei» → «înțelegătoare»."
  }
 ]
};
