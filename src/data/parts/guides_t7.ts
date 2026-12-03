import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T7: TaskGuideData = {
 "taskNumber": 7,
 "title": "Пословица (Proverb в 4 предложениях)",
 "examFormat": "Comentează în patru enunțuri semnificația proverbului, raportându-l la mesajul textului (формат стр. 27 № 8)",
 "maxPoints": 6,
 "algorithm": [
  "Предложение 1 (Смысл пословицы): объясни своими словами главную идею пословицы («Proverbul dat ne învață că... / Această afirmație sugerează ideea că...»).",
  "Предложение 2 (Связь с текстом): покажи, как эта мудрость проявляется в изученном тексте или у конкретного героя («Această idee se regăsește și în textul «...», unde...»).",
  "Предложение 3 (Пример из жизни / аргумент): приведи конкретный пример из жизни, дружбы, семьи или учёбы («În viața de zi cu zi, observăm că... / De exemplu, ...»).",
  "Предложение 4 (Вывод): подведи итог 1 сильным предложением («Așadar / Prin urmare, trebuie să reținem că...»)."
 ],
 "templates": [
  {
   "ro": "Proverbul «...» evidențiază importanța ... în viața fiecărui om.",
   "ru": "Пословица «...» подчёркивает важность ... в жизни каждого человека."
  },
  {
   "ro": "Această înțelepciune se reflectă clar și în textul citit, deoarece personajul...",
   "ru": "Эта мудрость ясно отражается и в прочитанном тексте, так как герой..."
  },
  {
   "ro": "În viața reală, un exemplu elocvent este situația în care...",
   "ru": "В реальной жизни ярким примером служит ситуация, когда..."
  },
  {
   "ro": "În concluzie, acest proverb ne îndeamnă să prețuim ... și să ...",
   "ru": "В заключение эта пословица призывает нас ценить ... и ..."
  }
 ],
 "topMistakes": [
  {
   "mistake": "Написать 1–2 предложения или 7–8 вместо строго 4 предложений.",
   "fix": "Посчитай точки в конце! Должно быть ровно 4 логически связанных предложения."
  },
  {
   "mistake": "Забыть привязать пословицу к тексту (хотя в задании есть «referindu-te la text»).",
   "fix": "2-е предложение обязательно посвяти герою или ситуации из текста."
  },
  {
   "mistake": "Буквально толковать метафору («că prietenii sunt ca mâna stângă și dreaptă» без смысла).",
   "fix": "Сразу переводи метафору в моральное понятие: loialitate, sprijin reciproc, respect, lectură."
  }
 ],
 "strictTeachersLove": [
  "Соблюдение точной структуры «4 предложения = 4 логических шага».",
  "Явная связка с прочитанным текстом и собственным жизненным примером.",
  "Слова-маркеры связности (Astfel, În același timp, De exemplu, Prin urmare)."
 ],
 "pointsDeductedFor": [
  "Нарушение объёма (меньше 4 предложений).",
  "Отсутствие ссылки на текст, если этого требует условие.",
  "Тавтология («învață... învață...», «este... este...»)."
 ],
 "examples": [
  {
   "title": "Эталон 1: О дружбе (стр. 27 № 8)",
   "source": "Учебник стр. 27 (Blaga)",
   "prompt": "Comentează în 4 enunțuri: «Prietenia este un lucru atât de sfânt, încât, chiar dacă va dura o singură zi, ea nu trebuie uitată niciodată», referindu-te la text.",
   "goodAnswer": "1) Această afirmație subliniază valoarea profundă a prieteniei autentice, care lasă o urmă de neșters în sufletul omului, indiferent de durata ei.\n2) Ideea se reflectă și în fragmentul lui Lucian Blaga, unde copilul nu uită legătura cu Rafira și păstrează amintirile luminoase despre prietenii săi de joacă.\n3) În viața de zi cu zi, chiar și o prietenie scurtă din copilărie sau din tabără ne poate oferi sprijin și lecții prețioase de loialitate.\n4) Prin urmare, trebuie să prețuim fiecare om care ne-a fost alături și să păstrăm recunoștința în inimă.",
   "explanationRu": "Ровно 4 предложения: смысл → связь с Благой (Рафира и друзья) → жизненный пример → вывод."
  },
  {
   "title": "Эталон 2: О чтении и учёбе (стр. 63, 65)",
   "source": "Miron Costin / N. Dabija / G. Călinescu",
   "prompt": "Comentează în 4 enunțuri proverbul: «Cine știe carte are patru ochi».",
   "goodAnswer": "1) Proverbul «Cine știe carte are patru ochi» exprimă adevărul că educația și lectura îi oferă omului o înțelegere mult mai largă asupra lumii.\n2) Acest lucru este demonstrat în textul lui George Călinescu, unde tânărul profesor continuă să citească din plăcere, văzând în cărți o sursă continuă de cunoaștere.\n3) De exemplu, un elev care citește zilnic își îmbogățește vocabularul și ia decizii mai înțelepte în situații dificile.\n4) În concluzie, lectura este cea mai sigură investiție în viitorul nostru intelectual.",
   "explanationRu": "4 шага идеально уложены, связаны с темой чтения и текстом Кэлинеску."
  }
 ]
};
