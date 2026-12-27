export type MaterialItem = {
  id: string;
  title: string;
  author?: string;
  category: string;
  description: string;
  url: string;
  fileName: string;
  sizeKb: number;
};

export const GUIDES: MaterialItem[] = [
  {
    id: "rukovodstvo-eckhardt",
    title: "Руководство по освобождению и духовной войне",
    author: "Джон Экхардт",
    category: "Книга / руководство",
    description:
      "Практическое руководство для самостоятельного изучения библейских принципов духовной свободы, распознавания и молитвы.",
    url: "/materials/rukovodstvo-po-osvobozhdeniyu-john-eckhardt.docx",
    fileName: "Руководство_по_освобождению_Джон_Экхардт.docx",
    sizeKb: 82,
  },
  {
    id: "instruktsiya-osvobozhdenie",
    title: "Инструкция по освобождению",
    category: "Практика",
    description:
      "Пошаговая памятка для подготовки и прохождения освобождения: прощение, покаяние, библейские основания и практические шаги.",
    url: "/materials/instruktsiya-po-osvobozhdeniyu.docx",
    fileName: "Инструкция_по_освобождению.docx",
    sizeKb: 12,
  },
  {
    id: "iscelenie-henderson",
    title: "Исцеление из Небесных Залов Суда",
    author: "Роберт Хендерсон",
    category: "Книга",
    description:
      "Глубокое учение о служении исцеления и о том, как духовные основания в Небесных Залах Суда открывают путь к восстановлению здоровья.",
    url: "/materials/iscelenie-iz-zalov-suda-robert-henderson.docx",
    fileName: "Исцеление_из_залов_суда_Роберт_Хендерсон.docx",
    sizeKb: 152,
  },
  {
    id: "veliar-eckhardt",
    title: "Велиар — нечестивый правитель",
    author: "Джон Экхардт",
    category: "Учение",
    description:
      "Библейский разбор природы духа Велиара, его проявлений в жизни человека и практических шагов к освобождению во Христе.",
    url: "/materials/veliar-john-eckhardt.docx",
    fileName: "Велиар_Нечестивый_правитель_Джон_Экхардт.docx",
    sizeKb: 36,
  },
  {
    id: "morskie-demony-eckhardt",
    title: "Морские демоны: Тайна вод, Левиафан и освобождение",
    author: "Джон Экхардт",
    category: "Книга",
    description:
      "Исследование библейских мест о духовных силах, связанных с образом вод и Левиафана, и о победе верующего властью Иисуса Христа.",
    url: "/materials/morskie-demony-john-eckhardt.docx",
    fileName: "Морские_демоны_Джон_Экхардт.docx",
    sizeKb: 61,
  },
  {
    id: "hristianinu-ne-boyatsya",
    title: "Христианину следует не бояться дьявола",
    author: "По книге Лестера Самралла",
    category: "Учение",
    description:
      "Краткий материал о том, почему верующий во Христа призван ходить в смелости и духовной власти, а не в страхе перед врагом.",
    url: "/materials/hristianinu-ne-boyatsya-dyavola.docx",
    fileName: "Христианину_следует_не_бояться_дьявола.docx",
    sizeKb: 16,
  },
];

export const PRAYER_CATEGORIES = [
  "Все",
  "Небесные Залы Суда",
  "Освобождение",
  "По Писанию",
] as const;

