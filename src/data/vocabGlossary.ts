import type { GlossaryEntry, VocabLevel } from '../types/vocab';

/**
 * Словарь учебника «Limba și literatura română (alolingvi)», строго стр. 6–68.
 * tier:
 *  - 'literary': книжная/редкая лексика учебника (показываем подсказку на Простом и Среднем)
 *  - 'core': базовая школьная лексика B1 (показываем автоподсказку на Простом, на Среднем только по клику)
 */
export const TEXTBOOK_GLOSSARY: GlossaryEntry[] = [
  // === Стр. 6–13 (Введение, притча о карандаше, самопрезентация) ===
  { lemma: 'limbă', forms: ['limbă', 'limba', 'limbi', 'limbii'], ru: 'язык / речь', tier: 'core' },
  { lemma: 'grai', forms: ['grai', 'graiul', 'graiuri'], ru: 'говор / речь', tier: 'literary' },
  { lemma: 'neam', forms: ['neam', 'neamul', 'neamuri'], ru: 'народ / род', tier: 'literary' },
  { lemma: 'ființă', forms: ['ființă', 'ființa', 'ființe'], ru: 'существо / создание', tier: 'core' },
  { lemma: 'făptură', forms: ['făptură', 'făptura', 'făpturi'], ru: 'существо / создание', tier: 'literary' },
  { lemma: 'a ghida', forms: ['ghida', 'ghideze', 'ghidează'], ru: 'направлять', tier: 'core' },
  { lemma: 'a îndruma', forms: ['îndruma', 'îndrumă', 'îndrume'], ru: 'направлять / наставлять', tier: 'literary' },
  { lemma: 'celebru', forms: ['celebru', 'celebră', 'celebri', 'celebre'], ru: 'знаменитый', tier: 'core' },
  { lemma: 'renumit', forms: ['renumit', 'renumită', 'renumiți'], ru: 'знаменитый / прославленный', tier: 'literary' },
  { lemma: 'ulterior', forms: ['ulterior'], ru: 'позже / впоследствии', tier: 'literary' },
  { lemma: 'parabolă', forms: ['parabolă', 'parabola'], ru: 'притча', tier: 'literary' },
  { lemma: 'relevant', forms: ['relevant', 'relevantă', 'relevante', 'relevanți'], ru: 'значимый / веский', tier: 'literary' },
  { lemma: 'eroare', forms: ['eroare', 'eroarea', 'erori', 'erorile'], ru: 'ошибка', tier: 'core' },
  { lemma: 'desăvârșit', forms: ['desăvârșit', 'desăvârșită'], ru: 'совершенный', tier: 'literary' },
  { lemma: 'zvelt', forms: ['zvelt', 'zveltă', 'zvelți'], ru: 'стройный', tier: 'literary' },
  { lemma: 'copilării', forms: ['copilării'], ru: 'наивности / ребячество', tier: 'literary' },
  { lemma: 'pasiune', forms: ['pasiune', 'pasiunea', 'pasiuni', 'pasiunile'], ru: 'увлечение / страсть', tier: 'core' },
  { lemma: 'pasionat', forms: ['pasionat', 'pasionată', 'pasionați'], ru: 'увлечённый', tier: 'core' },

  // === Стр. 14–27 (Лучиан Блага: детство, молчание, врач, друзья) ===
  { lemma: 'absență', forms: ['absență', 'absența', 'absențe', 'absenței'], ru: 'отсутствие', tier: 'literary' },
  { lemma: 'muțenie', forms: ['muțenie', 'muțenia', 'muțenii', 'muțeniei'], ru: 'немота / молчание', tier: 'literary' },
  { lemma: 'echivoc', forms: ['echivoc'], ru: 'двусмысленность', tier: 'literary' },
  { lemma: 'îndemn', forms: ['îndemn', 'îndemnul', 'îndemnuri'], ru: 'побуждение / призыв', tier: 'literary' },
  { lemma: 'ispitit', forms: ['ispitit', 'ispitită'], ru: 'испытываемый / искушённый', tier: 'literary' },
  { lemma: 'fără scăderi', forms: ['scăderi'], ru: 'недостатки / изъяны', tier: 'literary' },
  { lemma: 'barem', forms: ['barem'], ru: 'хотя бы', tier: 'literary' },
  { lemma: 'măcar', forms: ['măcar'], ru: 'хотя бы', tier: 'core' },
  { lemma: 'temelie', forms: ['temelie', 'temelia'], ru: 'основа / фундамент', tier: 'literary' },
  { lemma: 'nădejde', forms: ['nădejde', 'nădejdea'], ru: 'надежда', tier: 'literary' },
  { lemma: 'dezlegare', forms: ['dezlegare', 'dezlegări', 'dezlegării'], ru: 'разгадка / разрешение', tier: 'literary' },
  { lemma: 'neliniște', forms: ['neliniște', 'neliniștea'], ru: 'беспокойство', tier: 'core' },
  { lemma: 'îngrijorare', forms: ['îngrijorare', 'îngrijorarea', 'îngrijorării'], ru: 'тревога / беспокойство', tier: 'core' },
  { lemma: 'îngrijorat', forms: ['îngrijorat', 'îngrijorată', 'îngrijorați'], ru: 'обеспокоенный', tier: 'core' },
  { lemma: 'creștet', forms: ['creștet', 'creștetul'], ru: 'макушка / голова', tier: 'literary' },
  { lemma: 'a pipăi', forms: ['pipăi', 'pipăit'], ru: 'ощупать', tier: 'literary' },
  { lemma: 'a cerceta', forms: ['cerceta', 'cercetat'], ru: 'осмотреть / исследовать', tier: 'literary' },
  { lemma: 'întreg', forms: ['întreg', 'întreagă', 'întregi'], ru: 'полноценный / целый', tier: 'core' },
  { lemma: 'liniștitor', forms: ['liniștitor', 'liniștitoare'], ru: 'успокаивающий', tier: 'core' },
  { lemma: 'cu binișorul', forms: ['binișorul'], ru: 'лаской / по-хорошему', tier: 'literary' },
  { lemma: 'a ademeni', forms: ['ademeni', 'ademenească'], ru: 'привлечь / заманить', tier: 'literary' },
  { lemma: 'rușinat', forms: ['rușinat', 'rușinată'], ru: 'смущённый / застенчивый', tier: 'core' },
  { lemma: 'sfios', forms: ['sfios', 'sfioasă', 'sfioși'], ru: 'робкий / застенчивый', tier: 'literary' },
  { lemma: 'rostire', forms: ['rostire', 'rostirea', 'rostiri'], ru: 'произношение', tier: 'literary' },
  { lemma: 'a rosti', forms: ['rosti', 'rostit', 'rostește', 'rosteam'], ru: 'произнести', tier: 'literary' },
  { lemma: 'trunchiere', forms: ['trunchiere', 'trunchieri', 'trunchierile'], ru: 'сокращение слова', tier: 'literary' },
  { lemma: 'stâlcire', forms: ['stâlcire', 'stâlciri', 'stâlcirile'], ru: 'искажение слов', tier: 'literary' },
  { lemma: 'teribil', forms: ['teribil', 'teribila', 'teribilă'], ru: 'ужасный / сложный', tier: 'core' },
  { lemma: 'buclucaș', forms: ['buclucaș', 'buclucașa', 'buclucașă'], ru: 'каверзный / проблемный', tier: 'literary' },
  { lemma: 'vrednic', forms: ['vrednic', 'vrednică', 'vrednici'], ru: 'достойный', tier: 'literary' },
  { lemma: 'primejdie', forms: ['primejdie', 'primejdii', 'primejdiile'], ru: 'опасность', tier: 'literary' },
  { lemma: 'surâs', forms: ['surâs', 'surâsul'], ru: 'улыбка', tier: 'literary' },
  { lemma: 'totdeauna', forms: ['totdeauna', 'întotdeauna'], ru: 'всегда', tier: 'core' },
  { lemma: 'limpede', forms: ['limpede', 'limpezi'], ru: 'ясный / чистый', tier: 'core' },
  { lemma: 'vioi', forms: ['vioi', 'vioaie'], ru: 'живой / бойкий', tier: 'literary' },
  { lemma: 'suferință', forms: ['suferință', 'suferinței', 'suferințe'], ru: 'страдание / боль', tier: 'core' },
  { lemma: 'dezamăgit', forms: ['dezamăgit', 'dezamăgită'], ru: 'разочарованный', tier: 'core' },
  { lemma: 'fabulos', forms: ['fabulos', 'fabuloasă', 'fabuloase'], ru: 'невероятный / сказочный', tier: 'literary' },
  { lemma: 'înțelept', forms: ['înțelept', 'înțeleaptă', 'înțelepți'], ru: 'мудрый', tier: 'core' },
  { lemma: 'înțelepciune', forms: ['înțelepciune', 'înțelepciunea'], ru: 'мудрость', tier: 'core' },
  { lemma: 'a clădi', forms: ['clădi', 'clădeam', 'clădeau'], ru: 'строить / возводить', tier: 'literary' },
  { lemma: 'bolți', forms: ['bolți'], ru: 'своды / арки', tier: 'literary' },
  { lemma: 'zvon', forms: ['zvon', 'zvonul', 'zvonuri'], ru: 'слух / молва', tier: 'literary' },
  { lemma: 'farsă', forms: ['farsă', 'farsa'], ru: 'розыгрыш / шутка', tier: 'core' },
  { lemma: 'deprinderi', forms: ['deprinderi', 'deprinderile'], ru: 'навыки / привычки', tier: 'literary' },
  { lemma: 'mecanic', forms: ['mecanic', 'mecanică'], ru: 'механический (зубрёжка)', tier: 'core' },

  // === Стр. 30–38 (Ланкрэм, семья Благи, отец, мать, дед) ===
  { lemma: 'îndemânatic', forms: ['îndemânatic', 'îndemânatică', 'îndemânatici'], ru: 'умелый / ловкий', tier: 'literary' },
  { lemma: 'a cruța', forms: ['cruța', 'cruțe'], ru: 'беречь / щадить', tier: 'literary' },
  { lemma: 'gospodar', forms: ['gospodar', 'gospodară'], ru: 'хороший хозяин', tier: 'core' },
  { lemma: 'harnic', forms: ['harnic', 'harnică', 'harnici'], ru: 'трудолюбивый', tier: 'core' },
  { lemma: 'exigent', forms: ['exigent', 'exigentă'], ru: 'требовательный', tier: 'core' },
  { lemma: 'solemn', forms: ['solemn', 'solemnă'], ru: 'торжественный / сдержанный', tier: 'literary' },
  { lemma: 'rânduieli', forms: ['rânduieli', 'rânduielile'], ru: 'порядки / уклад', tier: 'literary' },
  { lemma: 'sevă', forms: ['sevă'], ru: 'живая мудрость / сок', tier: 'literary' },
  { lemma: 'împrejurări', forms: ['împrejurări', 'împrejurările'], ru: 'обстоятельства', tier: 'literary' },
  { lemma: 'a se furișa', forms: ['furișa', 'furișat', 'furișez'], ru: 'прокрасться', tier: 'literary' },
  { lemma: 'a bănui', forms: ['bănui', 'bănuia', 'bănuiesc'], ru: 'подозревать / полагать', tier: 'literary' },
  { lemma: 'gâlceavă', forms: ['gâlceavă', 'gâlceava'], ru: 'ссора', tier: 'literary' },
  { lemma: 'a se isca', forms: ['isca', 'iscat', 'iscă'], ru: 'возникнуть / вспыхнуть', tier: 'literary' },
  { lemma: 'musafir', forms: ['musafir', 'musafiri', 'musafirul'], ru: 'гость', tier: 'core' },
  { lemma: 'oaspete', forms: ['oaspete', 'oaspeți'], ru: 'гость', tier: 'core' },
  { lemma: 'negură', forms: ['negură', 'negura'], ru: 'мгла / туман', tier: 'literary' },
  { lemma: 'rost', forms: ['rost', 'rostul'], ru: 'смысл / порядок', tier: 'literary' },
  { lemma: 'miazănoapte', forms: ['miazănoapte'], ru: 'север', tier: 'literary' },
  { lemma: 'devotament', forms: ['devotament', 'devotamentul'], ru: 'преданность', tier: 'core' },
  { lemma: 'devotat', forms: ['devotat', 'devotată', 'devotați'], ru: 'преданный', tier: 'core' },
  { lemma: 'grijuliu', forms: ['grijuliu', 'grijulie', 'grijulii'], ru: 'заботливый', tier: 'core' },
  { lemma: 'blândețe', forms: ['blândețe', 'blândețea'], ru: 'мягкость / нежность', tier: 'core' },
  { lemma: 'blând', forms: ['blând', 'blândă'], ru: 'ласковый / мягкий', tier: 'core' },
  { lemma: 'răbdare', forms: ['răbdare', 'răbdarea'], ru: 'терпение', tier: 'core' },
  { lemma: 'răbdător', forms: ['răbdător', 'răbdătoare'], ru: 'терпеливый', tier: 'core' },
  { lemma: 'sprijin', forms: ['sprijin', 'sprijinul'], ru: 'поддержка / опора', tier: 'core' },
  { lemma: 'a sprijini', forms: ['sprijini', 'sprijină', 'sprijinit'], ru: 'поддерживать', tier: 'core' },
  { lemma: 'susținere', forms: ['susținere', 'susținerea'], ru: 'поддержка', tier: 'core' },

  // === Стр. 40–60 (Романчук, Эминеску, Вероника Микле, Лия, Лиичану) ===
  { lemma: 'poruncă', forms: ['poruncă', 'porunci', 'porunca'], ru: 'приказ / повеление', tier: 'literary' },
  { lemma: 'oaste', forms: ['oaste', 'oastea'], ru: 'войско', tier: 'literary' },
  { lemma: 'omenie', forms: ['omenie', 'omenia'], ru: 'человечность', tier: 'literary' },
  { lemma: 'brumă', forms: ['brumă', 'bruma'], ru: 'иней', tier: 'literary' },
  { lemma: 'chiciură', forms: ['chiciură', 'chiciura'], ru: 'иней / изморозь', tier: 'literary' },
  { lemma: 'a rezema', forms: ['rezema', 'reazemă', 'rezemat'], ru: 'опереться', tier: 'literary' },
  { lemma: 'a însenina', forms: ['însenina', 'înseninează'], ru: 'прояснить / обрадовать', tier: 'literary' },
  { lemma: 'ipocrit', forms: ['ipocrit', 'ipocrită', 'ipocriți'], ru: 'лицемерный', tier: 'core' },
  { lemma: 'fățarnic', forms: ['fățarnic', 'fățarnică'], ru: 'лицемерный / неискренний', tier: 'literary' },
  { lemma: 'epistolă', forms: ['epistolă', 'epistola', 'epistole', 'epistolele'], ru: 'письмо / послание', tier: 'literary' },
  { lemma: 'tainic', forms: ['tainic', 'tainică', 'tainici'], ru: 'тайный / сокровенный', tier: 'literary' },
  { lemma: 'soartă', forms: ['soartă', 'soarta'], ru: 'судьба', tier: 'core' },
  { lemma: 'destin', forms: ['destin', 'destinul'], ru: 'судьба', tier: 'core' },
  { lemma: 'plăpând', forms: ['plăpând', 'plăpândă'], ru: 'хрупкий / нежный', tier: 'literary' },
  { lemma: 'tulburător', forms: ['tulburător', 'tulburătoare'], ru: 'волнующий / трогательный', tier: 'literary' },
  { lemma: 'a conteni', forms: ['conteni', 'contenește', 'contenit'], ru: 'перестать / утихнуть', tier: 'literary' },
  { lemma: 'a destăinui', forms: ['destăinui', 'destăinuie', 'destăinuit'], ru: 'признаться / поведать тайну', tier: 'literary' },
  { lemma: 'a mărturisi', forms: ['mărturisi', 'mărturisește', 'mărturisit'], ru: 'признаться', tier: 'core' },
  { lemma: 'a se înspăimânta', forms: ['înspăimânta', 'înspăimântat', 'înspăimântă'], ru: 'испугаться', tier: 'literary' },
  { lemma: 'duioșie', forms: ['duioșie'], ru: 'нежность', tier: 'literary' },
  { lemma: 'logodnică', forms: ['logodnică', 'logodnica'], ru: 'невеста / обручённая', tier: 'core' },
  { lemma: 'nehotărât', forms: ['nehotărât', 'nehotărâtă'], ru: 'нерешительный', tier: 'core' },
  { lemma: 'mândru', forms: ['mândru', 'mândră', 'mândri'], ru: 'гордый', tier: 'core' },
  { lemma: 'mândrie', forms: ['mândrie', 'mândria'], ru: 'гордость', tier: 'core' },
  { lemma: 'a ironiza', forms: ['ironiza', 'ironizează'], ru: 'иронизировать / подшучивать', tier: 'core' },
  { lemma: 'nevinovat', forms: ['nevinovat', 'nevinovată'], ru: 'невиновный', tier: 'core' },
  { lemma: 'asumare', forms: ['asumare', 'asumarea'], ru: 'ответственность за выбор', tier: 'literary' },
  { lemma: 'dezamăgire', forms: ['dezamăgire', 'dezamăgirea'], ru: 'разочарование', tier: 'core' },
  { lemma: 'autentic', forms: ['autentic', 'autentică', 'autentice'], ru: 'подлинный / искренний', tier: 'core' },
  { lemma: 'sufletesc', forms: ['sufletesc', 'sufletească'], ru: 'душевный / внутренний', tier: 'core' },

  // === Стр. 62–68 (Дабижа, Кэлинеску «Tot mai înveți, maică?», речевые акты) ===
  { lemma: 'deslușit', forms: ['deslușit', 'deslușită'], ru: 'ясный / отчётливый', tier: 'literary' },
  { lemma: 'doldora', forms: ['doldora'], ru: 'битком набитый', tier: 'literary' },
  { lemma: 'ticsit', forms: ['ticsit', 'ticsită'], ru: 'переполненный', tier: 'literary' },
  { lemma: 'licăr', forms: ['licăr', 'licărul'], ru: 'мерцание / проблеск', tier: 'literary' },
  { lemma: 'spălăcit', forms: ['spălăcit', 'spălăcită'], ru: 'блеклый / выцветший', tier: 'literary' },
  { lemma: 'a se preschimba', forms: ['preschimba', 'preschimbă', 'preschimbat'], ru: 'превращаться', tier: 'literary' },
  { lemma: 'arșiță', forms: ['arșiță', 'arșița'], ru: 'зной / жара', tier: 'literary' },
  { lemma: 'a cutreiera', forms: ['cutreiera', 'cutreierat'], ru: 'исходить / объездить', tier: 'literary' },
  { lemma: 'a străbate', forms: ['străbate', 'străbătut'], ru: 'пройти / преодолеть', tier: 'literary' },
  { lemma: 'intrigat', forms: ['intrigat', 'intrigată'], ru: 'озадаченный / заинтригованный', tier: 'literary' },
  { lemma: 'contrariat', forms: ['contrariat', 'contrariată'], ru: 'озадаченный / сбитый с толку', tier: 'literary' },
  { lemma: 'mirare', forms: ['mirare', 'mirarea'], ru: 'удивление', tier: 'core' },
  { lemma: 'uimire', forms: ['uimire', 'uimirea'], ru: 'изумление', tier: 'core' },
  { lemma: 'cusur', forms: ['cusur', 'cusururi'], ru: 'изъян / недостаток', tier: 'literary' },
  { lemma: 'a rectifica', forms: ['rectifica', 'rectifică'], ru: 'исправить / поправить', tier: 'literary' },
  { lemma: 'a sâcâi', forms: ['sâcâi', 'sâcâie', 'sâcâit'], ru: 'докучать / досаждать', tier: 'literary' },
  { lemma: 'a descoase', forms: ['descoase', 'descusut'], ru: 'выпытывать / расспрашивать', tier: 'literary' },
  { lemma: 'a iscodi', forms: ['iscodi', 'iscodit'], ru: 'выведывать / любопытствовать', tier: 'literary' },
  { lemma: 'clișeu', forms: ['clișeu', 'clișee'], ru: 'шаблон / клише', tier: 'core' },
  { lemma: 'corvoadă', forms: ['corvoadă', 'corvoada'], ru: 'тяжёлая повинность / обуза', tier: 'literary' },
  { lemma: 'stagnare', forms: ['stagnare', 'stagnării'], ru: 'застой', tier: 'literary' },
  { lemma: 'cumsecade', forms: ['cumsecade'], ru: 'порядочный / добрый', tier: 'core' },
  { lemma: 'gazdă', forms: ['gazdă', 'gazda', 'gazdei'], ru: 'хозяйка / хозяин', tier: 'core' },
  { lemma: 'modestie', forms: ['modestie'], ru: 'скромность', tier: 'core' },
  { lemma: 'lectură', forms: ['lectură', 'lectura', 'lecturii'], ru: 'чтение', tier: 'core' },

  // === Важнейшие связки и академическая лексика для заданий № 3, 4, 5, 7, 8 ===
  { lemma: 'în primul rând', forms: ['primul'], ru: 'во-первых (în primul rând)', tier: 'core' },
  { lemma: 'în al doilea rând', forms: ['doilea'], ru: 'во-вторых (în al doilea rând)', tier: 'core' },
  { lemma: 'în al treilea rând', forms: ['treilea'], ru: 'в-третьих (în al treilea rând)', tier: 'core' },
  { lemma: 'prin urmare', forms: ['urmare'], ru: 'следовательно (prin urmare)', tier: 'core' },
  { lemma: 'așadar', forms: ['așadar'], ru: 'итак', tier: 'core' },
  { lemma: 'în concluzie', forms: ['concluzie'], ru: 'в заключение', tier: 'core' },
  { lemma: 'deoarece', forms: ['deoarece'], ru: 'потому что / так как', tier: 'core' },
  { lemma: 'deși', forms: ['deși'], ru: 'хотя', tier: 'core' },
  { lemma: 'totuși', forms: ['totuși'], ru: 'всё-таки / тем не менее', tier: 'core' },
  { lemma: 'însă', forms: ['însă'], ru: 'однако', tier: 'core' },
  { lemma: 'totodată', forms: ['totodată'], ru: 'в то же время', tier: 'literary' },
  { lemma: 'împărtășesc', forms: ['împărtășesc', 'împărtășește', 'împărtășeau'], ru: 'разделяю (мнение)', tier: 'core' },
  { lemma: 'fără îndoială', forms: ['îndoială'], ru: 'без сомнения', tier: 'core' },
  { lemma: 'apreciez', forms: ['apreciez', 'apreciază', 'aprecia'], ru: 'ценю / одобряю', tier: 'core' },
  { lemma: 'sugerez', forms: ['sugerez', 'sugerează'], ru: 'предлагаю / советую', tier: 'core' },
  { lemma: 'solicit', forms: ['solicit', 'solicitați'], ru: 'запрашиваю / прошу', tier: 'literary' },
  { lemma: 'evidențiază', forms: ['evidențiază', 'evidențiați'], ru: 'подчёркивает', tier: 'literary' },
  { lemma: 'sugerează', forms: ['sugerează'], ru: 'подразумевает / намекает', tier: 'core' },
  { lemma: 'subliniază', forms: ['subliniază'], ru: 'подчёркивает', tier: 'core' },
  { lemma: 'oglindește', forms: ['oglindesc', 'oglindește'], ru: 'отражает', tier: 'literary' },
  { lemma: 'dovedește', forms: ['dovedește', 'dovedesc'], ru: 'доказывает / проявляет', tier: 'core' },
  { lemma: 'valorificat', forms: ['valorifica', 'valorificați', 'valorifică'], ru: 'использованы с пользой', tier: 'literary' },
  { lemma: 'responsabil', forms: ['responsabil', 'responsabilă', 'responsabilitate', 'responsabilitatea'], ru: 'ответственный / ответственность', tier: 'core' },
  { lemma: 'solidaritate', forms: ['solidaritate'], ru: 'взаимовыручка / солидарность', tier: 'core' },
  { lemma: 'reciproc', forms: ['reciproc', 'reciprocă'], ru: 'взаимный', tier: 'core' },
  { lemma: 'consecință', forms: ['consecință', 'consecințele'], ru: 'последствие', tier: 'core' },
  { lemma: 'atitudine', forms: ['atitudine', 'atitudinea'], ru: 'отношение / позиция', tier: 'core' },
  { lemma: 'sinceritate', forms: ['sinceritate', 'sinceritatea'], ru: 'искренность', tier: 'core' },
  { lemma: 'onestitate', forms: ['onestitate'], ru: 'честность', tier: 'core' },
  { lemma: 'prețios', forms: ['prețios', 'prețioasă'], ru: 'ценный', tier: 'core' },
  { lemma: 'prețuiește', forms: ['prețuiesc', 'prețuiește', 'prețui'], ru: 'ценит', tier: 'core' },
  { lemma: 'entuziasm', forms: ['entuziasm'], ru: 'воодушевление', tier: 'core' },
  { lemma: 'încântat', forms: ['încântat', 'încântată'], ru: 'в восторге / рад', tier: 'core' },
  { lemma: 'regret', forms: ['regret', 'regretă'], ru: 'сожалею', tier: 'core' },
  { lemma: 'amabilitate', forms: ['amabilitate', 'amabil'], ru: 'любезность / любезный', tier: 'core' },
  { lemma: 'recunoscător', forms: ['recunoscător', 'recunoscătoare'], ru: 'благодарный', tier: 'core' },
  { lemma: 'recunoștință', forms: ['recunoștință', 'recunoștința'], ru: 'благодарность', tier: 'core' },
  { lemma: 'incomplet', forms: ['incomplet', 'incompletă'], ru: 'неполный', tier: 'core' },
  { lemma: 'sintetizat', forms: ['sintetizat'], ru: 'обобщил', tier: 'literary' },
  { lemma: 'obligatoriu', forms: ['obligatoriu', 'obligatorie', 'obligațiile'], ru: 'обязательный / обязанности', tier: 'core' },
  { lemma: 'însemnare', forms: ['însemnare', 'însemnat'], ru: 'пометка / значимый', tier: 'core' },
  { lemma: 'însușiri', forms: ['însușiri', 'însușirile', 'trăsătură', 'trăsături', 'trăsăturile'], ru: 'качества / черты характера', tier: 'core' },
];

