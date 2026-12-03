import type { GuideExample, GuidePhrase, TaskNumber } from '../../types/exam';
import type { VocabLevel } from '../../types/vocab';

export interface GuideTierOverride {
  templates?: GuidePhrase[];
  examples?: Partial<Pick<GuideExample, 'prompt' | 'goodAnswer'>>[];
}

export const GUIDE_TIERS: Record<TaskNumber, Partial<Record<VocabLevel, GuideTierOverride>>> = {
  1: {
    basic: {
      templates: [
        { ro: 'barem = măcar', ru: 'хотя бы', usage: 'частый синоним со стр. 17' },
        { ro: 'nădejde = speranță', ru: 'надежда', usage: 'базовый хит Благи' },
        { ro: 'surâs = zâmbet', ru: 'улыбка', usage: 'простая точная замена' },
        { ro: 'primejdie = pericol', ru: 'опасность', usage: 'стр. 17, 57' },
        { ro: 'făptură = ființă', ru: 'существо', usage: 'стр. 6, 18' },
        { ro: 'clișeu = șablon', ru: 'шаблон', usage: 'стр. 68' },
      ],
    },
    advanced: {
      templates: [
        { ro: 'barem = măcar / cel puțin', ru: 'хотя бы / по крайней мере', usage: 'различай с омонимом barem de evaluare (стр. 17, 19)' },
        { ro: 'nădejde = speranță / încredere', ru: 'надежда', usage: 'с артиклем: nădejdea → speranța (стр. 17)' },
        { ro: 'vrednic = demn / merituos', ru: 'достойный', usage: 'проверяется и в повторении стр. 57' },
        { ro: 'primejdie = pericol / risc', ru: 'опасность', usage: 'множ. ч. ж.р.: primejdii → pericole' },
        { ro: 'intrigat = contrariat / nedumerit', ru: 'озадаченный / сбитый с толку', usage: 'лексика Кэлинеску (стр. 68)' },
        { ro: 'a perpetua = a continua / a transmite mai departe', ru: 'увековечивать / передавать дальше', usage: 'книжная лексика стр. 68' },
      ],
    },
  },
  2: {
    basic: {
      templates: [
        { ro: 'El prezintă cartea. (без частицы)', ru: 'он представляет книгу (кого/что)', usage: 'прямое действие' },
        { ro: 'El se prezintă. (se = сам)', ru: 'он представляется (сам)', usage: 'возвратное действие' },
        { ro: 'El își prezintă ideea. (își + слово-a)', ru: 'он представляет свою идею', usage: 'без «sa»!' },
      ],
    },
    advanced: {
      templates: [
        { ro: 'El prezintă o operă / cunoaște literatura / apără adevărul.', ru: 'прямой переходный глагол с дополнением', usage: 'Acuzativ direct' },
        { ro: 'El se prezintă cu modestie / s-au cunoscut întâmplător / se bucură.', ru: 'возвратное или взаимное действие', usage: 'Acuzativ reflexiv (se)' },
        { ro: 'El își prezintă opinia / își cunoaște obligațiile / și-a întors privirea.', ru: 'дательный притяжания (без плеоназма sa/său)', usage: 'Dativ posesiv (își + substantiv articulat)' },
      ],
    },
  },
  3: {
    basic: {
      templates: [
        { ro: '... este un personaj bun din cartea «...» de ...', ru: '... — добрый герой из книги «...» автора ...' },
        { ro: 'El / Ea este ... și ..., pentru că ...', ru: 'Он / Она ... и ..., потому что ...' },
        { ro: 'Acest lucru se vede când el / ea ...', ru: 'Это видно, когда он / она ...' },
        { ro: 'Îl / O plac pe ... pentru bunătatea și grija lui / ei.', ru: 'Мне нравится ... за его / её доброту и заботу.' },
      ],
      examples: [
        {
          goodAnswer:
            'Mama este un personaj principal din cartea «Hronicul și cântecul vârstelor» de Lucian Blaga. Ea este o femeie grijulie și bună, pentru că îl duce pe Lucian la doctor când vede că nu vorbește. Totodată, Mama are multă răbdare și îi vorbește cald ca unui copil mare. O respect mult pe Mama pentru dragostea și grija ei mare față de familie.',
        },
        {
          goodAnswer:
            'Tânărul din textul lui George Călinescu este un profesor tânăr care stă la o gazdă bătrână. El este un om deștept și harnic, pentru că citește zilnic de plăcere și cumpără cărți noi. În discuția cu bătrâna, el este calm și politicos și plătește chiria la timp. Îl admir pe profesor pentru că iubește mult cărțile.',
        },
      ],
    },
    advanced: {
      templates: [
        { ro: '... întruchipează figura centrală a operei «...» semnate de ...', ru: '... воплощает центральный образ произведения «...» автора ...' },
        { ro: 'Sub aspect moral, se remarcă prin ... și ..., fapt probat atunci când ...', ru: 'В нравственном плане выделяется ..., что доказано, когда ...' },
        { ro: 'Totodată, conduita sa atestă ..., întrucât ...', ru: 'Вместе с тем его поведение подтверждает ..., так как ...' },
        { ro: 'Nutresc o sinceră admirație față de ..., care devine un model de ...', ru: 'Я искренне восхищаюсь ..., служащим примером ...' },
      ],
    },
  },
  4: {
    basic: {
      templates: [
        { ro: 'În primul rând, ... pentru că în text se vede că ...', ru: 'Во-первых, ... потому что в тексте видно, что ...' },
        { ro: 'În al doilea rând, un alt argument este că ...', ru: 'Во-вторых, ещё один аргумент — то, что ...' },
        { ro: 'În al treilea rând, autorul arată că ...', ru: 'В-третьих, автор показывает, что ...' },
        { ro: 'Deci este clar că ...', ru: 'Итак, ясно, что ...' },
      ],
      examples: [
        {
          goodAnswer:
            'În primul rând, Mama era atentă cu fiul ei și s-a îngrijorat când băiatul nu vorbea la patru ani. În al doilea rând, ea a mers cu el la oraș să îl vadă un doctor bun. În al treilea rând, acasă Mama l-a luat cu binișorul și l-a ajutat să spună primele cuvinte.',
        },
      ],
    },
    advanced: {
      templates: [
        { ro: 'Într-o primă instanță / În primul rând, textul relevă faptul că ...', ru: 'В первую очередь, текст выявляет факт, что ...' },
        { ro: 'În al doilea rând, o dovadă elocventă o constituie episodul în care ...', ru: 'Во-вторых, убедительным доказательством служит эпизод, где ...' },
        { ro: 'În al treilea rând / Mai mult decât atât, atitudinea personajului confirmă că ...', ru: 'В-третьих / Более того, позиция героя подтверждает, что ...' },
        { ro: 'Prin urmare, argumentele evidențiază convingător teza propusă.', ru: 'Следовательно, аргументы убедительно раскрывают тезис.' },
      ],
    },
  },
  5: {
    basic: {
      templates: [
        { ro: 'Apreciez faptul că ..., pentru că așa face un om bun.', ru: 'Я ценю то, что ..., так как так поступает хороший человек.' },
        { ro: 'Critic faptul că ..., pentru că asta face rău altora.', ru: 'Я критикую то, что ..., потому что это вредит другим.' },
        { ro: 'Nu accept faptul că ..., deoarece fiecare trebuie să fie sincer.', ru: 'Я не принимаю то, что ..., потому что каждый должен быть честным.' },
      ],
      examples: [
        {
          goodAnswer:
            'Nu accept faptul că Lionel i-a spus o minciună tristă fratelui mic despre Rafira, deoarece gluma urâtă îi face copilului mare frică.',
        },
        {
          goodAnswer:
            'Apreciez faptul că tânărul profesor citește zilnic de plăcere și după facultate, deoarece cărțile ne fac mintea mai bogată.',
        },
      ],
    },
    advanced: {
      templates: [
        { ro: 'Apreciez faptul că ..., deoarece această conduită atestă integritate și noblețe morală.', ru: 'Одобряю, что ..., так как это поведение свидетельствует о цельности и благородстве.' },
        { ro: 'Critic ferm faptul că ..., întrucât o asemenea atitudine generează consecințe negative.', ru: 'Решительно критикую ..., поскольку такая позиция порождает негативные последствия.' },
        { ro: 'Nu pot accepta faptul că ..., deoarece demnitatea umană reclamă respect și responsabilitate.', ru: 'Не могу принять ..., так как человеческое достоинство требует уважения и ответственности.' },
      ],
    },
  },
  6: {
    basic: {
      templates: [
        { ro: 'Кому? îmi / îți / îi / ne / vă / le', ru: 'Дательный падеж (mi-a scris, le-am spus)' },
        { ro: 'Кого? mă / te / îl / o / ne / vă / îi / le', ru: 'Винительный падеж (l-am citit, am văzut-o)' },
        { ro: 'Сам: eu însumi / ea însăși / ei înșiși', ru: 'Усилительное местоимение (по роду и числу)' },
      ],
    },
    advanced: {
      templates: [
        { ro: 'Dativ neaccentuat: îmi / îți / îi / ne / vă / le (mi-ai, i-am, să-i)', ru: 'Безударный Dativ с дефисом и элизией' },
        { ro: 'Acuzativ neaccentuat: l-am citit / am citit-o / nu o citesc / nu-i venera', ru: 'Порядок и элизия Acuzativ (особенно «o» после глагола!)' },
        { ro: 'Cratimă dublă: nu-mi-l, dându-mi-o (стр. 48–49)', ru: 'Двойной дефис в поэтических и глагольных связках' },
      ],
    },
  },
  7: {
    basic: {
      templates: [
        { ro: '1) Acest proverb arată că ... este foarte important în viață.', ru: 'Смысл: эта пословица показывает, что ... очень важно в жизни.' },
        { ro: '2) Această idee se vede și în textul «...», unde personajul ...', ru: 'Текст: эта мысль видна и в тексте «...», где герой ...' },
        { ro: '3) În viața noastră, de exemplu, un elev ...', ru: 'Жизнь: в нашей жизни, например, ученик ...' },
        { ro: '4) Deci trebuie să prețuim ... și să fim ...', ru: 'Вывод: поэтому нужно ценить ... и быть ...' },
      ],
      examples: [
        {
          goodAnswer:
            '1) Acest proverb arată că prietenia adevărată este foarte prețioasă, chiar dacă nu ține mulți ani.\n2) Acest lucru se vede la Lucian Blaga, care nu îi uită pe Rafira și pe colegii lui din sat.\n3) În viața de zi cu zi, și o prietenie scurtă din tabără lasă amintiri foarte frumoase.\n4) Deci trebuie să respectăm fiecare om care ne-a fost prieten sincer.',
        },
        {
          goodAnswer:
            '1) Proverbul «Cine știe carte are patru ochi» spune că omul care citește vede lumea mai clar.\n2) Acest lucru se vede la profesorul lui George Călinescu, care citește zilnic din plăcere.\n3) De exemplu, un elev care citește zilnic știe multe cuvinte și alege mai bine.\n4) În concluzie, cititul este cel mai bun drum spre cunoaștere.',
        },
      ],
    },
    advanced: {
      templates: [
        { ro: '1) Această cugetare consacră ideea profundă potrivit căreia ...', ru: 'Смысл на 9–10 баллов' },
        { ro: '2) Adevărul acestei maxime se reflectă exemplar în textul «...», unde ...', ru: 'Связь с произведением из программы' },
        { ro: '3) În realitatea contemporană, un exemplu elocvent îl reprezintă ...', ru: 'Жизненный аргумент' },
        { ro: '4) Prin urmare, se cuvine să valorificăm ... pentru a ne împlini moral.', ru: 'Обобщающий этический вывод' },
      ],
    },
  },
  8: {
    basic: {
      templates: [
        { ro: 'Bună ziua! / Salut! Mă bucur să vorbesc cu tine.', ru: 'Простое полное приветствие' },
        { ro: 'Spune-mi, te rog, ce crezi despre...?', ru: 'Просьба высказать мнение' },
        { ro: 'După părerea mea, ... / Îți propun să...', ru: 'Мнение и простой совет' },
        { ro: 'Scuze, nu am înțeles. Poți să repeți, te rog?', ru: 'Просьба повторить' },
        { ro: 'Îți mulțumesc mult pentru sfat și ajutor!', ru: 'Благодарность в конце' },
      ],
      examples: [
        {
          goodAnswer:
            '— Bună ziua, doamnă bibliotecară! Vrem să vă cerem părerea despre o idee de la școală.\n— Bună ziua, dragi elevi! Vă ascult cu drag, despre ce este vorba?\n— Vrem să facem un concurs de eseuri cu tema «Cititul: nevoie sau plăcere». Ce credeți?\n— Sigur, este o idee foarte bună care îi ajută pe elevi să citească mai mult.\n— Ne dați câteva sfaturi despre reguli și premii?\n— Vă propun să invitați și colegii din alte clase și să faceți o masă cu cărți frumoase.\n— Vă mulțumim mult pentru aceste idei bune și pentru ajutor!\n— Cu drag! Vă aștept mâine la bibliotecă să pregătim totul.',
        },
      ],
    },
    advanced: {
      templates: [
        { ro: 'Bună ziua! Permiteți-mi să vă solicit câteva clipe pentru o inițiativă culturală.', ru: 'Вежливое вступление на «вы»' },
        { ro: 'Aș dori să vă solicit aprecierea avizată cu privire la...', ru: 'Академический запрос мнения (стр. 65)' },
        { ro: 'În viziunea mea argumentată, ... / V-aș recomanda să...', ru: 'Выражение позиции и совет' },
        { ro: 'Vă rog să mă scuzați, ați putea reformula acel detaliu?', ru: 'Тактичный переспрос (стр. 40)' },
        { ro: 'Vă exprim întreaga mea recunoștință pentru îndrumarea prețioasă!', ru: 'Возвышенная благодарность' },
      ],
    },
  },
};
