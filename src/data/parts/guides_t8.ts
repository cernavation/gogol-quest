import type { TaskGuideData } from '../../types/exam';

export const GUIDE_T8: TaskGuideData = {
 "taskNumber": 8,
 "title": "Диалог по ситуации (6–8 реплик)",
 "examFormat": "Scrie un dialog din 6–8 replici complete, respectând fiecare aspect al situației (формат стр. 27 № 10, стр. 63 № 10)",
 "maxPoints": 8,
 "algorithm": [
  "Внимательно подчеркни в условии ВСЕ 4–5 пунктов ситуации (обычно: 1) приветствие/завязка, 2) просьба дать мнение/информацию, 3) советы/предложения собеседника, 4) выражение эмоций/благодарности и прощание).",
  "Посчитай число реплик: минимум 6 (оптимально 8 чётких реплик, по 4 от каждого участника, с тире «—» в начале каждой строки!).",
  "Не делай реплик из одного слова («Salut!» или «Bine.») — в условии указано «replici COMPLETE», каждая реплика должна быть полным предложением!",
  "Вставь хотя бы 3–4 изученных речевых акта (Acte comunicative, стр. 13, 20, 30, 40, 65): приветствие, запрос мнения («Ce părere ai despre...?»), совет («Îți sugerez să...»), переспрос при необходимости («Poți repeta, te rog?»), благодарность («Îți sunt recunoscător!»)."
 ],
 "templates": [
  {
   "ro": "Bună ziua! / Salut, Andrei! Mă bucur să te văd.",
   "ru": "Приветствие (всегда полная реплика)",
   "usage": "Реплика 1"
  },
  {
   "ro": "Aș dori să-ți solicit părerea cu privire la... / Ce părere ai despre...?",
   "ru": "Запрос мнения (стр. 65)",
   "usage": "A solicita o părere"
  },
  {
   "ro": "Din punctul meu de vedere, ... / Ar fi bine să... / Îți sugerez să...",
   "ru": "Мнение и совет (стр. 20, 65)",
   "usage": "A oferi sugestii"
  },
  {
   "ro": "Scuze, nu am înțeles exact. Poți să repeți acel detaliu?",
   "ru": "Просьба повторить (стр. 40)",
   "usage": "A solicita repetarea"
  },
  {
   "ro": "Mă simt copleșit de emoții! / Apreciez enorm ajutorul tău.",
   "ru": "Выражение эмоций (стр. 20, 30)",
   "usage": "A exprima sentimente"
  },
  {
   "ro": "Îți mulțumesc din suflet pentru susținere și sfaturile utile!",
   "ru": "Благодарность в конце (стр. 27, 63)",
   "usage": "Реплика 7–8"
  }
 ],
 "topMistakes": [
  {
   "mistake": "Забыть один из пунктов задания (например, не написать благодарность в конце).",
   "fix": "Вычёркивай в черновике каждый аспект ситуации по мере написания."
  },
  {
   "mistake": "Короткие обрывочные реплики: «— Salut! — Salut! — Ce faci? — Bine.» (такие реплики не засчитывают!).",
   "fix": "Делай каждую реплику содержательным предложением на 8–12 слов."
  },
  {
   "mistake": "Несовпадение лица/вежливости: к учителю/маме на «tu», хотя нужно вежливо или по роли.",
   "fix": "С директором/учителем/библиотекарем используй «dumneavoastră» (Vă rog să-mi spuneți..., Vă mulțumesc!)."
  },
  {
   "mistake": "Отсутствие тире (linia de dialog) перед репликами.",
   "fix": "Каждая реплика с новой строки начинается с «— »."
  }
 ],
 "strictTeachersLove": [
  "Точное количество полных реплик (8 реплик — золотой стандарт).",
  "Наличие ВСЕХ коммуникативных задач из условия (вопрос, совет, эмоция, благодарность).",
  "Живая, естественная румынская речь с готовыми Acte comunicative из учебника (стр. 13, 20, 30, 40, 65)."
 ],
 "pointsDeductedFor": [
  "Меньше 6–8 реплик или «пустые» реплики из 1–2 слов.",
  "Пропущен один из элементов ситуации (например, забыли поблагодарить).",
  "Смешение «tu» и «dumneavoastră» в обращении к одному взрослому."
 ],
 "examples": [
  {
   "title": "Эталон: Литературный кружок и библиотекарь (стр. 63 № 10)",
   "source": "Учебник стр. 63",
   "prompt": "Membrii Cercului literar vor să organizeze un concurs «Lectura între necesitate și plăcere», cer părerea bibliotecarei, primesc sugestii și mulțumesc.",
   "goodAnswer": "— Bună ziua, doamnă bibliotecară! Am venit să vă cerem părerea despre o inițiativă a Cercului literar.\n— Bună ziua, dragi elevi! Mă bucur să vă ajut, despre ce proiect este vorba?\n— Dorim să organizăm un concurs de eseuri cu genericul «Lectura între necesitate și plăcere». Credeți că este o idee bună?\n— Cu siguranță, este o idee excelentă care îi va motiva pe elevi să citească mai mult.\n— Ne-ați putea oferi câteva sugestii privind organizarea și premierea participanților?\n— Vă sugerez să invitați și elevii din clasele vecine și să pregătiți o expoziție de cărți rare.\n— Vă suntem profund recunoscători pentru aceste idei valoroase și pentru susținere!\n— Cu mult drag! Vă aștept cu mare interes la bibliotecă pentru pregătiri.",
   "explanationRu": "Ровно 8 полных реплик, вежливое обращение (dumneavoastră / vă), использованы клише со стр. 65 (a solicita o părere, a oferi sugestii) и благодарность в финале."
  }
 ]
};
