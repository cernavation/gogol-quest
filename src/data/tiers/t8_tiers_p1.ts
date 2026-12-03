import type { DialogExercise } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export type DialogTierOverride = Partial<
  Pick<
    DialogExercise,
    'dialogContext' | 'options' | 'orderedReplies' | 'correctAnswer' | 'acceptedAnswers' | 'ruMeanings'
  >
>;

export const DIALOG_TIERS_P1: Record<string, Partial<Record<VocabLevel, DialogTierOverride>>> = {
  'dl-cl-01': {
    basic: {
      options: [
        'Numele meu este...',
        'Îmi place stilul tău...',
        'Eu sunt un elev calm...',
        'Învăț în clasa a zecea...',
      ],
      correctAnswer: 'Numele meu este...',
      acceptedAnswers: ['Numele meu este', 'Mă numesc', 'Eu sunt'],
      ruMeanings: ['меня зовут', 'моё имя'],
    },
    advanced: {
      options: [
        'Permiteți-mi să mă prezint: mă numesc...',
        'Apreciez sincer atitudinea dumneavoastră...',
        'Mă definesc drept un tânăr perseverent...',
        'Îmi desfășor studiile liceale în clasa...',
      ],
      correctAnswer: 'Permiteți-mi să mă prezint: mă numesc...',
      acceptedAnswers: ['Permiteți-mi să mă prezint', 'Mă numesc', 'Numele meu este'],
    },
  },
  'dl-cl-02': {
    basic: {
      options: [
        'Eu sunt un om serios și bun.',
        'Îmi plac oamenii foarte serioși.',
        'Este bine când ești om serios.',
        'Vreau să fiu un elev mai bun.',
      ],
      correctAnswer: 'Eu sunt un om serios și bun.',
      acceptedAnswers: ['Eu sunt un om serios', 'Sunt o persoană responsabilă', 'Mă consider'],
    },
    advanced: {
      options: [
        'Mă definesc drept o fire profund responsabilă și echilibrată.',
        'Admir nespus de mult persoanele dotate cu simț civic.',
        'Prețuiesc în mod deosebit conduita dumneavoastră exemplară.',
        'Subscriu cu convingere la valorile morale ale responsabilității.',
      ],
      correctAnswer: 'Mă definesc drept o fire profund responsabilă și echilibrată.',
      acceptedAnswers: ['Mă definesc drept o fire', 'Mă consider o persoană responsabilă'],
    },
  },
  'dl-cl-03': {
    basic: {
      options: [
        'Spune-mi ce crezi tu despre el.',
        'Am aflat cum este acest coleg.',
        'Îmi place mult cum se poartă el.',
        'Eu sunt un coleg sincer și atent.',
      ],
      correctAnswer: 'Îmi place mult cum se poartă el.',
      acceptedAnswers: ['Îmi place mult cum se poartă', 'Îmi place atitudinea', 'Admir purtarea'],
    },
    advanced: {
      options: [
        'Vă solicit cu interes opinia privind conduita sa.',
        'Din analiza textului am desprins profilul său moral.',
        'Admir în mod sincer atitudinea demnă pe care o manifestă.',
        'Mă consider un observator lucid al relațiilor umane.',
      ],
      correctAnswer: 'Admir în mod sincer atitudinea demnă pe care o manifestă.',
      acceptedAnswers: ['Admir în mod sincer atitudinea', 'Îmi place atitudinea pe care o demonstrează'],
    },
  },
  'dl-cl-04': {
    basic: {
      options: [
        'Îmi pare rău și sunt trist că...',
        'Sunt sigur pe deplin că...',
        'Mă bucur foarte mult că...',
        'Vreau să aflu mai multe despre...',
      ],
      correctAnswer: 'Îmi pare rău și sunt trist că...',
      acceptedAnswers: ['Îmi pare rău', 'Sunt trist că', 'Sunt dezamăgit'],
    },
    advanced: {
      options: [
        'Resimt o profundă dezamăgire față de faptul că...',
        'Am convingerea fermă și neclintită că...',
        'Mă declar încântat peste măsură de faptul că...',
        'Manifest un interes deosebit față de modul în care...',
      ],
      correctAnswer: 'Resimt o profundă dezamăgire față de faptul că...',
      acceptedAnswers: ['Resimt o profundă dezamăgire', 'Sunt dezamăgit de faptul că'],
    },
  },
  'dl-cl-05': {
    basic: {
      options: [
        'După părerea mea, cred că...',
        'Din mesajul tău am înțeles că...',
        'Te rog mult să mă ajuți când...',
        'Vreau să-ți spun acum o veste...',
      ],
      correctAnswer: 'După părerea mea, cred că...',
      acceptedAnswers: ['După părerea mea', 'Părerea mea este', 'Din punctul meu de vedere'],
    },
    advanced: {
      options: [
        'În viziunea mea argumentată, consider că...',
        'Din argumentele expuse anterior se desprinde...',
        'V-aș rămâne profund îndatorat dacă ați analiza...',
        'Aș dori să aduc în atenția dumneavoastră că...',
      ],
      correctAnswer: 'În viziunea mea argumentată, consider că...',
      acceptedAnswers: ['În viziunea mea argumentată', 'Din punctul meu de vedere'],
    },
  },
  'dl-cl-06': {
    basic: {
      options: [
        'Îmi cer scuze de la tine că...',
        'Îți mulțumesc mult pentru că...',
        'Spune-mi ce crezi tu despre...',
        'Vreau să vă spun o noutate că...',
      ],
      correctAnswer: 'Vreau să vă spun o noutate că...',
      acceptedAnswers: ['Vreau să vă spun', 'Vreau să vă anunț', 'Aș vrea să vă informez'],
    },
    advanced: {
      options: [
        'Permiteți-mi să vă prezint scuzele mele sincere că...',
        'Vă exprim întreaga mea recunoștință pentru că...',
        'Aș dori să vă solicit aprecierea avizată cu privire la...',
        'Doresc să vă aduc respectuos la cunoștință faptul că...',
      ],
      correctAnswer: 'Doresc să vă aduc respectuos la cunoștință faptul că...',
      acceptedAnswers: ['Doresc să vă aduc respectuos la cunoștință', 'Aș vrea să vă informez că'],
    },
  },
  'dl-cl-07': {
    basic: {
      options: [
        'A fost o întâlnire fără folos!',
        'A fost o zi frumoasă de neuitat!',
        'Va fi o temă destul de grea!',
        'Ar fi o idee bună pentru noi!',
      ],
      correctAnswer: 'A fost o zi frumoasă de neuitat!',
      acceptedAnswers: ['A fost o zi frumoasă de neuitat', 'A fost o experiență de neuitat'],
    },
    advanced: {
      options: [
        'A constituit o dezbatere lipsită de finalitate!',
        'A reprezentat o experiență memorabilă și profund emoționantă!',
        'Va deveni o responsabilitate exigentă și complexă!',
        'Ar constitui o alternativă mult mai inspirată!',
      ],
      correctAnswer: 'A reprezentat o experiență memorabilă și profund emoționantă!',
      acceptedAnswers: ['A reprezentat o experiență memorabilă', 'A fost o experiență de neuitat'],
    },
  },
  'dl-cl-08': {
    basic: {
      options: [
        'Sunt foarte curios să aflu despre...',
        'Am puțină grijă legată de...',
        'Mă miră foarte tare faptul că...',
        'Mă supără un pic discuția despre...',
      ],
      correctAnswer: 'Sunt foarte curios să aflu despre...',
      acceptedAnswers: ['Sunt foarte curios', 'Mă interesează mult'],
    },
    advanced: {
      options: [
        'Manifest un interes viu și constant față de...',
        'Resimt o preocupare crescândă în legătură cu...',
        'Mă surprinde în cel mai înalt grad faptul că...',
        'Mă contrariază profund atitudinea adoptată față de...',
      ],
      correctAnswer: 'Manifest un interes viu și constant față de...',
      acceptedAnswers: ['Manifest un interes viu', 'Mă interesează mult', 'Sunt interesat de'],
    },
  },
  'dl-cl-09': {
    basic: {
      options: [
        'Vreau să vă întreb ce credeți despre...',
        'Eu cred în fiecare zi că...',
        'Îmi aduc aminte cu drag de...',
        'Din acest text am înțeles că...',
      ],
      correctAnswer: 'Din acest text am înțeles că...',
      acceptedAnswers: ['Din acest text am înțeles', 'Din cele citite am dedus'],
    },
    advanced: {
      options: [
        'Aș dori să vă solicit aprecierea avizată cu privire la...',
        'Din perspectiva mea subiectivă, afirm ferm că...',
        'Evoc cu o nostalgie senină faptul indiscutabil că...',
        'Din analiza atentă a textului se desprinde concluzia că...',
      ],
      correctAnswer: 'Din analiza atentă a textului se desprinde concluzia că...',
      acceptedAnswers: ['Din analiza atentă a textului se desprinde', 'Din cele citite am dedus că'],
    },
  },
  'dl-cl-10': {
    basic: {
      options: [
        'Te rog, poți să spui din nou ultima frază?',
        'Te rog, poți să traduci acest cuvânt nou?',
        'Te rog, poți să scrii mai scurt scrisoarea?',
        'Te rog, poți să răspunzi la această întrebare?',
      ],
      correctAnswer: 'Te rog, poți să spui din nou ultima frază?',
      acceptedAnswers: ['poți să spui din nou', 'Îmi poți repeta ultima propoziție'],
    },
    advanced: {
      options: [
        'V-aș ruga politicos să reluați ultimul enunț formulat.',
        'V-aș ruga să interpretați sensul figurat al ultimei expresii.',
        'V-aș ruga să sintetizați conținutul întregii corespondențe.',
        'V-aș ruga să clarificați ipoteza finală a dezbaterii.',
      ],
      correctAnswer: 'V-aș ruga politicos să reluați ultimul enunț formulat.',
      acceptedAnswers: ['să reluați ultimul enunț', 'Îmi poți repeta ultima propoziție'],
    },
  },
  'dl-cl-11': {
    basic: {
      options: [
        'Poți să continui? Am auzit tot foarte bine.',
        'Poți să spui cu alte cuvinte? Nu am înțeles.',
        'Poți să confirmi? Sunt de acord cu ideea ta.',
        'Poți să răspunzi? Aștept părerea ta acum.',
      ],
      correctAnswer: 'Poți să spui cu alte cuvinte? Nu am înțeles.',
      acceptedAnswers: ['Poți să spui cu alte cuvinte', 'Ai putea reformula'],
    },
    advanced: {
      options: [
        'Vă rog să dezvoltați demonstrația; am urmărit întregul argument.',
        'Ați putea reformula enunțul? Nu am reținut nuanța esențială.',
        'Puteți confirma această teză? Subscriu pe deplin la mesaj.',
        'Puteți interveni imediat? Solicit evaluarea dumneavoastră critică.',
      ],
      correctAnswer: 'Ați putea reformula enunțul? Nu am reținut nuanța esențială.',
      acceptedAnswers: ['Ați putea reformula enunțul', 'Ai putea reformula'],
    },
  },
  'dl-cl-12': {
    basic: {
      options: [
        'Ce morală bună ați găsit despre...?',
        'Ce sfaturi simple îmi dați despre...?',
        'Ce părere bună aveți despre carte?',
        'Ce detalii îmi puteți spune despre...?',
      ],
      correctAnswer: 'Ce detalii îmi puteți spune despre...?',
      acceptedAnswers: ['Ce detalii îmi puteți spune', 'Ce informații îmi puteți oferi despre'],
    },
    advanced: {
      options: [
        'Ce semnificații morale profunde ați desprins referitor la...?',
        'Ce recomandări metodice ne-ați putea împărtăși referitor la...?',
        'Ce poziție critică adoptați în raport cu această problematică?',
        'Ce informații documentate ne puteți pune la dispoziție privind...?',
      ],
      correctAnswer: 'Ce informații documentate ne puteți pune la dispoziție privind...?',
      acceptedAnswers: ['Ce informații documentate ne puteți pune la dispoziție', 'Ce informații îmi puteți oferi despre'],
    },
  },
  'dl-cl-13': {
    basic: {
      options: [
        'Îmi pare rău, dar am aceeași părere ca tine.',
        'Îmi pare rău, dar eu nu sunt de acord cu tine.',
        'Îmi pare bine, așa că suntem amândoi de acord.',
        'Îmi pare rău, dar am uitat detaliul din text.',
      ],
      correctAnswer: 'Îmi pare rău, dar eu nu sunt de acord cu tine.',
      acceptedAnswers: ['nu sunt de acord', 'Îmi pare rău, dar nu pot fi de acord'],
    },
    advanced: {
      options: [
        'Regret nespus, însă subscriu integral la observația dumneavoastră.',
        'Cu tot respectul cuvenit, îmi exprim dezacordul argumentat.',
        'Mă bucur sincer că există un consens deplin între noi.',
        'Regret sincer, însă nu am reținut detaliul cronologic invocat.',
      ],
      correctAnswer: 'Cu tot respectul cuvenit, îmi exprim dezacordul argumentat.',
      acceptedAnswers: ['îmi exprim dezacordul', 'Îmi pare rău, dar nu pot fi de acord'],
    },
  },
  'dl-cl-14': {
    basic: {
      options: [
        'Eu am o altă părere despre temă.',
        'Eu sunt de acord cu părerea ta.',
        'Eu nu cred că ideea ta e bună.',
        'Eu resping imediat ideea propusă.',
      ],
      correctAnswer: 'Eu sunt de acord cu părerea ta.',
      acceptedAnswers: ['Sunt de acord', 'Împărtășesc aceeași opinie'],
    },
    advanced: {
      options: [
        'Adopt o perspectivă divergentă în raport cu tema.',
        'Subscriu fără rezerve la opinia formulată de tine.',
        'Privesc cu rezervă critică aceeași interpretare.',
        'Resping categoric și argumentat această ipoteză.',
      ],
      correctAnswer: 'Subscriu fără rezerve la opinia formulată de tine.',
      acceptedAnswers: ['Subscriu fără rezerve', 'Împărtășesc aceeași opinie'],
    },
  },
  'dl-cl-15': {
    basic: {
      options: [
        'Vreau să vă spun părerea mea despre...',
        'Vreau să vă arăt concluzia mea despre...',
        'Vreau să vă anunț o veste nouă despre...',
        'Vreau să vă întreb ce părere aveți despre...',
      ],
      correctAnswer: 'Vreau să vă întreb ce părere aveți despre...',
      acceptedAnswers: ['ce părere aveți despre', 'Aș dori să vă solicit părerea'],
    },
    advanced: {
      options: [
        'Îmi permit să vă prezint propria mea evaluare privind...',
        'Doresc să vă supun atenției sinteza mea finală privind...',
        'Am onoarea să vă informez în mod oficial privind...',
        'Aș dori să vă solicit aprecierea avizată cu privire la...',
      ],
      correctAnswer: 'Aș dori să vă solicit aprecierea avizată cu privire la...',
      acceptedAnswers: ['să vă solicit aprecierea avizată', 'Aș dori să vă solicit părerea'],
    },
  },
  'dl-cl-16': {
    basic: {
      options: [
        'Vă mulțumesc mult dacă citiți acest mic text.',
        'Vă mulțumesc mult dacă repetați ultima idee.',
        'Vă mulțumesc mult dacă îmi spuneți părerea.',
        'Vă mulțumesc mult dacă veniți azi la noi.',
      ],
      correctAnswer: 'Vă mulțumesc mult dacă îmi spuneți părerea.',
      acceptedAnswers: ['dacă îmi spuneți părerea', 'să-mi oferiți un feedback'],
    },
    advanced: {
      options: [
        'V-aș rămâne recunoscător dacă ați parcurge integral acest fragment.',
        'V-aș rămâne recunoscător dacă ați reformula ultimele argumente.',
        'V-aș rămâne profund îndatorat dacă mi-ați oferi un feedback constructiv.',
        'V-aș rămâne recunoscător dacă ați onora invitația noastră literară.',
      ],
      correctAnswer: 'V-aș rămâne profund îndatorat dacă mi-ați oferi un feedback constructiv.',
      acceptedAnswers: ['dacă mi-ați oferi un feedback constructiv', 'V-aș fi recunoscător dacă ați putea să-mi oferiți un feedback'],
    },
  },
  'dl-cl-17': {
    basic: {
      options: [
        'Îți mulțumesc mult că ai acest roman.',
        'Îți spun sincer că am scris acest roman.',
        'Îți recomand cu drag să citești acest roman.',
        'Îți amintesc de ce am citit acest roman.',
      ],
      correctAnswer: 'Îți recomand cu drag să citești acest roman.',
      acceptedAnswers: ['Îți recomand cu drag să citești', 'Îți sugerez să citești acest roman'],
    },
    advanced: {
      options: [
        'Îți exprim recunoștința pentru parcurgerea acestui roman.',
        'Îți destăinui faptul că am redactat un comentariu la roman.',
        'Îți recomand cu căldură să aprofundezi lectura acestui roman.',
        'Îți evoc motivele care m-au determinat să citesc acest roman.',
      ],
      correctAnswer: 'Îți recomand cu căldură să aprofundezi lectura acestui roman.',
      acceptedAnswers: ['Îți recomand cu căldură să aprofundezi', 'Îți sugerez să citești acest roman'],
    },
  },
  'dl-cl-18': {
    basic: {
      options: [
        'Ce idee tragem din pozele cu cărți?',
        'Ce părere aveți despre expoziția de cărți?',
        'Hai să facem împreună o expoziție de cărți!',
        'Ce informații aveți despre salonul de cărți?',
      ],
      correctAnswer: 'Hai să facem împreună o expoziție de cărți!',
      acceptedAnswers: ['Hai să facem', 'Ce-ar fi să organizăm o expoziție de cărți?'],
    },
    advanced: {
      options: [
        'Ce concluzii esențiale se desprind din expoziția tematică?',
        'Ce apreciere critică formulați despre expoziția de carte?',
        'Ce-ar fi să inițiem și să vernisăm o expoziție de carte valoroasă?',
        'Ce detalii organizatorice dețineți despre expoziția de carte?',
      ],
      correctAnswer: 'Ce-ar fi să inițiem și să vernisăm o expoziție de carte valoroasă?',
      acceptedAnswers: ['Ce-ar fi să inițiem', 'Ce-ar fi să organizăm o expoziție de cărți?'],
    },
  },
  'dl-cl-19': {
    basic: {
      options: [
        'Sunt curios ce crezi tu despre sfatul meu!',
        'Îți mulțumesc mult pentru sfat și pentru ajutor!',
        'Îmi pare rău că nu am primit azi un sfat bun!',
        'Vreau să te mai întreb din nou despre un sfat!',
      ],
      correctAnswer: 'Îți mulțumesc mult pentru sfat și pentru ajutor!',
      acceptedAnswers: ['Îți mulțumesc mult pentru sfat', 'Îți mulțumesc din suflet pentru sfaturi și susținere!'],
    },
    advanced: {
      options: [
        'Sunt nerăbdător să aflu evaluarea ta privind recomandările noastre!',
        'Îți exprim recunoștința mea profundă pentru îndrumare și susținere!',
        'Regret sincer că nu am beneficiat de recomandările tale prețioase!',
        'Îndrăznesc să solicit din nou o îndrumare atât de pertinentă!',
      ],
      correctAnswer: 'Îți exprim recunoștința mea profundă pentru îndrumare și susținere!',
      acceptedAnswers: ['Îți exprim recunoștința mea profundă', 'Îți mulțumesc din suflet pentru sfaturi și susținere!'],
    },
  },
  'dl-cl-20': {
    basic: {
      options: [
        'Super, cum s-a terminat acest concurs?',
        'Super, cine a pregătit acest concurs?',
        'Super, de ce s-a mutat acest concurs?',
        'Super, când și unde va avea loc concursul?',
      ],
      correctAnswer: 'Super, când și unde va avea loc concursul?',
      acceptedAnswers: ['când și unde va avea loc', 'Interesant, când și unde va avea loc acest eveniment?'],
    },
    advanced: {
      options: [
        'Remarcabil! Care a fost bilanțul final al acestui eveniment?',
        'Remarcabil! Cine și-a asumat coordonarea acestui eveniment?',
        'Remarcabil! Din ce rațiuni a fost amânat acest eveniment?',
        'Remarcabil! În ce dată și în ce locație se va desfășura evenimentul?',
      ],
      correctAnswer: 'Remarcabil! În ce dată și în ce locație se va desfășura evenimentul?',
      acceptedAnswers: ['În ce dată și în ce locație', 'când și unde va avea loc acest eveniment'],
    },
  },

  // === Task 8.2: insert_reply (dl-ins-01..20) ===
  'dl-ins-01': {
    basic: {
      dialogContext: [
        '— Dragă Isidor, am mers cu micul Lucian la doctor în oraș și sunt mai liniștită.',
        '— [Выберите реплику Отца]',
        '— Doctorul a spus că băiatul este absolut întreg și înțelege tot.',
      ],
      options: [
        '— Îți mulțumesc foarte mult, Ana, că ai mers singură la oraș cu el.',
        '— Cred că doctorul ți-a spus că trebuie o mică tăiere sub limbă.',
        '— Doctorul mi-a zis că băiatul va vorbi abia când merge la școală.',
        '— Spune-mi repede, te rog, ce a spus doctorul după ce l-a văzut?',
      ],
      correctAnswer: '— Spune-mi repede, te rog, ce a spus doctorul după ce l-a văzut?',
      acceptedAnswers: ['ce a spus doctorul', 'ce concluzie a tras medicul'],
    },
    advanced: {
      dialogContext: [
        '— Dragă Isidor, m-am întors de la consultația din oraș cu micuțul Lucian, cuprinsă de un sentiment de ușurare.',
        '— [Выберите реплику Отца]',
        '— Medicul m-a încredințat că băiatul este absolut întreg și reacționează inteligent la orice îndemn.',
      ],
      options: [
        '— Îți sunt profund recunoscător, Ana, că ai înfruntat singură drumul spre oraș.',
        '— Presupun cu îngrijorare că doctorul a propus o intervenție ușoară sub limbă.',
        '— Bănuiesc că specialistul a confirmat o întârziere care va dura până la șapte ani.',
        '— Spune-mi fără zăbavă, te rog: ce diagnostic și ce concluzie a formulat medicul?',
      ],
      correctAnswer: '— Spune-mi fără zăbavă, te rog: ce diagnostic și ce concluzie a formulat medicul?',
      acceptedAnswers: ['ce diagnostic și ce concluzie', 'ce concluzie a tras medicul'],
    },
  },
  'dl-ins-02': {
    basic: {
      dialogContext: [
        '— Mă bucur! Dar cum crezi că îl putem ajuta să spună primele cuvinte?',
        '— [Выберите реплику Мамы]',
        '— Ai dreptate, vorba caldă și răbdarea îl vor ajuta să prindă curaj.',
      ],
      options: [
        '— Sunt de acord să mai așteptăm doi ani fără să facem nimic acasă.',
        '— Vreau să-l luăm cu binișorul și să vorbim cu el ca cu un băiat mare.',
        '— Mai bine întrebăm copiii din sat cum învață ei acasă cuvinte noi.',
        '— Cred că trebuie să-l certăm zilnic până pronunță clar sunetul «r».',
      ],
      correctAnswer: '— Vreau să-l luăm cu binișorul și să vorbim cu el ca cu un băiat mare.',
      acceptedAnswers: ['luăm cu binișorul', 'vorbim cu el ca cu un băiat mare'],
    },
    advanced: {
      dialogContext: [
        '— Mă bucur nespus! Totuși, prin ce metodă delicată îl putem determina să pășească spre rostire?',
        '— [Выберите реплику Мамы]',
        '— Ai perfectă dreptate: blândețea și răbdarea îi vor spulbera orice reținere sfioasă.',
      ],
      options: [
        '— Împărtășesc convingerea că trebuie să amânăm orice încercare încă doi ani.',
        '— Am hotărât să-l iau cu binișorul, apelând cu tact la mândria lui de copil mare.',
        '— Ar fi preferabil să consultăm mai întâi vecinii privind educația primară.',
        '— Consider că dojana fermă îl va sili mai rapid să articuleze consoana «r».',
      ],
      correctAnswer: '— Am hotărât să-l iau cu binișorul, apelând cu tact la mândria lui de copil mare.',
      acceptedAnswers: ['luăm cu binișorul', 'iau cu binișorul'],
    },
  },
  'dl-ins-03': {
    basic: {
      dialogContext: [
        '— Bună ziua, Mamă! Am nevoie de un sfat bun de la tine.',
        '— [Выберите реплику Лучиана]',
        '— Dragul meu, un prieten adevărat este sincer, grijuliu și te ajută la nevoie.',
      ],
      options: [
        '— Cred că nu putem avea prieteni buni dacă ei stau pe o altă stradă.',
        '— Spune-mi, te rog, cum este o prietenie bună și cum să găsesc prieteni?',
        '— Îți mulțumesc mult pentru sfatul tău bun despre colegii mei din sat.',
        '— Mă întreb de ce Vasile și Adam nu au venit azi dimineață la poarta noastră.',
      ],
      correctAnswer: '— Spune-mi, te rog, cum este o prietenie bună și cum să găsesc prieteni?',
      acceptedAnswers: ['cum este o prietenie bună', 'ce calități definesc o prietenie'],
    },
    advanced: {
      dialogContext: [
        '— Bună ziua, Mamă! Îmi îngăduiți să vă solicit un sfat înțelept într-o chestiune de suflet?',
        '— [Выберите реплику Лучиана]',
        '— Dragul mamei, prietenia autentică se clădește pe onestitate, devotament și solidaritate la nevoie.',
      ],
      options: [
        '— Sunt convins că o prietenie durabilă devine imposibilă dacă tovarășii locuiesc departe.',
        '— Aș dori să aflu părerea dumitale: ce valori definesc o prietenie statornică și cum o cultivăm?',
        '— Vă sunt profund recunoscător pentru reflecțiile privind loialitatea dintre colegi.',
        '— Mă întreb cu nedumerire de ce tovarășii de joacă nu s-au arătat astăzi pe uliță.',
      ],
      correctAnswer: '— Aș dori să aflu părerea dumitale: ce valori definesc o prietenie statornică și cum o cultivăm?',
      acceptedAnswers: ['ce valori definesc o prietenie', 'ce calități definesc o prietenie'],
    },
  },
  'dl-ins-04': {
    basic: {
      dialogContext: [
        '— Îți spun să fii mereu sincer, să asculți colegii și să împarți jocurile cu ei.',
        '— [Выберите реплику Лучиана]',
      ],
      options: [
        '— Îți mulțumesc din suflet, Mamă, pentru sfatul bun și pentru că mă ajuți mereu!',
        '— Ce părere ai despre prietenii mei care vin în fiecare zi la poarta noastră?',
        '— Îmi pare rău, dar nu vreau să împart deloc jucăriile mele cu alți copii.',
        '— Am înțeles din vorbele tale că este mai bine să mă joc singur în curte.',
      ],
      correctAnswer: '— Îți mulțumesc din suflet, Mamă, pentru sfatul bun și pentru că mă ajuți mereu!',
      acceptedAnswers: ['Îți mulțumesc din suflet, Mamă', 'mulțumesc pentru sfat'],
    },
    advanced: {
      dialogContext: [
        '— Îți recomand să cultivi sinceritatea, să manifestați empatie reciprocă și să prețuiești bucuria comună.',
        '— [Выберите реплику Лучиана]',
      ],
      options: [
        '— Îți exprim întreaga mea recunoștință, Mamă, pentru îndrumarea înțeleaptă și sprijinul necondiționat!',
        '— Ce impresie vă lasă colegii mei din sat care ne vizitează zilnic în curtea casei?',
        '— Îmi pare rău, însă nu pot subscrie la îndemnul de a împărtăși jocul cu vecinii.',
        '— Din considerațiile dumitale deduc că solitudinea este preferabilă oricărei prietenii.',
      ],
      correctAnswer: '— Îți exprim întreaga mea recunoștință, Mamă, pentru îndrumarea înțeleaptă și sprijinul necondiționat!',
      acceptedAnswers: ['întreaga mea recunoștință', 'Îți mulțumesc din suflet, Mamă'],
    },
  },
  'dl-ins-05': {
    basic: {
      dialogContext: [
        '— Bunicule, fac o temă la română despre tineri și bunici.',
        '— Cu mare drag, nepoate! Cu ce te ajut?',
        '— [Выберите реплику внука/внучки]',
      ],
      options: [
        '— Vă mulțumesc mult pentru povestea frumoasă de ieri seară.',
        '— Eu cred că tinerii de azi vor să lucreze mult la calculator.',
        '— Mă interesează mult ce hobby-uri și cărți aveați când erați tânăr.',
        '— Cred că tinerii de azi nu au nimic comun cu viața de demult.',
      ],
      correctAnswer: '— Mă interesează mult ce hobby-uri și cărți aveați când erați tânăr.',
      acceptedAnswers: ['ce hobby-uri și cărți aveați', 'ce pasiuni și cărți prefera'],
    },
    advanced: {
      dialogContext: [
        '— Bunicule, elaborez un proiect tematic despre dialogul între generații și evoluția idealurilor.',
        '— Cu nespusă bucurie, nepoate! Ce informații ți-ar fi de folos?',
        '— [Выберите реплику внука/внучки]',
      ],
      options: [
        '— Vă rămân îndatorat pentru amintirile pline de farmec evocate în conversația anterioară.',
        '— Vă asigur că generația Alpha aspiră spre profesii inovatoare în mediul digital.',
        '— Manifest un viu interes față de lecturile și preocupările ce defineau tinerețea dumneavoastră.',
        '— În opinia mea, orizontul nostru cultural diferă radical de tradițiile generației trecute.',
      ],
      correctAnswer: '— Manifest un viu interes față de lecturile și preocupările ce defineau tinerețea dumneavoastră.',
      acceptedAnswers: ['Manifest un viu interes față de lecturile', 'Mă interesează mult ce pasiuni'],
    },
  },
  'dl-ins-06': {
    basic: {
      dialogContext: [
        '— Dragi bunici, la mulți ani pentru 50 de ani împreună!',
        '— Vă mulțumim că ați venit! Vă amintiți de verile la noi la sat?',
        '— [Выберите реплику внука]',
      ],
      options: [
        '— Îmi pare rău, dar nu mi-au plăcut deloc verile petrecute aici.',
        '— Bunicule, vreau să te întreb ceva despre tema mea la școală.',
        '— Sigur! Îmi amintesc cu drag de vacanțele frumoase petrecute aici cu voi!',
        '— Scuze, bunicule, nu am auzit întrebarea. Poți să repeți, te rog?',
      ],
      correctAnswer: '— Sigur! Îmi amintesc cu drag de vacanțele frumoase petrecute aici cu voi!',
      acceptedAnswers: ['Îmi amintesc cu drag de vacanțele', 'experiențe de neuitat'],
    },
    advanced: {
      dialogContext: [
        '— Dragi bunici, vă adresăm cele mai calde urări cu prilejul Nunții de aur!',
        '— Vă mulțumim pentru prezență! Mai păstrați vii amintirile vacanțelor petrecute în gospodăria noastră?',
        '— [Выберите реплику внука]',
      ],
      options: [
        '— Regret sincer, însă nu împărtășesc entuziasmul față de acele vacanțe petrecute aici.',
        '— Bunicule, aș dori să solicit aprecierea dumitale privind proiectul despre generații.',
        '— Fără îndoială! Evoc cu duioșie acele veri luminoase, adevărate experiențe de neuitat.',
        '— Vă rog să mă scuzați, însă nu am recepționat clar întrebarea; o puteți relua?',
      ],
      correctAnswer: '— Fără îndoială! Evoc cu duioșie acele veri luminoase, adevărate experiențe de neuitat.',
      acceptedAnswers: ['Evoc cu duioșie acele veri', 'Îmi amintesc cu drag de vacanțele'],
    },
  },
  'dl-ins-07': {
    basic: {
      dialogContext: [
        '— Alo, Mihai! Am luat bilete la teatru pentru sâmbătă la șase...',
        '— [Выберите реплику]',
        '— Am zis că mergem sâmbătă, la ora șase, la Teatrul Național.',
      ],
      options: [
        '— Super! Îmi amintesc cu drag când am mers la teatru duminică trecută.',
        '— Hai să luăm bilete pentru vineri, căci sâmbătă am meci de fotbal.',
        '— Scuze, se aude rău telefonul! Poți să repeți, te rog, ora și locul?',
        '— Cred că sâmbătă seara este mai bine să stăm acasă și să citim.',
      ],
      correctAnswer: '— Scuze, se aude rău telefonul! Poți să repeți, te rog, ora și locul?',
      acceptedAnswers: ['Poți să repeți', 'ora și locul'],
    },
    advanced: {
      dialogContext: [
        '— Alo, Mihai! Am rezervat deja locurile la spectacolul de sâmbătă de la ora optsprezece...',
        '— [Выберите реплику]',
        '— Repet cu claritate: reprezentația începe sâmbătă la ora optsprezece, la Teatrul Național.',
      ],
      options: [
        '— Minunat! Evoc cu mare plăcere seara petrecută la Teatrul Național săptămâna trecută.',
        '— Îți sugerez să reprogramăm ieșirea pentru vineri, întrucât sâmbătă particip la antrenament.',
        '— Te rog să mă scuzi, dar conexiunea are întreruperi; ai putea repeta ora și locația?',
        '— Din punctul meu de vedere, sâmbătă seara ar fi mai inspirat să aprofundăm lectura romanului.',
      ],
      correctAnswer: '— Te rog să mă scuzi, dar conexiunea are întreruperi; ai putea repeta ora și locația?',
      acceptedAnswers: ['ai putea repeta ora și locația', 'Îmi poți repeta, te rog, ora și locul'],
    },
  },
  'dl-ins-08': {
    basic: {
      dialogContext: [
        '— De ce descrie poetul toamna rece și câmpurile goale în poezia lui Eminescu?',
        '— [Выберите реплику]',
      ],
      options: [
        '— Din text înțeleg că natura tristă arată dorul și singurătatea lui fără persoana iubită.',
        '— Spune-mi ce părere ai tu: când a scris Eminescu această poezie tristă de toamnă?',
        '— Din text înțeleg că poetul este foarte vesel când pleacă păsările toamna.',
        '— Îți sugerez să citești încă o dată poezia și să scrii toate cuvintele noi.',
      ],
      correctAnswer: '— Din text înțeleg că natura tristă arată dorul și singurătatea lui fără persoana iubită.',
      acceptedAnswers: ['natura tristă arată dorul', 'sugerează tristețea și singurătatea'],
    },
    advanced: {
      dialogContext: [
        '— Care crezi că este rolul peisajului autumnal și al câmpurilor pustii în lirica eminesciană?',
        '— [Выберите реплику]',
      ],
      options: [
        '— Din analiza versurilor deduc că natura dezolantă reflectă melancolia și solitudinea eului liric.',
        '— Aș dori să aflu dacă poetul a compus această elegie anterior despărțirii de Veronica.',
        '— Din lectură se desprinde bucuria senină a poetului în fața plecării stolurilor.',
        '— Îți propun să reexaminezi strofa finală pentru a identifica toate figurile de stil.',
      ],
      correctAnswer: '— Din analiza versurilor deduc că natura dezolantă reflectă melancolia și solitudinea eului liric.',
      acceptedAnswers: ['natura dezolantă reflectă melancolia', 'Din cele citite am dedus că natura pustie'],
    },
  },
  'dl-ins-09': {
    basic: {
      dialogContext: [
        '— Am așteptat atât de mult să vii! De ce ai venit târziu?',
        '— [Выберите реплику с опорными словами стр. 45]',
      ],
      options: [
        '— Îmi pare rău, dar nu cred că am întârziat mult, abia a început ploaia.',
        '— Cel mai important lucru acum este să nu vorbim deloc despre ceas.',
        '— Poți să spui încă o dată? Am emoții mari și nu am înțeles bine.',
        '— Mă scuz că m-am reținut! Regret mult și te rog să mă ierți!',
      ],
      correctAnswer: '— Mă scuz că m-am reținut! Regret mult și te rog să mă ierți!',
      acceptedAnswers: ['Mă scuz că m-am reținut', 'Regret sincer', 'mă ierți'],
    },
    advanced: {
      dialogContext: [
        '— Te-am așteptat cu atâta emoție și neliniște! Ce te-a împiedicat să ajungi la timp?',
        '— [Выберите реплику с опорными словами стр. 45]',
      ],
      options: [
        '— Regret, dar nu pot admite că m-am reținut nejustificat, întrucât ploaia abia a pornit.',
        '— În opinia mea, ar fi preferabil să ignorăm detaliile legate de oră și punctualitate.',
        '— Ai putea reformula întrebarea? Copleșit de emoții, nu am surprins esența reproșului.',
        '— Mă scuz din adâncul sufletului că m-am reținut! Regret enorm și implor să mă ierți.',
      ],
      correctAnswer: '— Mă scuz din adâncul sufletului că m-am reținut! Regret enorm și implor să mă ierți.',
      acceptedAnswers: ['Mă scuz din adâncul sufletului că m-am reținut', 'Regret enorm'],
    },
  },
  'dl-ins-10': {
    basic: {
      dialogContext: [
        '— Te rog să mă crezi că a fost aglomerație pe drum. Mă ierți?',
        '— [Выберите ответную реплику]',
      ],
      options: [
        '— Spune-mi exact la ce oră a fost blocat drumul până în parc!',
        '— Te cred și te iert din inimă; sunt fericit că suntem împreună.',
        '— Îmi pare rău, dar trebuia să-mi scrii o scrisoare lungă de ieri.',
        '— Nu știu dacă pot să te cred, așa că merg acasă singur acum.',
      ],
      correctAnswer: '— Te cred și te iert din inimă; sunt fericit că suntem împreună.',
      acceptedAnswers: ['Te cred și te iert', 'te iert din toată inima'],
    },
    advanced: {
      dialogContext: [
        '— Crede-mă, te rog, că blocajul neprevăzut m-a reținut împotriva voinței mele. Mă poți ierta?',
        '— [Выберите ответную реплику]',
      ],
      options: [
        '— Ce date concrete îmi poți furniza privind ora exactă a blocajului rutier?',
        '— Îți acord deplină încredere și te iert sincer, prețuind mai presus de orice prezența ta.',
        '— Regret, însă aș fi preferat să mă înștiințezi în prealabil printr-o epistolă lămuritoare.',
        '— Ezit încă să-ți dau crezare, motiv pentru care consider oportun să ne despărțim.',
      ],
      correctAnswer: '— Îți acord deplină încredere și te iert sincer, prețuind mai presus de orice prezența ta.',
      acceptedAnswers: ['Îți acord deplină încredere și te iert', 'Te înțeleg și te cred'],
    },
  },
  'dl-ins-11': {
    basic: {
      dialogContext: [
        '— Bună ziua, doamnă bibliotecară! Aveți un minut liber pentru noi?',
        '— Bună ziua, dragi elevi! Sigur, vă ascult.',
        '— [Выберите реплику ученика]',
      ],
      options: [
        '— Îmi pare rău, dar nu ne place deloc orarul sălii de lectură de azi.',
        '— Vrem să facem un concurs de eseuri despre lectură și vă cerem părerea.',
        '— Vă mulțumim mult că ne-ați dat deja toate premiile și diplomele!',
        '— Din poezia lui Nicolae Dabija știm că biblioteca este un loc viu.',
      ],
      correctAnswer: '— Vrem să facem un concurs de eseuri despre lectură și vă cerem părerea.',
      acceptedAnswers: ['Vrem să facem un concurs', 'Dorim să organizăm un concurs de eseuri'],
    },
    advanced: {
      dialogContext: [
        '— Bună ziua, distinsă doamnă bibliotecară! Ne acordați câteva clipe pentru o propunere culturală?',
        '— Bună ziua, dragi liceeni! Cu nespusă plăcere, prezentați-mi inițiativa voastră.',
        '— [Выберите реплику ученика]',
      ],
      options: [
        '— Regretăm sincer, însă nu putem fi de acord cu regulamentul actual al sălii de lectură.',
        '— Intenționăm să inițiem un concurs de eseuri intitulat «Lectura între necesitate și plăcere» și solicităm aprecierea dumneavoastră.',
        '— Vă exprimăm recunoștința pentru că ne-ați acordat deja distincțiile și diplomele concursului.',
        '— Din lectura poeziei «Biblioteca» de Nicolae Dabija deducem valoarea spirituală a cărții.',
      ],
      correctAnswer: '— Intenționăm să inițiem un concurs de eseuri intitulat «Lectura între necesitate și plăcere» și solicităm aprecierea dumneavoastră.',
      acceptedAnswers: ['Intenționăm să inițiem un concurs', 'Dorim să organizăm un concurs'],
    },
  },
  'dl-ins-12': {
    basic: {
      dialogContext: [
        '— Ce sfaturi ne dați ca să vină mulți colegi la concurs?',
        '— [Выберите реплику библиотекаря]',
      ],
      options: [
        '— Îmi pare rău, dar cred că elevii de azi nu mai vor să vină la concurs.',
        '— Spuneți-mi ce părere aveți voi despre noua sală de lectură de aici.',
        '— Vă mulțumesc mult că ați scris deja toate eseurile pentru concurs.',
        '— Vă propun să faceți o expoziție de cărți și să invitați un scriitor.',
      ],
      correctAnswer: '— Vă propun să faceți o expoziție de cărți și să invitați un scriitor.',
      acceptedAnswers: ['faceți o expoziție de cărți', 'Vă sugerez să pregătiți o expoziție'],
    },
    advanced: {
      dialogContext: [
        '— Ce recomandări metodice ne puteți oferi pentru a trezi entuziasmul cât mai multor colegi?',
        '— [Выберите реплику библиотекаря]',
      ],
      options: [
        '— Din păcate, mă îndoiesc că tinerii generației Alpha mai manifestă interes pentru competiții literare.',
        '— Aș dori să cunosc impresiile voastre despre modernizarea recentă a sălii de lectură.',
        '— Vă felicit pentru faptul că ați redactat integral toate eseurile inspirate din romanul «Lia».',
        '— Vă recomand cu căldură să vernisați o expoziție de carte contemporană și să cooptați un scriitor în juriu.',
      ],
      correctAnswer: '— Vă recomand cu căldură să vernisați o expoziție de carte contemporană și să cooptați un scriitor în juriu.',
      acceptedAnswers: ['vernisați o expoziție de carte', 'Vă sugerez să pregătiți o expoziție'],
    },
  },
  'dl-ins-13': {
    basic: {
      dialogContext: [
        '— Vă oferim și sala de lectură pentru premiere.',
        '— [Выберите финальную реплику ученика]',
      ],
      options: [
        '— Ce premii speciale primesc câștigătorii concursului nostru?',
        '— Scuze, puteți să repetați în ce zi facem premierea finală?',
        '— Îmi pare rău, dar nu vrem să facem premierea în sala școlii.',
        '— Vă mulțumim din suflet pentru ideile bune și pentru tot ajutorul!',
      ],
      correctAnswer: '— Vă mulțumim din suflet pentru ideile bune și pentru tot ajutorul!',
      acceptedAnswers: ['Vă mulțumim din suflet pentru ideile bune', 'mulțumim pentru aceste sugestii'],
    },
    advanced: {
      dialogContext: [
        '— Vă vom pune cu bucurie la dispoziție sala de lectură pentru ceremonia de premiere.',
        '— [Выберите финальную реплику ученика]',
      ],
      options: [
        '— Ce informații exacte ne puteți furniza privind distincțiile obținute de Cercul literar?',
        '— Îmi cer scuze, ați putea relua data stabilită pentru festivitatea de închidere?',
        '— Regretăm, dar nu putem agrea desfășurarea ceremoniei în incinta bibliotecii.',
        '— Vă exprimăm profunda noastră recunoștință pentru sugestiile prețioase și sprijinul constant!',
      ],
      correctAnswer: '— Vă exprimăm profunda noastră recunoștință pentru sugestiile prețioase și sprijinul constant!',
      acceptedAnswers: ['profunda noastră recunoștință', 'Vă mulțumim din suflet pentru aceste sugestii'],
    },
  },
  'dl-ins-14': {
    basic: {
      dialogContext: [
        '— Eu cred că cititul este util doar până terminăm școala.',
        '— [Выберите реплику]',
      ],
      options: [
        '— Ai dreptate: după școală, orice carte este doar o pierdere de timp.',
        '— Nu sunt de acord: cititul ne ajută să gândim și ne aduce bucurie mereu.',
        '— Scuze că te întrerup, poți să repeți ce examene dăm luna aceasta?',
        '— Sunt de acord, pentru că doctorul din poveste citește în fiecare zi.',
      ],
      correctAnswer: '— Nu sunt de acord: cititul ne ajută să gândim și ne aduce bucurie mereu.',
      acceptedAnswers: ['Nu sunt de acord', 'ne aduce bucurie'],
    },
    advanced: {
      dialogContext: [
        '— Susțin că lectura reprezintă o obligație utilă exclusiv până la absolvirea studiilor.',
        '— [Выберите реплику]',
      ],
      options: [
        '— Subscriu la ideea ta: odată obținută diploma, lectura își pierde orice rost practic.',
        '— Îmi permit să te contrazic argumentat: lectura nu este o corvoadă școlară, ci o sursă perpetuă de elevare intelectuală.',
        '— Scuză-mi intervenția, ai putea repeta calendarul exact al probelor de evaluare?',
        '— Împărtășesc opinia ta, întrucât medicul evocat de Călinescu își cultivă mintea zilnic.',
      ],
      correctAnswer: '— Îmi permit să te contrazic argumentat: lectura nu este o corvoadă școlară, ci o sursă perpetuă de elevare intelectuală.',
      acceptedAnswers: ['îmi permit să te contrazic', 'nu pot fi de acord', 'corvoadă școlară'],
    },
  },
  'dl-ins-15': {
    basic: {
      dialogContext: [
        '— Salut! Scuze că am întârziat iar 25 de minute, am avut treabă.',
        '— [Выберите дипломатичную реплику]',
      ],
      options: [
        '— Nu este nicio problemă, poți întârzia și o oră, eu nu mă grăbesc.',
        '— Nu se poate așa! De azi nu mai vorbesc niciodată cu tine!',
        '— Poți să spui încă o dată? Nu am auzit de ce ai întârziat azi.',
        '— Prețuiesc prietenia noastră, dar te rog să vii la timp, altfel mă supăr.',
      ],
      correctAnswer: '— Prețuiesc prietenia noastră, dar te rog să vii la timp, altfel mă supăr.',
      acceptedAnswers: ['Prețuiesc prietenia noastră', 'vii la timp', 'Apreciez mult prietenia noastră'],
    },
    advanced: {
      dialogContext: [
        '— Salut! Îmi cer scuze că m-am reținut din nou douăzeci și cinci de minute, am fost prins cu treburi urgente.',
        '— [Выберите дипломатичную реплику]',
      ],
      options: [
        '— Nu are nicio însemnătate, poți sosi chiar cu o oră mai târziu, dispun de tot timpul.',
        '— Conduita ta este inadmisibilă; întrerup definitiv colaborarea cu o persoană atât de neserioasă!',
        '— Ai putea reformula justificarea ta? Nu am dedus dacă ai ratat transportul sau ai avut treburi.',
        '— Prețuiesc sincer prietenia noastră, însă te rog ferm să respecți ora stabilită, căci așteptarea denotă lipsă de respect.',
      ],
      correctAnswer: '— Prețuiesc sincer prietenia noastră, însă te rog ferm să respecți ora stabilită, căci așteptarea denotă lipsă de respect.',
      acceptedAnswers: ['te rog ferm să respecți ora stabilită', 'Apreciez mult prietenia noastră'],
    },
  },
  'dl-ins-16': {
    basic: {
      dialogContext: [
        '— Nu ești cumva bolnav, maică? Stai toată ziua în casă și citești!',
        '— [Выберите реплику профессора]',
      ],
      options: [
        '— Da, am nevoie de medicamente, la fel ca fata care stătea înainte aici.',
        '— Aveți dreptate: trebuie să vând toate cărțile ca să nu mă credeți ciudat.',
        '— Nu vă privește ce fac eu în camera mea, dacă vă plătesc banii la timp.',
        '— Sunt sănătos complet, doamnă! Eu citesc în fiecare zi cu mare plăcere.',
      ],
      correctAnswer: '— Sunt sănătos complet, doamnă! Eu citesc în fiecare zi cu mare plăcere.',
      acceptedAnswers: ['sănătos complet', 'sănătos tun', 'citesc cu mare plăcere'],
    },
    advanced: {
      dialogContext: [
        '— Nu te-a ajuns vreo boală, maică? Tot mai înveți și stai necontenit cu nasul în cărți?',
        '— [Выберите реплику профессора]',
      ],
      options: [
        '— Din nefericire am nevoie de aspirină, asemenea fostei dumneavoastră chiriașe de la medicină.',
        '— Constat că aveți dreptate: se cuvine să renunț la bibliotecă pentru a evita suspiciunile.',
        '— Activitățile mele intelectuale din cameră nu vă privesc atât timp cât achit chiria punctual.',
        '— Vă asigur că mă bucur de o sănătate deplină, doamnă; lectura îmi oferă o bucurie autentică.',
      ],
      correctAnswer: '— Vă asigur că mă bucur de o sănătate deplină, doamnă; lectura îmi oferă o bucurie autentică.',
      acceptedAnswers: ['sănătate deplină', 'sănătos tun'],
    },
  },
  'dl-ins-17': {
    basic: {
      dialogContext: [
        '— Bună ziua! Cu ce vă pot ajuta azi?',
        '— [Выберите реплику читателя]',
        '— Sigur, cartea «Lia» este pe raftul de literatură modernă. Scrieți numele pe fișă, vă rog.',
      ],
      options: [
        '— Vreau să știu dacă aveți cartea «Lia» de Nicolae Rusu și unde o găsesc.',
        '— Din cartea «Lia» de Nicolae Rusu am înțeles că eroina este o femeie mândră.',
        '— Spuneți-mi părerea: este mai bine să citesc «Lia» sau poeziile lui Blaga?',
        '— Îmi pare rău, dar nu vreau să scriu fișa înainte să văd cartea pe raft.',
      ],
      correctAnswer: '— Vreau să știu dacă aveți cartea «Lia» de Nicolae Rusu și unde o găsesc.',
      acceptedAnswers: ['aveți cartea «Lia»', 'aveți în fondul bibliotecii romanul «Lia»'],
    },
    advanced: {
      dialogContext: [
        '— Bună ziua! Cu ce informații bibliografice vă pot fi de folos astăzi?',
        '— [Выберите реплику читателя]',
        '— Cu certitudine, volumul «Lia» figurează la secțiunea de literatură contemporană; completați buletinul de cerere.',
      ],
      options: [
        '— Aș dori să verific dacă biblioteca dispune de romanul «Lia» de Nicolae Rusu și la ce cotă se află.',
        '— Din analiza romanului «Lia» am dedus că protagonista manifestă un orgoliu pronunțat.',
        '— V-aș solicita aprecierea critică privind alegerea între romanul «Lia» și proza lui Blaga.',
        '— Regret, dar nu pot consimți să completez formularul înaintea consultării raftului.',
      ],
      correctAnswer: '— Aș dori să verific dacă biblioteca dispune de romanul «Lia» de Nicolae Rusu și la ce cotă se află.',
      acceptedAnswers: ['dispune de romanul «Lia»', 'aveți în fondul bibliotecii romanul «Lia»'],
    },
  },
  'dl-ins-18': {
    basic: {
      dialogContext: [
        '— Ce meserie crezi că este bună pentru mine pe viitor?',
        '— [Выберите реплику с советом]',
      ],
      options: [
        '— Pentru că îți place calculatorul și rezolvi probleme, îți propun domeniul IT.',
        '— Pentru că tinerii scriu scrisori pe hârtie, este bine să lucrezi la poștă.',
        '— Cred sincer că meseriile la calculator nu sunt utile azi, mai bine renunți.',
        '— Îți mulțumesc mult pentru acest sfat bun despre calculator și aplicații!',
      ],
      correctAnswer: '— Pentru că îți place calculatorul și rezolvi probleme, îți propun domeniul IT.',
      acceptedAnswers: ['îți propun domeniul IT', 'securitatea cibernetică'],
    },
    advanced: {
      dialogContext: [
        '— Ce orientare profesională apreciezi că s-ar potrivi profilului și aptitudinilor mele?',
        '— [Выберите реплику с советом]',
      ],
      options: [
        '— Întrucât dovedești aptitudini digitale și gândire analitică, îți recomand securitatea cibernetică.',
        '— Deoarece generația Alpha preferă corespondența epistolară, ar fi inspirat să alegi arhivistica.',
        '— Mărturisesc sincer că profesiile tehnologice sunt lipsite de perspectivă, deci evită-le ferm.',
        '— Îți mulțumesc din suflet pentru îndrumarea pertinentă privind securitatea cibernetică!',
      ],
      correctAnswer: '— Întrucât dovedești aptitudini digitale și gândire analitică, îți recomand securitatea cibernetică.',
      acceptedAnswers: ['îți recomand securitatea cibernetică', 'îți sugerez securitatea cibernetică'],
    },
  },
  'dl-ins-19': {
    basic: {
      dialogContext: [
        '— Îmi pare bine să te cunosc! Ce hobby-uri ai și ce obiect îți place la școală?',
        '— [Выберите полную реплику]',
      ],
      options: [
        '— Și mie îmi pare bine! Îmi place mult să citesc și să lucrez pe PC, iar obiectul preferat e matematica.',
        '— Mulțumesc de întrebare, dar vreau să vorbim mâine despre toți colegii noștri noi.',
        '— Spune-mi ce crezi tu despre profesorul de matematică și despre manualul nou.',
        '— Scuze, am uitat cum te cheamă și nu știu ce lecție avem noi chiar acum la școală.',
      ],
      correctAnswer: '— Și mie îmi pare bine! Îmi place mult să citesc și să lucrez pe PC, iar obiectul preferat e matematica.',
      acceptedAnswers: ['Îmi place mult să citesc', 'Sunt pasionat de lectură'],
    },
    advanced: {
      dialogContext: [
        '— Mă bucur să facem cunoștință! Care sunt preocupările tale extrășcolare și disciplina de suflet la liceu?',
        '— [Выберите полную реплику]',
      ],
      options: [
        '— Încântat de cunoștință! Sunt pasionat de lectură și informatică, iar matematica rămâne disciplina mea predilectă.',
        '— Vă mulțumesc pentru interes, însă aș prefera să abordăm mâine subiectul colectivului nostru.',
        '— Aș dori să solicit impresia dumitale privind stilul de predare al profesorului de matematică.',
        '— Îmi cer iertare, am omis numele tău și nu cunosc cu exactitate orarul primei ore.',
      ],
      correctAnswer: '— Încântat de cunoștință! Sunt pasionat de lectură și informatică, iar matematica rămâne disciplina mea predilectă.',
      acceptedAnswers: ['disciplina mea predilectă', 'Sunt pasionat de lectură'],
    },
  },
  'dl-ins-20': {
    basic: {
      dialogContext: [
        '— Cred că scrisorile lui Eminescu și ale Veronicăi Micle ne ajută să înțelegem bine emoțiile lor reale.',
        '— [Выберите реплику согласия и дополнения]',
      ],
      options: [
        '— Nu sunt de acord cu tine: scrisorile personale ascund emoțiile adevărate ale oamenilor.',
        '— Azi avem telefoane moderne, deci scrisorile vechi nu mai au niciun rost pentru noi.',
        '— Sunt de acord cu tine! Fără aceste scrisori, nu am cunoaște bine viața și sufletul lor.',
        '— Spune-mi exact în ce an și în ce zi a trimis Veronica Micle ultima ei scrisoare?',
      ],
      correctAnswer: '— Sunt de acord cu tine! Fără aceste scrisori, nu am cunoaște bine viața și sufletul lor.',
      acceptedAnswers: ['Sunt de acord cu tine', 'Împărtășesc aceeași opinie'],
    },
    advanced: {
      dialogContext: [
        '— Consider că epistolarele dintre Mihai Eminescu și Veronica Micle dezvăluie autenticitatea profundă a epocii și a trăirilor lor.',
        '— [Выберите реплику согласия и дополнения]',
      ],
      options: [
        '— Regret, dar nu pot subscrie: corespondența intimă disimulează trăirile autentice ale creatorilor.',
        '— Întrucât tehnologia contemporană domină comunicarea, epistolele clasice devin complet desuete.',
        '— Subscriu pe deplin la această observație! Fără aceste mărturii tulburătoare, portretul lor spiritual ar fi incomplet.',
        '— Ce date cronologice precise ne poți indica privind expedierea ultimei epistole de către Veronica Micle?',
      ],
      correctAnswer: '— Subscriu pe deplin la această observație! Fără aceste mărturii tulburătoare, portretul lor spiritual ar fi incomplet.',
      acceptedAnswers: ['Subscriu pe deplin', 'Împărtășesc aceeași opinie'],
    },
  },
};
