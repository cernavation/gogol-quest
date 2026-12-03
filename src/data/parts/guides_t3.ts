import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T3: TaskGuideData = {
 "taskNumber": 3,
 "title": "Характеристика героя",
 "examFormat": "Caracterizează personajul în 4–5 enunțuri argumentate (с опорой на факты и эпизоды из текста)",
 "maxPoints": 6,
 "algorithm": [
  "Шаг 1 (Кто и откуда): назови имя героя, произведение/автора и его социальную или семейную роль.",
  "Шаг 2 (Внешность и/или главная суть): укажи 1–2 детали внешности или образа из текста (если есть).",
  "Шаг 3 (Черты характера + доказательство эпизодом): назови 2–3 черты характера (прилагательные!) и СРАЗУ подтверди их конкретным поступком или цитатой из текста через «deoarece / fapt demonstrat prin...».",
  "Шаг 4 (Отношение и вывод): вырази своё отношение к герою (Îl admir pe... / Apreciez curajul...) и итог."
 ],
 "templates": [
  {
   "ro": "... este personajul principal al textului «...» de ...",
   "ru": "... — главный герой текста «...» автора ..."
  },
  {
   "ro": "Din punct de vedere moral, el/ea este o persoană (+ adj.), deoarece...",
   "ru": "С моральной точки зрения он/она человек (...), так как..."
  },
  {
   "ro": "Această trăsătură reiese din episodul în care...",
   "ru": "Эта черта проявляется в эпизоде, где..."
  },
  {
   "ro": "De asemenea, dă dovadă de ... când ...",
   "ru": "Также он/она проявляет ... когда ..."
  },
  {
   "ro": "Îl/O admir pe ..., fiindcă reprezintă un model de...",
   "ru": "Я восхищаюсь ..., потому что он/она является примером..."
  }
 ],
 "topMistakes": [
  {
   "mistake": "Пересказывать сюжет вместо анализа черт характера.",
   "fix": "Начинай с прилагательного-черты (grijulie, curios, hotărât) и сразу привязывай 1 факт."
  },
  {
   "mistake": "Путать род и число прилагательных: «Mama este grijuliu» ❌.",
   "fix": "Женский род: «Mama este grijulie, harnică și înțeleaptă». Мужской: «Tata este grijuliu, harnic și înțelept»."
  },
  {
   "mistake": "Писать 1–2 общих фразы без привязки к тексту («El este un băiat bun»).",
   "fix": "Обязательно упоминай конкретный эпизод: врач, буква R, замок из песка, гадание по руке, диплом и книги."
  },
  {
   "mistake": "Забыть выразить личное отношение (когда в условии есть «exprimându-ți atitudinea»).",
   "fix": "Всегда добавляй финальное предложение с «Îl admir / Apreciez / Consider că...»."
  }
 ],
 "strictTeachersLove": [
  "Чёткая 4-шаговая структура без воды, ровно 4–5 полных предложений.",
  "Минимум 3 точных прилагательных характера с правильным согласованием по роду.",
  "Конкретная отсылка к поступку или цитате из текста (не из головы)."
 ],
 "pointsDeductedFor": [
  "Отсутствие примеров/аргументов из текста (характеристика «в пустоту»).",
  "Меньше требуемого числа предложений (напр., 2 вместо 4).",
  "Грубое несогласование прилагательных с родом героя."
 ],
 "examples": [
  {
   "title": "Эталон 1: Мама (Lucian Blaga, стр. 17–18, 33)",
   "source": "Hronicul și cântecul vârstelor",
   "prompt": "Caracterizează-o pe Mama naratorului în 4 enunțuri argumentate.",
   "goodAnswer": "Mama este personajul central al universului familial din fragmentul «Hronicul și cântecul vârstelor» de Lucian Blaga. Ea este o femeie extrem de grijulie și iubitoare, fapt demonstrat atunci când îl duce pe copil la medic din îngrijorare față de muțenia lui. Totodată, Mama dă dovadă de răbdare și înțelepciune, reușind să-l înduplece cu binișorul pe Lucian să rostească primele cuvinte. O admir profund pentru devotamentul ei matern și pentru puterea cu care a ținut rânduielile casei.",
   "explanationRu": "4 чётких предложения: кто она → забота + эпизод с врачом → терпение и мудрость + уговоры заговорить → личное отношение."
  },
  {
   "title": "Эталон 2: Молодой профессор (George Călinescu, стр. 67–68)",
   "source": "Tot mai înveți, maică?",
   "prompt": "Caracterizează-l pe tânărul profesor în 4 enunțuri.",
   "goodAnswer": "Tânărul narator din textul lui George Călinescu este un profesor licențiat, care locuiește în gazdă la o bătrână. El este un om pasionat de lectură și cultivat, deoarece își petrece zilele citind din plăcere și cutreierând librăriile. În relația cu gazda, naratorul demonstrează răbdare, modestie și politețe, plătind chiria anticipat și răspunzând calm la întrebările ei sâcâitoare. Îl apreciez pentru dragostea autentică față de cărți și pentru convingerea că omul învață toată viața.",
   "explanationRu": "Включены статус, главные черты (pasionat de lectură, răbdător, modest, politicos), факты из текста и личная оценка."
  }
 ]
};
