import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T4: TaskGuideData = {
 "taskNumber": 4,
 "title": "3 аргумента на базе текста",
 "examFormat": "Formulează trei argumente pentru a susține afirmația / ideea din text",
 "maxPoints": 6,
 "algorithm": [
  "Прочитай тезис задания и переведи его на русский: что именно нужно доказать?",
  "Найди в тексте 3 разных факта/эпизода/причины, подтверждающих тезис (не пиши одно и то же разными словами!).",
  "Оформи каждый аргумент по формуле: Связка + Тезис аргумента + «deoarece / astfel» + факт из текста.",
  "Обязательно используй тройку связок: «În primul rând...», «În al doilea rând...», «În al treilea rând...».",
  "Если просят вывод, добавь «În concluzie, ...»."
 ],
 "templates": [
  {
   "ro": "În primul rând, ... deoarece în text se arată că ...",
   "ru": "Во-первых, ... потому что в тексте показано, что ..."
  },
  {
   "ro": "În al doilea rând, un alt argument este faptul că ...",
   "ru": "Во-вторых, ещё одним аргументом является то, что ..."
  },
  {
   "ro": "În al treilea rând, textul demonstrează că ... (de exemplu, ...)",
   "ru": "В-третьих, текст доказывает, что ... (например, ...)"
  },
  {
   "ro": "În concluzie, putem afirma cu certitudine că ...",
   "ru": "В заключение можно с уверенностью утверждать, что ..."
  }
 ],
 "topMistakes": [
  {
   "mistake": "Повторить один и тот же аргумент 3 раза другими словами.",
   "fix": "Разделяй аргументы по аспектам: 1) поступок героя, 2) чувства/мотивы, 3) вывод или реакция окружения."
  },
  {
   "mistake": "Писать общие философские фразы, никак не упоминая текст.",
   "fix": "В каждом из 3 аргументов должна быть опора на текст («în text», имя героя, конкретная деталь)."
  },
  {
   "mistake": "Забыть коннекторы («În primul rând...») или написать их с ошибкой («În prima rând»).",
   "fix": "Выучи наизусть: În primul rând / În al doilea rând / În al treilea rând."
  },
  {
   "mistake": "Придумать факты, которых не было в фрагменте.",
   "fix": "Опирайся строго на предложенный текст."
  }
 ],
 "strictTeachersLove": [
  "Чёткая нумерация/коннекторы (În primul rând, În al doilea rând, În al treilea rând).",
  "Разнородные, логичные аргументы без повтора мысли.",
  "Ссылки на конкретные детали текста в каждом аргументе."
 ],
 "pointsDeductedFor": [
  "Только 1–2 аргумента вместо 3 (или 2-й и 3-й дублируют 1-й).",
  "Ответ «да, я согласен, потому что это правильно» без доказательств.",
  "Отсутствие связок-коннекторов."
 ],
 "examples": [
  {
   "title": "Эталон: Почему Мама Благи беспокоилась о сыне?",
   "source": "Hronicul și cântecul vârstelor, стр. 16–18",
   "prompt": "Adu trei argumente care confirmă că Mama era foarte grijulie față de Lucian.",
   "badAnswer": "Ea era grijulie. Ea îl iubea pe copil și voia să vorbească.",
   "goodAnswer": "În primul rând, Mama a fost foarte atentă la dezvoltarea fiului său și s-a îngrijorat când acesta a ajuns la aproape patru ani fără să rostească niciun cuvânt. În al doilea rând, ea a acționat responsabil și l-a dus la oraș, la un medic, pentru a se asigura că băiatul este sănătos. În al treilea rând, după vizita la doctor, Mama l-a luat cu binișorul și i-a vorbit cu blândețe, încurajându-l să intre în lumea cuvântului.",
   "explanationRu": "Три разных этапа и факта из текста: 1) заметила проблему и переживала, 2) отвела к врачу, 3) мягко поддержала дома. Плюс точные коннекторы."
  }
 ]
};
