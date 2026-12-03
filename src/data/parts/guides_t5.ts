import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T5: TaskGuideData = {
 "taskNumber": 5,
 "title": "Оценка (Apreciați / Criticați / Nu acceptați)",
 "examFormat": "Exprimă-ți atitudinea față de comportamentul/situația din text, folosind formulele evaluative",
 "maxPoints": 6,
 "algorithm": [
  "Определи, какое действие или отношение в тексте позитивное, а какое спорное/негативное.",
  "Выбери точную формулу начала: «Apreciez faptul că...» (хвалю/ценю), «Critic faptul că...» (критикую), «Nu accept faptul că...» (не принимаю/осуждаю).",
  "ОБЯЗАТЕЛЬНО продолжи обоснованием через «deoarece / pentru că / întrucât» — без причины ставят только 1 балл из 3–6!",
  "Добавь моральный или жизненный вывод: к чему это приводит или чему учит."
 ],
 "templates": [
  {
   "ro": "Apreciez faptul că ..., deoarece acest gest demonstrează ...",
   "ru": "Я ценю то, что ..., так как этот поступок показывает ..."
  },
  {
   "ro": "Critic faptul că ..., întrucât o astfel de atitudine duce la ...",
   "ru": "Я критикую то, что ..., поскольку такое отношение ведёт к ..."
  },
  {
   "ro": "Nu accept faptul că ..., pentru că fiecare om merită / trebuie să ...",
   "ru": "Я не принимаю то, что ..., потому что каждый человек заслуживает / должен ..."
  },
  {
   "ro": "Îmi exprim admirația față de ..., deoarece ...",
   "ru": "Выражаю восхищение ..., так как ..."
  }
 ],
 "topMistakes": [
  {
   "mistake": "Оценить поступок одним словом: «Apreciez pe mama» или «Nu îmi place ce a făcut Lionel».",
   "fix": "Всегда используй связку «... faptul că + глагол + deoarece...»."
  },
  {
   "mistake": "Перепутать «Apreciez faptul că...» с «Îmi place că...» в официальном разборе.",
   "fix": "В экзаменационном бланке используй именно термины из условия: Apreciez faptul că / Critic faptul că / Nu accept faptul că."
  },
  {
   "mistake": "Осудить не того героя или исказить мораль эпизода.",
   "fix": "Проверь ситуацию в тексте (напр. злая шутка Лионеля — Critic; забота Мамы — Apreciez; равнодушие к чтению — Nu accept)."
  }
 ],
 "strictTeachersLove": [
  "Точная грамматическая конструкция: «Apreciez / Critic / Nu accept faptul că + подлежащее + сказуемое, deoarece...».",
  "Чёткая причинно-следственная связь и опора на нравственные ценности (respect, sinceritate, grijă, educație)."
 ],
 "pointsDeductedFor": [
  "Отсутствие обоснования после «deoarece».",
  "Отсутствие оценочного клише из задания.",
  "Слишком общий ответ без упоминания конкретного действия из текста."
 ],
 "examples": [
  {
   "title": "Эталон 1: Шутка Лионеля над маленьким Лучианом (стр. 26)",
   "source": "Hronicul și cântecul vârstelor, стр. 26",
   "prompt": "Exprimă-ți atitudinea critică față de gluma lui Lionel.",
   "badAnswer": "Nu accept ce a făcut Lionel pentru că nu e frumos.",
   "goodAnswer": "Nu accept faptul că Lionel i-a făcut o farsă crudă fratelui său mai mic, spunând că Rafira a murit, deoarece o astfel de glumă îi provoacă copilului o suferință și o spaimă inutile.",
   "explanationRu": "Есть формула «Nu accept faptul că...», конкретный факт (жестокий розыгрыш о смерти Рафиры) и чёткое объяснение через «deoarece»."
  },
  {
   "title": "Эталон 2: Любовь профессора к книгам (стр. 67)",
   "source": "Tot mai înveți, maică?, стр. 67",
   "prompt": "Apreciază atitudinea naratorului față de lectură.",
   "goodAnswer": "Apreciez faptul că tânărul profesor continuă să citească zilnic de plăcere și după absolvirea universității, deoarece lectura ne dezvoltă gândirea și ne îmbogățește cultura toată viața.",
   "explanationRu": "Точное клише + ситуация из текста + аргументированное обоснование пользы чтения."
  }
 ]
};