export interface MatchedGlossaryHint {
  wordInText: string;
  entry: GlossaryEntry;
}

const FORM_INDEX = new Map<string, GlossaryEntry>();
for (const entry of TEXTBOOK_GLOSSARY) {
  for (const form of entry.forms) {
    FORM_INDEX.set(form.toLowerCase(), entry);
  }
}

export function lookupGlossaryWord(word: string): GlossaryEntry | undefined {
  const clean = word
    .toLowerCase()
    .replace(/ş/g, 'ș')
    .replace(/ţ/g, 'ț')
    .replace(/^[«„"'(]+|[»”"')..,!?:;]+$/g, '');
  if (!clean) return undefined;
  return FORM_INDEX.get(clean);
}

/**
 * Извлекает уникальные подсказки слов из текста под текущий уровень словаря.
 * На уровне 'advanced' возвращает пустой массив по умолчанию (только по явному запросу).
 */
export function extractGlossaryHints(
  text: string,
  level: VocabLevel,
  options?: { excludeWords?: string[]; includeAllForPeek?: boolean; limit?: number }
): MatchedGlossaryHint[] {
  const showAll = options?.includeAllForPeek ?? false;
  if (level === 'advanced' && !showAll) return [];

  const excludeSet = new Set(
    (options?.excludeWords ?? [])
      .map((w) => w.toLowerCase().replace(/[\[\]]/g, '').trim())
      .filter(Boolean)
  );

  // Также исключим любые слова внутри [bracket] чтобы не спойлерить тест № 1
  const bracketMatches = [...text.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].toLowerCase().trim());
  for (const bw of bracketMatches) excludeSet.add(bw);

  const tokens = text.split(/[^A-Za-zăâîșțĂÂÎȘȚşţŞŢ-]+/).filter(Boolean);
  const seenLemmas = new Set<string>();
  const hints: MatchedGlossaryHint[] = [];
  const limit = options?.limit ?? (level === 'basic' ? 8 : 5);

  for (const token of tokens) {
    const low = token.toLowerCase().replace(/ş/g, 'ș').replace(/ţ/g, 'ț');
    if (excludeSet.has(low)) continue;
    const entry = FORM_INDEX.get(low);
    if (!entry) continue;
    if (seenLemmas.has(entry.lemma)) continue;

    // На medium показываем только literary (сложные/книжные слова)
    if (level === 'medium' && !showAll && entry.tier !== 'literary') continue;

    seenLemmas.add(entry.lemma);
    hints.push({ wordInText: token, entry });
    if (hints.length >= limit) break;
  }

  return hints;
}