export const PRAYERS: MaterialItem[] = [
  {
    id: "opasnye-molitvy-1",
    title: "Опасные молитвы из Небесных Залов Суда — Часть 1",
    author: "Фрэнсис Майлс",
    category: "Небесные Залы Суда",
    description:
      "Первая часть книги о силе постоянной молитвы и вхождении в Небесные Залы Суда через Кровь Иисуса Христа.",
    url: "/materials/opasnye-molitvy-chast-1.docx",
    fileName: "Опасные_молитвы_из_Небесных_Залов_Суда_Часть_1.docx",
    sizeKb: 49,
  },
  {
    id: "opasnye-molitvy-2",
    title: "Опасные молитвы из Небесных Залов Суда — Часть 2",
    author: "Фрэнсис Майлс",
    category: "Небесные Залы Суда",
    description:
      "Вторая, полная часть книги с текстами молитв о познании Господа как Праведного Судьи и аннулировании злых алтарей.",
    url: "/materials/opasnye-molitvy-chast-2.docx",
    fileName: "Опасные_молитвы_из_Небесных_Залов_Суда_Часть_2.docx",
    sizeKb: 142,
  },
  {
    id: "delo-kaina-avelya",
    title: "Дело Каина и Авеля (расширенный иск)",
    category: "Небесные Залы Суда",
    description:
      "Расширенная молитва-прошение в Небесных Залах Суда о защите, справедливости Божьей и разрушении духовного противодействия.",
    url: "/materials/delo-kaina-i-avelya.docx",
    fileName: "Дело_Каина_и_Авеля_расширенный_иск.docx",
    sizeKb: 13,
  },
  {
    id: "zapret-koldovstva",
    title: "Божественный судебный запрет против колдовства",
    category: "Небесные Залы Суда",
    description:
      "Краткая молитва-ходатайство о вынесении Божественного судебного запрета против духа колдовства и духовных нападений.",
    url: "/materials/zapret-protiv-koldovstva.docx",
    fileName: "Запрет_против_колдовства.docx",
    sizeKb: 7,
  },
  {
    id: "osvobozhdenie-blud",
    title: "Освобождение от блуда (молитва покаяния)",
    category: "Освобождение",
    description:
      "Библейская молитва покаяния, очищения сердца и отречения от духа блуда и нечистых связей (1 Иоанна 1:8–9).",
    url: "/materials/osvobozhdenie-ot-bluda.docx",
    fileName: "Освобождение_от_блуда.docx",
    sizeKb: 13,
  },
  {
    id: "prorochestvo-zemle",
    title: "Пророчество земле",
    category: "Освобождение",
    description:
      "Молитва-провозглашение на основании Иеремии 22:29 об отмене колдовских слов и духовной свободе ребёнка Божьего.",
    url: "/materials/prorochestvo-zemle.docx",
    fileName: "Пророчество_земле.docx",
    sizeKb: 8,
  },
  {
    id: "molitva-billi-brim",
    title: "Молитва Билли Брим",
    author: "Билли Брим",
    category: "Освобождение",
    description:
      "Молитва о принятии своей позиции во Христе Иисусе одесную Отца и мудрости в применении доверенной духовной власти.",
    url: "/materials/molitva-billi-brim.docx",
    fileName: "Молитва_Билли_Брим.docx",
    sizeKb: 10,
  },
  {
    id: "prinyal-bolezni",
    title: "Но Он принял на Себя наши болезни",
    category: "По Писанию",
    description:
      "Подборка мест Писания и молитвенных провозглашений об исцелении и здравии на основании Исаии 53:4 и Притч 4:20–22.",
    url: "/materials/on-prinyal-nashi-bolezni.docx",
    fileName: "Но_Он_принял_на_Себя_наши_болезни.docx",
    sizeKb: 10,
  },
  {
    id: "lyubov-izlita",
    title: "Любовь Божья была излита в моё сердце Духом Святым",
    category: "По Писанию",
    description:
      "Молитвенное исповедание хождения в Духе и природе Божьей любви, излитой в сердце верующего.",
    url: "/materials/lyubov-bozhya-izlita.docx",
    fileName: "Любовь_Божья_была_излита_в_мое_сердце.docx",
    sizeKb: 14,
  },
  {
    id: "lyubov-dolgoterpit",
    title: "Любовь долготерпит (1 Коринфянам 13)",
    category: "По Писанию",
    description:
      "Расширенный перевод гимна любви из 1 Коринфянам 13 для ежедневного размышления и молитвенного провозглашения.",
    url: "/materials/lyubov-dolgoterpit.docx",
    fileName: "Любовь_долготерпит.docx",
    sizeKb: 14,
  },
  {
    id: "istinno-govoryu",
    title: "Истинно говорю вам (молитва согласия)",
    category: "По Писанию",
    description:
      "Расширенный перевод слов Иисуса из Матфея 18:18–19 о духовной власти связывать и разрешать в молитве согласия.",
    url: "/materials/istinno-govoryu-vam.docx",
    fileName: "Истинно_говорю_вам.docx",
    sizeKb: 14,
  },
  {
    id: "itak-prezhde-vsego",
    title: "Итак, прежде всего прошу совершать молитвы",
    category: "По Писанию",
    description:
      "Библейский текст и молитвенное направление из 1 Тимофею 2:1–4 о ходатайстве за всех людей и начальствующих.",
    url: "/materials/itak-prezhde-vsego-molitvy.docx",
    fileName: "Итак_прежде_всего_прошу_совершать_молитвы.docx",
    sizeKb: 14,
  },
  {
    id: "kolossyanam",
    title: "Послание к Колоссянам (расширенный перевод)",
    category: "По Писанию",
    description:
      "Расширенный перевод молитвы апостола Павла из Послания к Колоссянам о вере, любви и познании воли Божьей.",
    url: "/materials/kolossyanam-rasshirenny-perevod.docx",
    fileName: "Колоссянам_расширенный_перевод.docx",
    sizeKb: 7,
  },
];
