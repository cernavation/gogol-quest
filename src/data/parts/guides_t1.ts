import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T1: TaskGuideData = {
 "taskNumber": 1,
 "title": "Синонимы в контексте",
 "examFormat": "Rescrie enunțul, înlocuind cuvintele subliniate cu sinonime potrivite contextului (формат стр. 57 № 11)",
 "maxPoints": 6,
 "algorithm": [
  "Прочитай всё предложение целиком, а не вырывай подчёркнутое слово по отдельности.",
  "Определи ЧАСТЬ РЕЧИ подчёркнутого слова: существительное меняй ТОЛЬКО на существительное, глагол — на глагол, прилагательное — на прилагательное, наречие — на наречие.",
  "Проверь грамматическую форму: число, род, артикль, время глагола и возвратность (a se / a-și)! Например, «se duc» → «pleacă» (3 л. мн. ч.), «a înălțat» → «a ridicat» (прош. вр.).",
  "Перепиши ВСЁ предложение целиком, подставив синонимы (на экзамене часто снижают балл, если выписать только пары через тире вместо переписывания фразы!).",
  "Если слово имеет несколько значений (например, «rost», «caută», «pune»), проверь по смыслу предложения, подходит ли замена."
 ],
 "templates": [
  {
   "ro": "barem = măcar",
   "ru": "хотя бы",
   "usage": "Нередко путают с «barem de evaluare» (шкала оценивания) — смотри контекст! (стр. 17, 19)"
  },
  {
   "ro": "nădejde = speranță",
   "ru": "надежда",
   "usage": "Хит у Благи (стр. 17)"
  },
  {
   "ro": "vrednic = demn",
   "ru": "достойный",
   "usage": "Встречается и у Благи, и в повторении стр. 57"
  },
  {
   "ro": "primejdie = pericol",
   "ru": "опасность",
   "usage": "Часто проверяется в паре (стр. 17, 57)"
  },
  {
   "ro": "intrigat = contrariat / îngrijorat / uimit",
   "ru": "заинтригован, обеспокоен",
   "usage": "Из текста Кэлинеску (стр. 68)"
  },
  {
   "ro": "a descoase = a iscodi / a chestiona",
   "ru": "выпытывать, расспрашивать",
   "usage": "Не путать со значением «распороть»! (стр. 65, 68)"
  }
 ],
 "topMistakes": [
  {
   "mistake": "Выписать только слово = синоним вместо переписывания всего предложения.",
   "fix": "Всегда читай «Rescrie enunțul...» и переписывай предложение полностью."
  },
  {
   "mistake": "Потерять время глагола или число существительного («s-au dus» → «pleacă»).",
   "fix": "Сохраняй точную форму: «s-au dus» → «au plecat»; «împrejmuite» → «îngrădite»."
  },
  {
   "mistake": "Использовать разговорное русское калькирование или неподходящий стиль.",
   "fix": "Помни: «a citi» = «a lectura», «a rectifica» = «a corecta», «cusur» = «defect»."
  },
  {
   "mistake": "Поменять часть речи («durere» → «dureros»).",
   "fix": "Существительное «durere» меняем на «suferință / chin», но не на прилагательное."
  },
  {
   "mistake": "Перепутать омонимы («barem» = хотя бы vs критерий; «semăna» = был похож vs сеял).",
   "fix": "Всегда переведи предложение в голове, прежде чем подставлять синоним."
  }
 ],
 "strictTeachersLove": [
  "Полностью переписанное предложение без потери смысла и знаков препинания.",
  "Точное совпадение части речи, падежа, артикля и времени глагола.",
  "Подчёркивание или аккуратное выделение заменённых слов в обновлённом предложении."
 ],
 "pointsDeductedFor": [
  "Отсутствие полного предложения (написаны только отдельные слова).",
  "Несогласованный артикль или число после замены (напр., «o mirare» → «uimirea»).",
  "Неверная форма глагола (инфинитив вместо личной формы)."
 ],
 "examples": [
  {
   "title": "Эталон 1 (Honoré de Balzac, стр. 57 № 11)",
   "source": "Учебник стр. 57",
   "prompt": "Dragostea își are instinctul său, ea știe să găsească drumul inimii, așa cum cea mai plăpândă gâză merge spre floarea ei cu o dorință de nestăvilit, ce nu se înspăimântă de nimic.",
   "badAnswer": "plăpândă = slabă; de nestăvilit = mare; nu se înspăimântă = frică.",
   "goodAnswer": "Dragostea își are simțul său, ea știe să afle calea inimii, așa cum cea mai fragilă insectă se îndreaptă spre floarea ei cu o dorință de neoprit, ce nu se teme de nimic.",
   "explanationRu": "Все слова заменены в нужной форме и том же роде/числе: plăpândă → fragilă/gingașă (ж.р.), gâză → insectă, de nestăvilit → de neoprit/puternică, nu se înspăimântă → nu se teme."
  },
  {
   "title": "Эталон 2 (Lucian Blaga, стр. 27 № 3)",
   "source": "Учебник стр. 27",
   "prompt": "M-am uitat pe un ochi de fereastră înăuntru, să iscodesc dacă Rafira ne-a părăsit cu adevărat.",
   "goodAnswer": "Am privit pe un ochi de fereastră în interior, să cercetez (aflu) dacă Rafira ne-a lăsat într-adevăr.",
   "explanationRu": "«înăuntru» (наречие) → «în interior»; «să iscodesc» (conjunctiv) → «să cercetez / să verific»; «ne-a părăsit» → «ne-a lăsat»; «cu adevărat» → «într-adevăr»."
  }
 ]
};
