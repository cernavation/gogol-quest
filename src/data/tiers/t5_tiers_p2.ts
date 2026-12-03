import type { VocabLevel } from '../../types/vocab';
import type { ReactionTierOverride } from './t5_tiers_p1';

export const REACTION_TIERS_P2: Record<string, Partial<Record<VocabLevel, ReactionTierOverride>>> = {
  'rx-upg-01': {
    basic: {
      options: [
        'Apreciez faptul că Mama merge cu Lucian la doctor, deoarece grija părinților este foarte bună pentru copil.',
        'Apreciez pe mama că îl iubește mult pe Lucian, deci toate mamele din sat fac mereu lucruri bune acasă.',
        'Apreciez faptul că Mama merge cu Lucian la doctor pentru o operație sub limbă cerută de medicul din oraș.',
      ],
      correctAnswer: 'Apreciez faptul că Mama merge cu Lucian la doctor, deoarece grija părinților este foarte bună pentru copil.',
    },
    advanced: {
      options: [
        'Apreciez faptul că Mama consultă prompt medicul, deoarece acest demers atestă grijă maternă și responsabilitate exemplară.',
        'Apreciez pe mama pentru devotamentul față de fiul ei, întrucât toate mamele din comunitate acționează la fel.',
        'Apreciez faptul că Mama a solicitat medicului o intervenție chirurgicală imediată, deoarece diagnosticul impunea urgență.',
      ],
      correctAnswer: 'Apreciez faptul că Mama consultă prompt medicul, deoarece acest demers atestă grijă maternă și responsabilitate exemplară.',
    },
  },
  'rx-upg-02': {
    basic: {
      options: [
        'Nu accept pe Lionel că a spus o minciună rea, dar copiii nu trebuie niciodată să facă glume urâte acasă.',
        'Critic faptul că Lionel nu i-a spus lui Lucian că Rafira pleacă, deoarece ea voia să-și ia rămas-bun.',
        'Nu accept faptul că Lionel spune o veste falsă despre Rafira, deoarece gluma urâtă îi aduce fratelui frică.',
      ],
      correctAnswer: 'Nu accept faptul că Lionel spune o veste falsă despre Rafira, deoarece gluma urâtă îi aduce fratelui frică.',
    },
    advanced: {
      options: [
        'Nu accept pe Lionel pentru gluma lui necugetată, deși între frați asemenea fapte se petrec uneori fără intenție rea.',
        'Critic faptul că Lionel i-a tăinuit lui Lucian plecarea Rafirei la oraș, împiedicând o despărțire firească.',
        'Nu accept faptul că Lionel a fabricat vestea falsă despre moartea Rafirei, deoarece farsa îi provoacă copilului spaimă profundă.',
      ],
      correctAnswer: 'Nu accept faptul că Lionel a fabricat vestea falsă despre moartea Rafirei, deoarece farsa îi provoacă copilului spaimă profundă.',
    },
  },
  'rx-upg-03': {
    basic: {
      options: [
        'Îmi place faptul că profesorul are multe cărți acasă, iar el citește mereu câte ceva seară de seară.',
        'Apreciez faptul că profesorul citește cu plăcere și după facultate, deoarece cărțile ne fac mai deștepți.',
        'Apreciez faptul că tânărul învață din greu vara pentru examene, deoarece fără note nu primește deloc diploma.',
      ],
      correctAnswer: 'Apreciez faptul că profesorul citește cu plăcere și după facultate, deoarece cărțile ne fac mai deștepți.',
    },
    advanced: {
      options: [
        'Îmi place faptul că tânărul intelectual deține o bibliotecă vastă, parcurgând zilnic lecturi relaxante în cameră.',
        'Apreciez faptul că profesorul cultivă lectura din pasiune autentică după absolvire, deoarece studiul perpetuu elevază gândirea critică.',
        'Apreciez faptul că tânărul pregătește riguros restanțele estivale, întrucât diploma universitară pretinde examene promovate.',
      ],
      correctAnswer: 'Apreciez faptul că profesorul cultivă lectura din pasiune autentică după absolvire, deoarece studiul perpetuu elevază gândirea critică.',
    },
  },
  'rx-upg-04': {
    basic: {
      options: [
        'Critic faptul că doctorul citește doar cărți vechi de povești, deoarece la spital trebuie să vorbească de vreme.',
        'Critic pe doctor pentru că este cam leneș la spital, așa încât niciun pacient nu mai cere sfatul lui.',
        'Critic faptul că doctorul nu mai citește deloc după școală, deoarece medicina are nevoie de învățare mereu.',
      ],
      correctAnswer: 'Critic faptul că doctorul nu mai citește deloc după școală, deoarece medicina are nevoie de învățare mereu.',
    },
    advanced: {
      options: [
        'Critic faptul că medicul citește exclusiv beletristică în spital, deoarece consultațiile reclamă conversații despre vreme.',
        'Critic pe doctor pentru lipsa de energie profesională, astfel încât pacienții își pierd treptat încrederea în el.',
        'Critic faptul că medicul ignoră literatura de specialitate după diplomă, deoarece știința medicală reclamă actualizare permanentă.',
      ],
      correctAnswer: 'Critic faptul că medicul ignoră literatura de specialitate după diplomă, deoarece știința medicală reclamă actualizare permanentă.',
    },
  },
  'rx-upg-05': {
    basic: {
      options: [
        'Nu accept faptul că Cristian o alungă tare pe Lia din parc, deoarece Nina îi spusese să o cheme la nuntă.',
        'Nu accept purtarea lui Cristian lângă logodnică pe bancă, fiindcă băieții nu trebuie să tacă când fetele se ceartă.',
        'Nu accept faptul că Cristian nu spune adevărul între Lia și Nina, deoarece lipsa de curaj le face rău fetelor.',
      ],
      correctAnswer: 'Nu accept faptul că Cristian nu spune adevărul între Lia și Nina, deoarece lipsa de curaj le face rău fetelor.',
    },
    advanced: {
      options: [
        'Nu accept faptul că Cristian o îndepărtează brutal pe Lia în parc, deși logodnica îi solicitase prezența ei la ceremonie.',
        'Nu accept atitudinea pasivă a lui Cristian lângă logodnică, întrucât un bărbat nu trebuie să tacă în conflicte.',
        'Nu accept faptul că Cristian șovăie între Lia și Nina, deoarece lipsa de fermitate și onestitate rănește demnitatea amândurora.',
      ],
      correctAnswer: 'Nu accept faptul că Cristian șovăie între Lia și Nina, deoarece lipsa de fermitate și onestitate rănește demnitatea amândurora.',
    },
  },
  'rx-upg-06': {
    basic: {
      options: [
        'Critic faptul că sătenii au inventat o minciună rea despre moșul Simion, deoarece bârfa strică numele omului bun.',
        'Critic sătenii din sat pentru vorbele lor urâte spuse despre bătrân, fiindcă nu e frumos să vorbești de vecini.',
        'Nu accept faptul că moșul Simion a vândut dealul la oraș, deoarece pământul satului era pentru toată lumea.',
      ],
      correctAnswer: 'Critic faptul că sătenii au inventat o minciună rea despre moșul Simion, deoarece bârfa strică numele omului bun.',
    },
    advanced: {
      options: [
        'Critic faptul că sătenii au născocit o legendă defăimătoare despre moșul Simion, deoarece calomnia întinează reputația omului cinstit.',
        'Critic sătenii din Lancrăm pentru remarcile lipsite de tact față de un bătrân, deoarece bârfa dăunează comunității.',
        'Nu accept faptul că moșul Simion a înstrăinat Coasta satului la Viena, întrucât terenul aparținea obștii.',
      ],
      correctAnswer: 'Critic faptul că sătenii au născocit o legendă defăimătoare despre moșul Simion, deoarece calomnia întinează reputația omului cinstit.',
    },
  },
  'rx-upg-07': {
    basic: {
      options: [
        'Nu accept greșeala servitorului în casă, fiindcă nimeni din curte nu trebuie să lase vase pe unde fug copiii.',
        'Nu accept faptul că Lelia a răsturnat singură oala cu apă caldă, deoarece copiii mici trebuie să asculte bine.',
        'Nu accept faptul că servitorul a lăsat apă fierbinte lângă copil, deoarece neatenția mare pune viața în pericol.',
      ],
      correctAnswer: 'Nu accept faptul că servitorul a lăsat apă fierbinte lângă copil, deoarece neatenția mare pune viața în pericol.',
    },
    advanced: {
      options: [
        'Nu accept eroarea servitorului în bucătăria casei, întrucât niciun adult nu trebuie să lase obiecte prin curte.',
        'Nu accept faptul că Lelia a vărsat intenționat vasul clocotit, deoarece copiii de doi ani trebuie să urmeze sfaturile.',
        'Nu accept faptul că servitorul a abandonat nesupravegheat vasul clocotit lângă copil, deoarece neglijența adulților periclitează viețile vulnerabile.',
      ],
      correctAnswer: 'Nu accept faptul că servitorul a abandonat nesupravegheat vasul clocotit lângă copil, deoarece neglijența adulților periclitează viețile vulnerabile.',
    },
  },
  'rx-upg-08': {
    basic: {
      options: [
        'Apreciez faptul că Tata i-a promis o călătorie la oraș pentru litera «r», deoarece premiile fac copiii harnici.',
        'Apreciez pe tata pentru zâmbetul lui bun de la masă, fiindcă părinții buni spun vorbe frumoase copiilor acasă.',
        'Apreciez faptul că Tata s-a bucurat și l-a lăudat pe Lucian la masă, deoarece lauda familiei dă copilului curaj.',
      ],
      correctAnswer: 'Apreciez faptul că Tata s-a bucurat și l-a lăudat pe Lucian la masă, deoarece lauda familiei dă copilului curaj.',
    },
    advanced: {
      options: [
        'Apreciez faptul că Tata i-a promis lui Lucian o călătorie vieneză la pronunția lui «r», deoarece stimulentele materiale motivează.',
        'Apreciez pe tata pentru bucuria senină exprimată la masă, întrucât părinții responsabili adresează mereu cuvinte calde copiilor.',
        'Apreciez faptul că Tata a reacționat cu entuziasm și l-a felicitat pe Lucian, deoarece recunoașterea familială fortifică încrederea în sine.',
      ],
      correctAnswer: 'Apreciez faptul că Tata a reacționat cu entuziasm și l-a felicitat pe Lucian, deoarece recunoașterea familială fortifică încrederea în sine.',
    },
  },
  'rx-upg-09': {
    basic: {
      options: [
        'Apreciez faptul că Veronica a cerut dur să nu se mai vadă deloc, deoarece supărarea i-a oprit prietenia.',
        'Apreciez faptul că Veronica Micle cere sinceritate și o prietenie curată, deoarece sufletul bun este peste orgoliu.',
        'Apreciez scrisoarea lungă trimisă de Veronica în acea seară, fiindcă oamenii scriu mesaje politicoase prietenilor.',
      ],
      correctAnswer: 'Apreciez faptul că Veronica Micle cere sinceritate și o prietenie curată, deoarece sufletul bun este peste orgoliu.',
    },
    advanced: {
      options: [
        'Apreciez faptul că Veronica i-a impus categoric poetului întreruperea relației, deoarece suferința excludea orice dialog amical.',
        'Apreciez faptul că Veronica Micle reclamă onestitate și propune o prietenie senină, deoarece generozitatea sufletească transcende orgoliul.',
        'Apreciez epistola amplă redactată de Veronica în acea noapte, întrucât persoanele sensibile compun mesaje politicoase.',
      ],
      correctAnswer: 'Apreciez faptul că Veronica Micle reclamă onestitate și propune o prietenie senină, deoarece generozitatea sufletească transcende orgoliul.',
    },
  },
  'rx-upg-10': {
    basic: {
      options: [
        'Nu sunt de acord cu părerea babei despre oamenii tineri, deoarece fiecare om trăiește cum vrea în casa lui.',
        'Nu accept faptul că gazda îi interzice tânărului să citească după nuntă, deoarece legea cere ca profesorii să citească.',
        'Nu accept faptul că gazda crede că doar copiii trebuie să citească, deoarece cărțile ne ajută mintea toată viața.',
      ],
      correctAnswer: 'Nu accept faptul că gazda crede că doar copiii trebuie să citească, deoarece cărțile ne ajută mintea toată viața.',
    },
    advanced: {
      options: [
        'Nu împărtășesc opinia bătrânei privind modul de viață al tinerilor, deoarece fiecare chiriaș are dreptul la intimitate.',
        'Nu accept faptul că gazda îi interzice profesorului lectura ulterior căsătoriei, întrucât statutul didactic impune publicarea continuă.',
        'Nu accept faptul că gazda reduce lectura la o obligație exclusiv școlară, deoarece cultura autentică ne îmbogățește întreaga existență.',
      ],
      correctAnswer: 'Nu accept faptul că gazda reduce lectura la o obligație exclusiv școlară, deoarece cultura autentică ne îmbogățește întreaga existență.',
    },
  },
  'rx-upg-11': {
    basic: {
      options: [
        'Critic faptul că Lia i-a spus Ninei adevărul rece în fața tuturor, deoarece gestul arată lipsă de grijă pentru fată.',
        'Critic pe Lia că s-a purtat cam rece pe bancă în parc, deoarece fetele educate sunt mereu drăguțe cu toată lumea.',
        'Critic faptul că Lia nu a vorbit cu Nina în parc și a fugit repede, deoarece prietenia lor cerea o discuție calmă.',
      ],
      correctAnswer: 'Critic faptul că Lia i-a spus Ninei adevărul rece în fața tuturor, deoarece gestul arată lipsă de grijă pentru fată.',
    },
    advanced: {
      options: [
        'Critic faptul că Lia a ales să-i dezvăluie Ninei adevărul într-o manieră sarcastică, deoarece gestul denotă cruzime și lipsă de empatie.',
        'Critic pe Lia pentru atitudinea distantă manifestată în parc, întrucât educația impune întotdeauna amabilitate față de semeni.',
        'Critic faptul că Lia a evitat orice explicație în parc și a plecat precipitat, deoarece prietenia lor cerea lămurire.',
      ],
      correctAnswer: 'Critic faptul că Lia a ales să-i dezvăluie Ninei adevărul într-o manieră sarcastică, deoarece gestul denotă cruzime și lipsă de empatie.',
    },
  },
  'rx-upg-12': {
    basic: {
      options: [
        'Apreciez faptul că prietenii îl strigau pe Lucian în fiecare dimineață, deoarece prietenia caldă face viața frumoasă.',
        'Apreciez prietenia copiilor care locuiau aproape vara, fiindcă băieții harnici din sat se ajută mereu la muncă.',
        'Apreciez faptul că prietenii îl chemau pe Lucian doar să facă teme, deoarece în sat copiii nu se jucau în nisip.',
      ],
      correctAnswer: 'Apreciez faptul că prietenii îl strigau pe Lucian în fiecare dimineață, deoarece prietenia caldă face viața frumoasă.',
    },
    advanced: {
      options: [
        'Apreciez faptul că Vasile, Roman și Adam manifestau un devotament zilnic față de Lucian, deoarece prietenia sinceră transfigurează copilăria.',
        'Apreciez legătura tovarășilor din vecinătate în verile senine, întrucât copiii harnici cooperează în construcțiile lor creative.',
        'Apreciez faptul că tovarășii îl solicitau pe Lucian exclusiv pentru teme, deoarece în Lancrăm lipsise jocul în nisip.',
      ],
      correctAnswer: 'Apreciez faptul că Vasile, Roman și Adam manifestau un devotament zilnic față de Lucian, deoarece prietenia sinceră transfigurează copilăria.',
    },
  },
  'rx-upg-13': {
    basic: {
      options: [
        'Critic faptul că fosta studentă citea numai pentru examene, deoarece dacă lași cărțile după școală nu mai crești.',
        'Critic fosta studentă pentru că a terminat facultatea acolo, fiindcă fetele obosite trebuie să se odihnească mai mult.',
        'Critic faptul că studenta citea romane și uita de școală, deoarece jocurile și cărțile opresc fata de la diplomă.',
      ],
      correctAnswer: 'Critic faptul că fosta studentă citea numai pentru examene, deoarece dacă lași cărțile după școală nu mai crești.',
    },
    advanced: {
      options: [
        'Critic faptul că fosta chiriașă citea exclusiv din constrângere examinativă, deoarece abandonul lecturii generează stagnare intelectuală.',
        'Critic fosta chiriașă a gazdei pentru parcursul universitar din acel oraș, întrucât studentele suprasolicitate necesită repaus.',
        'Critic faptul că tânăra parcurgea romane beletristice neglijând sesiunea, deoarece divertismentul blochează obținerea diplomei.',
      ],
      correctAnswer: 'Critic faptul că fosta chiriașă citea exclusiv din constrângere examinativă, deoarece abandonul lecturii generează stagnare intelectuală.',
    },
  },
  'rx-upg-14': {
    basic: {
      options: [
        'Nu accept faptul că elevii iau acasă cărți noi de la școală, deoarece cărțile scumpe trebuie să stea pe raft.',
        'Nu accept elevii neatenți care intră în sală fără permis, fiindcă cărțile de azi costă mulți bani și trebuie păzite.',
        'Nu accept faptul că unii elevi scriu pe cărțile bibliotecii, deoarece cărțile sunt ale tuturor elevilor din școală.',
      ],
      correctAnswer: 'Nu accept faptul că unii elevi scriu pe cărțile bibliotecii, deoarece cărțile sunt ale tuturor elevilor din școală.',
    },
    advanced: {
      options: [
        'Nu accept faptul că liceenii împrumută ediții noi la domiciliu, deoarece volumele de valoare trebuie păstrate sub cheie.',
        'Nu accept vizitatorii imprudenți care frecventează sala fără permis, întrucât achiziția cărților presupune costuri considerabile.',
        'Nu accept faptul că unii cititori profanează prin însemnări cărțile bibliotecii, deoarece acest tezaur servește întreaga comunitate.',
      ],
      correctAnswer: 'Nu accept faptul că unii cititori profanează prin însemnări cărțile bibliotecii, deoarece acest tezaur servește întreaga comunitate.',
    },
  },
  'rx-upg-15': {
    basic: {
      options: [
        'Apreciez faptul că tatăl a păstrat mașina agricolă doar pentru el, deoarece preoții nu au datoria să ajute satul.',
        'Apreciez faptul că tatăl i-a învățat pe țărani să folosească mașina nouă, deoarece așa a ușurat munca întregului sat.',
        'Apreciez pe tata pentru mașina lui modernă cumpărată din alt oraș, fiindcă oamenii harnici au mereu venituri mari.',
      ],
      correctAnswer: 'Apreciez faptul că tatăl i-a învățat pe țărani să folosească mașina nouă, deoarece așa a ușurat munca întregului sat.',
    },
    advanced: {
      options: [
        'Apreciez faptul că tatăl naratorului a rezervat utilajul Ghibolu exclusiv gospodăriei proprii, întrucât preotul nu avea obligații agrare.',
        'Apreciez faptul că tatăl naratorului i-a instruit cu altruism pe țăranii din Lancrăm, deoarece a impulsionat modernizarea comunității.',
        'Apreciez pe tata pentru utilajul modern adus din Ardeal, deoarece gospodarii vizionari obțin invariabil câștiguri solide.',
      ],
      correctAnswer: 'Apreciez faptul că tatăl naratorului i-a instruit cu altruism pe țăranii din Lancrăm, deoarece a impulsionat modernizarea comunității.',
    },
  },
  'rx-upg-16': {
    basic: {
      options: [
        'Apreciez sfaturile unchiului Nicanor despre creionul de lemn dat acasă, fiindcă familia oferă mereu cadouri copiilor.',
        'Apreciez faptul că unchiul îi dă nepotului sfaturi de viață prin povestea creionului, deoarece ele ne ajută mereu.',
        'Apreciez faptul că unchiul îi cere nepotului să șteargă orice urmă din viață, deoarece viața devine mult mai ușoară.',
      ],
      correctAnswer: 'Apreciez faptul că unchiul îi dă nepotului sfaturi de viață prin povestea creionului, deoarece ele ne ajută mereu.',
    },
    advanced: {
      options: [
        'Apreciez povețele unchiului Nicanor legate de simbolul creionului oferit nepotului, întrucât darurile familiale inspiră respect.',
        'Apreciez faptul că unchiul Nicanor transmite principii etice prin parabola creionului, deoarece îndrumarea înțeleaptă orientează destinul tinerilor.',
        'Apreciez faptul că unchiul Nicanor își îndeamnă nepotul să șteargă urmele muncii, deoarece existența devine lipsită de constrângeri.',
      ],
      correctAnswer: 'Apreciez faptul că unchiul Nicanor transmite principii etice prin parabola creionului, deoarece îndrumarea înțeleaptă orientează destinul tinerilor.',
    },
  },
  'rx-upg-17': {
    basic: {
      options: [
        'Nu accept un așa profesor de istorie la cursuri, fiindcă elevii buni nu vor să mai învețe despre vechii domnitori.',
        'Nu accept faptul că profesorul de istorie schimbă datele din manual săptămânal, deoarece studenții nu le pot ține minte.',
        'Nu accept faptul că profesorul repetă lucruri vechi și greșite, deoarece dascălul trebuie să respecte adevărul științei.',
      ],
      correctAnswer: 'Nu accept faptul că profesorul repetă lucruri vechi și greșite, deoarece dascălul trebuie să respecte adevărul științei.',
    },
    advanced: {
      options: [
        'Nu accept un asemenea dascăl în mediul universitar, întrucât studenții exigenți resping abordările arhaice ale trecutului.',
        'Nu accept faptul că profesorul de istorie modifică cronologia manualului săptămânal, deoarece memorarea devine imposibilă.',
        'Nu accept faptul că profesorul perpetuează date științific infirmate, deoarece etica didactică impune fidelitate față de adevăr.',
      ],
      correctAnswer: 'Nu accept faptul că profesorul perpetuează date științific infirmate, deoarece etica didactică impune fidelitate față de adevăr.',
    },
  },
  'rx-upg-18': {
    basic: {
      options: [
        'Apreciez vorbele mamei spuse după drumul de la oraș, fiindcă copiii trebuie să vorbească frumos acasă cu părinții.',
        'Apreciez faptul că Mama l-a luat cu binișorul pe Lucian acasă, deoarece vorba blândă l-a ajutat să înceapă să vorbească.',
        'Apreciez faptul că Mama l-a certat tare pe Lucian până a vorbit, deoarece severitatea vindecă repede copiii timizi.',
      ],
      correctAnswer: 'Apreciez faptul că Mama l-a luat cu binișorul pe Lucian acasă, deoarece vorba blândă l-a ajutat să înceapă să vorbească.',
    },
    advanced: {
      options: [
        'Apreciez intervenția mamei după întoarcerea din oraș, întrucât copiii sunt datori să comunice cuviincios în familie.',
        'Apreciez faptul că Mama a adoptat tactul blând al cuvântului «cu binișorul», deoarece încurajarea delicată i-a dezlegat copilului graiul.',
        'Apreciez faptul că Mama a impus o disciplină severă până la rostire, deoarece autoritatea fermă vindecă timiditatea.',
      ],
      correctAnswer: 'Apreciez faptul că Mama a adoptat tactul blând al cuvântului «cu binișorul», deoarece încurajarea delicată i-a dezlegat copilului graiul.',
    },
  },
  'rx-upg-19': {
    basic: {
      options: [
        'Apreciez faptul că micuța Lelia se bucura să ajute pe toți din casă, deoarece bunătatea unității face familia fericită.',
        'Apreciez faptul că Lelia stătea cuminte și tăcută în camera ei, deoarece copiii mici nu înțeleg nevoile celor mari.',
        'Apreciez pe Lelia că era o fetiță dulce în familie, deoarece toate surorile mici aduc mereu un pahar când le rogi.',
      ],
      correctAnswer: 'Apreciez faptul că micuța Lelia se bucura să ajute pe toți din casă, deoarece bunătatea unității face familia fericită.',
    },
    advanced: {
      options: [
        'Apreciez faptul că micuța Lelia își afla bucuria în slujirea generoasă a celor dragi, deoarece altruismul timpuriu sudează căminul.',
        'Apreciez faptul că Lelia se retrăgea tăcută în odaia sa, întrucât vârsta fragedă nu permite înțelegerea nevoilor familiale.',
        'Apreciez pe Lelia pentru farmecul ei delicat în familie, deoarece surorile mezine oferă frecvent mici servicii casnice.',
      ],
      correctAnswer: 'Apreciez faptul că micuța Lelia își afla bucuria în slujirea generoasă a celor dragi, deoarece altruismul timpuriu sudează căminul.',
    },
  },
  'rx-upg-20': {
    basic: {
      options: [
        'Critic faptul că mulți oameni vorbesc doar banalități și fug de cărți, deoarece ideile bune fac discuția mai frumoasă.',
        'Critic faptul că tinerii merg prea des la bibliotecă și discută cărți grele, deoarece discuțiile de vreme sunt mai calme.',
        'Nu accept vorbele banale în discuțiile lungi între prieteni, fiindcă oamenii pot sta împreună și fără să vorbească mult.',
      ],
      correctAnswer: 'Critic faptul că mulți oameni vorbesc doar banalități și fug de cărți, deoarece ideile bune fac discuția mai frumoasă.',
    },
    advanced: {
      options: [
        'Critic faptul că mulți interlocutori reduc dialogul la clișee convenționale, deoarece schimbul autentic de idei elevază relațiile umane.',
        'Critic faptul că tinerii frecventează excesiv biblioteca dezbătând romane complexe, întrucât conversațiile lejere asigură destinderea.',
        'Nu accept proliferarea banalităților în conversațiile cotidiene, deoarece tăcerea contemplativă rămâne preferabilă vorbăriei goale.',
      ],
      correctAnswer: 'Critic faptul că mulți interlocutori reduc dialogul la clișee convenționale, deoarece schimbul autentic de idei elevază relațiile umane.',
    },
  },
};
