import type { ReactionExercise } from '../../types/exam';

export const REACTION_EXERCISES_P1: ReactionExercise[] = [
  {
    id: 'rx-m-01',
    mechanic: 'match_reaction',
    situationRo:
      'Mama îl duce pe micuțul Lucian la oraș, la un medic, fiind îngrijorată că nu vorbește la aproape 4 ani.',
    situationRu:
      'Мама везёт маленького Лучиана в город к врачу, переживая, что он ещё не говорит.',
    sourceRef: 'Blaga, стр. 17',
    options: [
      'Critic faptul că Mama l-a dus pe Lucian la medic, deoarece acesta i-a făcut imediat o intervenție chirurgicală sub limbă pentru a-i dezlega glasul.',
      'Apreciez faptul că Mama acționează responsabil și îl duce pe Lucian la medic, deoarece grija părinților la timp previne problemele de dezvoltare.',
      'Nu accept faptul că Mama s-a îngrijorat fără rost la patru ani, deoarece copilul vorbea deja curat cu prietenii săi când se juca sub castan în sat.',
    ],
    correctAnswer:
      'Apreciez faptul că Mama acționează responsabil și îl duce pe Lucian la medic, deoarece grija părinților la timp previne problemele de dezvoltare.',
    explanationRu:
      'Поступок Мамы ответственный и заботливый → «Apreciez faptul că..., deoarece...». Подвох неверных вариантов: врач в тексте сказал «Copilul e întreg» и ничего не оперировал под языком, а Лучиан действительно молчал почти до 4 лет.',
  },
  {
    id: 'rx-m-02',
    mechanic: 'match_reaction',
    situationRo:
      'Lionel îi spune intenționat fratelui mai mic Lucian că prietena lui, Rafira, a murit, doar ca să-l pună în încurcătură.',
    situationRu:
      'Лионель специально говорит маленькому Лучиану, что его подруга Рафира умерла, чтобы разыграть его.',
    sourceRef: 'Blaga, стр. 26',
    options: [
      'Nu accept faptul că Lionel îi face o glumă atât de crudă fratelui său mai mic, deoarece minciuna despre moarte îi provoacă copilului o spaimă inutilă.',
      'Critic faptul că Lucian s-a supărat pe fratele său mai mare, deoarece Lionel încercase doar să-l învețe poezia nouă citită din cartea tatălui.',
      'Apreciez faptul că Lionel l-a pregătit cu tact pe fratele său pentru o veste tristă, deoarece Rafira se mutase într-un oraș îndepărtat cu familia ei.',
    ],
    correctAnswer:
      'Nu accept faptul că Lionel îi face o glumă atât de crudă fratelui său mai mic, deoarece minciuna despre moarte îi provoacă copilului o spaimă inutilă.',
    explanationRu:
      'Жестокий розыгрыш о смерти осуждается через «Nu accept faptul că...». Подвох неверных вариантов: Рафира никуда не уезжала и была жива, а Лионель просто жестоко пошутил над младшим братом, вызвав бледность и дрожь.',
  },
  {
    id: 'rx-m-03',
    mechanic: 'match_reaction',
    situationRo:
      'Servitorul lasă un vas mare cu apă clocotită jos pe podeaua bucătăriei de vară, unde se juca fetița de doi ani Lelia.',
    situationRu:
      'Слуга оставляет чан с кипятком на полу летней кухни рядом с играющей двухлетней Лелией.',
    sourceRef: 'Blaga, стр. 18',
    options: [
      'Critic faptul că servitorul a fost neglijent și a pus vasul cu apă fierbinte jos, deoarece neatenția față de copii poate provoca tragedii ireparabile.',
      'Nu accept faptul că Lelia a intrat singură în curtea vecinului noaptea, deoarece părinții îi interziseseră clar să părăsească grădina casei.',
      'Apreciez faptul că servitorul a pregătit rapid apa clocotită pe podea, deoarece micuța Lelia dorea să își ajute frații la curățenia bucătăriei.',
    ],
    correctAnswer:
      'Critic faptul că servitorul a fost neglijent și a pus vasul cu apă fierbinte jos, deoarece neatenția față de copii poate provoca tragedii ireparabile.',
    explanationRu:
      'Осуждаем опасную халатность взрослого через «Critic faptul că..., deoarece...». Подвох неверных вариантов: Лелия не уходила к соседям и пострадала не из-за желания помыть пол, а из-за поставленного на пол кипятка.',
  },
  {
    id: 'rx-m-04',
    mechanic: 'match_reaction',
    situationRo:
      'Sătenii din Lancrăm inventează o legendă urâtă că moșul Simion ar fi vândut dealul satului pentru un ceas vienez.',
    situationRu:
      'Селяне в Ланкрэме сочиняют сплетню, будто дед Симион продал сельский холм ради венских часов.',
    sourceRef: 'Blaga, стр. 32',
    options: [
      'Critic faptul că moșul Simion a cheltuit banii comunității pe ceasuri scumpe la Viena, deoarece sătenii își doreau o școală nouă pe dealul Coasta.',
      'Nu accept faptul că sătenii împrăștie bârfe nedrepte despre moșul Simion, deoarece judecarea fără dovezi rănește onoarea unui om cinstit.',
      'Apreciez faptul că sătenii au păstrat cu umor o poveste veche despre procesul câștigat la Viena, deoarece legendele satului apropie oamenii între ei.',
    ],
    correctAnswer:
      'Nu accept faptul că sătenii împrăștie bârfe nedrepte despre moșul Simion, deoarece judecarea fără dovezi rănește onoarea unui om cinstit.',
    explanationRu:
      'Клевета односельчан осуждается через «Nu accept faptul că...». Подвох неверных вариантов: дед Симион проиграл процесс в Вене и не тратил общие деньги, а легенда в селе была не доброй шуткой, а злой сплетней.',
  },
  {
    id: 'rx-m-05',
    mechanic: 'match_reaction',
    situationRo:
      'Tatăl lui Lucian aduce mașini agricole în regiune, iar apoi îi învață și pe țăranii din Lancrăm să lucreze cu ele.',
    situationRu:
      'Отец Лучиана привозит в регион сельхозмашины и обучает крестьян работе с ними.',
    sourceRef: 'Blaga, стр. 32',
    options: [
      'Apreciez faptul că tatăl naratorului a împărtășit cunoștințele tehnice cu țăranii, deoarece acest gest le-a ușurat munca și a adus progres în sat.',
      'Critic faptul că tatăl preot s-a ocupat de mecanizarea gospodăriei în locul slujbei, deoarece mașina Ghibolu a distrus recolta de grâu a familiei.',
      'Nu accept faptul că tatăl naratorului a ascuns modul de funcționare a mașinilor agricole, deoarece țăranii din sat nu își permiteau să cumpere cărți.',
    ],
    correctAnswer:
      'Apreciez faptul că tatăl naratorului a împărtășit cunoștințele tehnice cu țăranii, deoarece acest gest le-a ușurat munca și a adus progres în sat.',
    explanationRu:
      'Щедрость и прогрессивность отца заслуживают одобрения («Apreciez faptul că...»). Подвох неверных вариантов: отец не скрывал знания, а щедро делился ими, и машина «Ghibolu» принесла пользу, а не вред.',
  },
  {
    id: 'rx-m-06',
    mechanic: 'match_reaction',
    situationRo:
      'Lia apare în parc lângă Cristian și logodnica lui Nina și îi spune Ninei în față că Cristian nu o iubește.',
    situationRu:
      'Лия подходит в парке к Кристиану и его невесте Нине и прямо говорит Нине, что Кристиан её не любит.',
    sourceRef: 'Nicolae Rusu, стр. 52',
    options: [
      'Apreciez faptul că Lia a încurajat-o cu blândețe pe Nina să pregătească nunta cu Cristian, deoarece ambele fete își doreau o prietenie sinceră.',
      'Critic faptul că Lia a ales să o umilească public pe Nina prin acel «ghicit» ironic, deoarece o fată nevinovată nu merită să sufere din cauza jocurilor sentimentale.',
      'Nu accept faptul că Nina a părăsit-o jignită pe Lia fără să asculte explicațiile ei, deoarece Cristian îi ceruse personal Liei să le citească în palmă.',
    ],
    correctAnswer:
      'Critic faptul că Lia a ales să o umilească public pe Nina prin acel «ghicit» ironic, deoarece o fată nevinovată nu merită să sufere din cauza jocurilor sentimentale.',
    explanationRu:
      'Жестокая ирония Лии ранит невинную Нину → «Critic faptul că...». Подвох неверных вариантов: Лия не благословляла свадьбу, а Кристиан не просил её гадать — он онемел от растерянности.',
  },
  {
    id: 'rx-m-07',
    mechanic: 'match_reaction',
    situationRo:
      'Cristian rămâne logodit cu Nina, deși în inimă o iubește pe Lia și nu are curajul să spună adevărul.',
    situationRu:
      'Кристиан остаётся помолвленным с Ниной, хотя в сердце любит Лию и молчит.',
    sourceRef: 'Nicolae Rusu, стр. 51–52',
    options: [
      'Apreciez faptul că Cristian a intervenit imediat în parc și i-a explicat calm Ninei sentimentele sale reale, deoarece sinceritatea evită orice confuzie.',
      'Critic faptul că Cristian a ales-o pe Lia încă de la prima întâlnire la magazin, deoarece logodna sa cu Nina era doar o glumă spusă colegilor de birou.',
      'Nu accept faptul că Cristian o amăgește pe Nina și rămâne nehotărât, deoarece lipsa de sinceritate într-o relație duce la suferință pentru toți cei implicați.',
    ],
    correctAnswer:
      'Nu accept faptul că Cristian o amăgește pe Nina și rămâne nehotărât, deoarece lipsa de sinceritate într-o relație duce la suferință pentru toți cei implicați.',
    explanationRu:
      'Нерешительность и обман невесты осуждаются через «Nu accept faptul că...». Подвох неверных вариантов: Кристиан как раз не смог разжать губы в парке, а его помолвка с Ниной была настоящей.',
  },
  {
    id: 'rx-m-08',
    mechanic: 'match_reaction',
    situationRo:
      'Veronica Micle îi scrie sincer lui Mihai Eminescu, fără ură, cerându-i să nu fie ipocrit și să păstreze o prietenie curată.',
    situationRu:
      'Вероника Микле искренне пишет Эминеску без злобы, прося не лицемерить и сохранить честную дружбу.',
    sourceRef: 'Veronica Micle, стр. 48–49',
    options: [
      'Nu accept faptul că Veronica îi interzice definitiv lui Mihai Eminescu să îi mai trimită vreun rând, deoarece amărăciunea i-a distrus toată prietenia.',
      'Critic faptul că Veronica Micle îi reproșează cu mânie poetului versurile din «Atât de fragedă», deoarece ea nu a suportat niciodată succesul lui literar.',
      'Apreciez faptul că Veronica Micle își păstrează demnitatea și cere sinceritate, deoarece respectul reciproc este esențial chiar și atunci când dragostea se stinge.',
    ],
    correctAnswer:
      'Apreciez faptul că Veronica Micle își păstrează demnitatea și cere sinceritate, deoarece respectul reciproc este esențial chiar și atunci când dragostea se stinge.',
    explanationRu:
      'Благородство и честность Вероники достойны похвалы («Apreciez faptul că...»). Подвох неверных вариантов: она прямо пишет, что восхищена талантом поэта и не сердится, а лишь просит искренней дружбы без лицемерия.',
  },
  {
    id: 'rx-m-09',
    mechanic: 'match_reaction',
    situationRo:
      'Tânărul profesor din textul lui Călinescu își plătește chiria anticipat, păstrează liniștea și citește zilnic de plăcere.',
    situationRu:
      'Молодой профессор в рассказе Кэлинеску платит за жильё вперёд, соблюдает тишину и читает для души.',
    sourceRef: 'G. Călinescu, стр. 67',
    options: [
      'Critic faptul că profesorul citește doar manuale școlare vechi ca să treacă un examen de toamnă, deoarece după facultate nu ar mai trebui să deschidă vreo carte.',
      'Apreciez faptul că tânărul profesor este un chiriaș corect și un cititor pasionat, deoarece cultura autentică se cultivă prin disciplină și lectură continuă.',
      'Nu accept faptul că tânărul profesor își neglijează datoriile de chiriaș și cumpără cărți scumpe pe datorie, deoarece gazda așteaptă chiria de luni întregi.',
    ],
    correctAnswer:
      'Apreciez faptul că tânărul profesor este un chiriaș corect și un cititor pasionat, deoarece cultura autentică se cultivă prin disciplină și lectură continuă.',
    explanationRu:
      'Ответственный жилец и искренний книголюб → «Apreciez faptul că...». Подвох неверных вариантов: он платил аренду вперёд и читал не ради осеннего экзамена, а для собственного удовольствия.',
  },
];
