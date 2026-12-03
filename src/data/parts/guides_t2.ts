import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T2: TaskGuideData = {
 "taskNumber": 2,
 "title": "Глаголы a / a se / a-și",
 "examFormat": "Alcătuiește câte un enunț dezvoltat cu fiecare verb (1 глагол → 3 предложения, формат стр. 57 № 8 и стр. 42 № 15)",
 "maxPoints": 6,
 "cheatCode": {
  "title": "ЧИТ-КОД 3-ГО ЛИЦА (El / Ea / Ei)",
  "summary": "90% ошибок случается в 1-м лице и в лишнем «său». Переводи ВСЕ предложения в 3-е лицо единственного числа (El / Ea или имя героя из текста)!",
  "bullets": [
   "1. Активный (a + verb): El/Ea + глагол + кого/что? → El cunoaște adevărul. / Ea a prezentat proiectul.",
   "2. Возвратный (a se + verb): El/Ea + SE + глагол (прошедшее: S-A + причастие!) → El se prezintă frumos. / Ea s-a întors acasă.",
   "3. С дательным притяжания (a-și + verb): El/Ea + ÎȘI + глагол (прошедшее: ȘI-A + причастие!) + существительное с определённым артиклем (-ul/-a/-i/-le)! → El își cunoaște colegii. / Ea și-a apărat opinia.",
   "ЖЕЛЕЗНЫЙ ЗАПРЕТ НА ПЛЕОНАЗМ: НИКОГДА не пиши одновременно «își» и «său / sa / lui / ei»! Нельзя: «El își iubește țara sa» ❌. Правильно: «El își iubește țara» ✅ (сама частица «își» уже значит «свою»!)."
  ]
 },
 "algorithm": [
  "Выбери 3-е лицо (El / Ea / Lucian / Mama / Cristian) — так проще всего не запутаться в формах se / își и s-a / și-a.",
  "В 1-м предложении (a + глагол) поставь прямое дополнение: действие направлено на другой объект или человека (El prezintă cartea. / El apără patria.).",
  "Во 2-м предложении (a se + глагол) покажи действие «на себя» или «друг друга» (El se prezintă profesorului. / Ei se înțeleg bine.). В прошедшем времени используй «s-a / s-au».",
  "В 3-м предложении (a-și + verb) поставь «își» (или «și-a» в прошедшем) и существительное с ОПРЕДЕЛЁННЫМ АРТИКЛЕМ без слов «său/sa» (El își prezintă ideea. / Ea și-a apărat părerea.).",
  "Сделай предложения «развёрнутыми» (enunț dezvoltat — минимум 5–7 слов, с обстоятельствами времени/места/образа действия, лучше по теме текста!)."
 ],
 "templates": [
  {
   "ro": "a prezenta / a se prezenta / a-și prezenta",
   "ru": "представлять что-то / представляться / представлять своё",
   "usage": "Стр. 57 № 8"
  },
  {
   "ro": "a cunoaște / a se cunoaște / a-și cunoaște",
   "ru": "знать кого-то / знакомиться (быть знакомыми) / знать своё",
   "usage": "Стр. 57 № 8"
  },
  {
   "ro": "a înțelege / a se înțelege / a-și înțelege",
   "ru": "понимать / ладить (понимать друг друга) / понимать свою (роль)",
   "usage": "Стр. 57 № 8"
  },
  {
   "ro": "a întoarce / a se întoarce / a-și întoarce",
   "ru": "поворачивать, возвращать / возвращаться / отворачивать (взгляд)",
   "usage": "Стр. 42 № 15"
  },
  {
   "ro": "a apăra / a se apăra / a-și apăra",
   "ru": "защищать кого-то / защищаться / защищать своё",
   "usage": "Стр. 42 № 15"
  },
  {
   "ro": "a aminti / a se aminti / a-și aminti",
   "ru": "напоминать / вспоминаться / вспоминать о чём-то",
   "usage": "Стр. 17, 44, 74"
  }
 ],
 "topMistakes": [
  {
   "mistake": "Плеоназм: «El își prezintă lucrarea sa» или «Ea și-a uitat cartea ei».",
   "fix": "Убирай «sa/său/ei»! Правильно: «El își prezintă lucrarea.»"
  },
  {
   "mistake": "Путать «a-și» и «a se» в 1-м лице: «Eu mă amintesc» ❌.",
   "fix": "Правильно: «Eu îmi amintesc» (или в 3-м лице: «El își amintește»)."
  },
  {
   "mistake": "Путать «s-a» (a se) и «și-a» (a-și) в прошедшем времени.",
   "fix": "Запомни: se → s-a (El s-a pregătit); își → și-a (El și-a pregătit lecția)."
  },
  {
   "mistake": "Писать слишком короткие фразы из 2–3 слов («El se cunoaște»).",
   "fix": "В задании написано «enunț dezvoltat» — добавь детали: «Ei se cunosc de mulți ani la școală»."
  },
  {
   "mistake": "Забывать, что «a se înțelege» часто требует множественного числа (Ei se înțeleg).",
   "fix": "Для взаимных действий бери «Ei se înțeleg foarte bine» или «El se înțelege bine cu colegii»."
  }
 ],
 "strictTeachersLove": [
  "Три чётких, грамматически точных развёрнутых предложения с 6–10 словами.",
  "Соблюдение определённого артикля после «își/și-a» (își apără opinia, și-a cunoscut greșeala).",
  "Опора на лексику изученных произведений (о семье, чтении, дружбе, любви)."
 ],
 "pointsDeductedFor": [
  "Повтор одной и той же конструкции вместо 3 разных залогов.",
  "Лишнее притяжательное местоимение рядом с «își / își» (pleonasm = сразу минус 1 балл!).",
  "Неразвёрнутое предложение (подлежащее + сказуемое без второстепенных членов)."
 ],
 "examples": [
  {
   "title": "Эталон 1: глагол a cunoaște (стр. 57 № 8)",
   "source": "Учебник стр. 57",
   "prompt": "a cunoaște / a se cunoaște / a-și cunoaște",
   "badAnswer": "El cunoaște. Ei se cunoaște. El își cunoaște mama sa.",
   "goodAnswer": "1) Tânărul profesor cunoaște foarte bine literatura română.\n2) Cristian și Lia s-au cunoscut întâmplător într-un magazin din oraș.\n3) Fiecare elev trebuie să-și cunoască drepturile și obligațiile la bibliotecă.",
   "explanationRu": "В 1-м предложении прямое дополнение («literatura»), во 2-м взаимное действие с s-au, в 3-м «să-și cunoască» + существительные с артиклем без лишнего «sale»!"
  },
  {
   "title": "Эталон 2: глагол a apăra (стр. 42 № 15)",
   "source": "Учебник стр. 42",
   "prompt": "a apăra / a se apăra / a-și apăra",
   "goodAnswer": "1) Iubirea apără omenia lumii cu puterea ei pașnică.\n2) Copilul se apăra de lumea cuvântului ținând palma peste ochi.\n3) În discuțiile din clasă, adolescentul își apără cu curaj propriul punct de vedere.",
   "explanationRu": "Каждое предложение развёрнуто, точно соответствует залогу (a / a se / a-și) и опирается на тексты учебника (Романчук, Блага)."
  }
 ]
};
