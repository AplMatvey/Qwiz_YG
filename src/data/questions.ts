import type { TopicId } from './topics';

export type QuestionType = 'text' | 'capital' | 'flag' | 'clue' | 'map';
export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  topic: TopicId;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  question: string;
  answers: string[];
  correctAnswerIndex: number;
  image?: string;
  explanation?: string;
  routePoint?: string;
}

interface CapitalFact {
  country: string;
  capital: string;
  region: 'world' | 'europe';
}

interface FlagFact {
  country: string;
  flag: string;
}

interface ManualQuestion {
  prompt: string;
  correctAnswer: string;
  answers: string[];
  explanation: string;
  routePoint?: string;
}

export const CAPITAL_FACTS: CapitalFact[] = [
  { country: 'Франция', capital: 'Париж', region: 'europe' },
  { country: 'Япония', capital: 'Токио', region: 'world' },
  { country: 'Канада', capital: 'Оттава', region: 'world' },
  { country: 'Бразилия', capital: 'Бразилиа', region: 'world' },
  { country: 'Австралия', capital: 'Канберра', region: 'world' },
  { country: 'Египет', capital: 'Каир', region: 'world' },
  { country: 'Италия', capital: 'Рим', region: 'europe' },
  { country: 'Испания', capital: 'Мадрид', region: 'europe' },
  { country: 'Германия', capital: 'Берлин', region: 'europe' },
  { country: 'Норвегия', capital: 'Осло', region: 'europe' },
  { country: 'Швеция', capital: 'Стокгольм', region: 'europe' },
  { country: 'Финляндия', capital: 'Хельсинки', region: 'europe' },
  { country: 'Греция', capital: 'Афины', region: 'europe' },
  { country: 'Турция', capital: 'Анкара', region: 'world' },
  { country: 'Южная Корея', capital: 'Сеул', region: 'world' },
  { country: 'Китай', capital: 'Пекин', region: 'world' },
  { country: 'Индия', capital: 'Нью-Дели', region: 'world' },
  { country: 'Аргентина', capital: 'Буэнос-Айрес', region: 'world' },
  { country: 'Мексика', capital: 'Мехико', region: 'world' },
  { country: 'Перу', capital: 'Лима', region: 'world' },
  { country: 'Колумбия', capital: 'Богота', region: 'world' },
  { country: 'Чили', capital: 'Сантьяго', region: 'world' },
  { country: 'Марокко', capital: 'Рабат', region: 'world' },
  { country: 'Кения', capital: 'Найроби', region: 'world' },
  { country: 'ЮАР', capital: 'Претория', region: 'world' },
  { country: 'Нигерия', capital: 'Абуджа', region: 'world' },
  { country: 'Таиланд', capital: 'Бангкок', region: 'world' },
  { country: 'Вьетнам', capital: 'Ханой', region: 'world' },
  { country: 'Португалия', capital: 'Лиссабон', region: 'europe' },
  { country: 'Ирландия', capital: 'Дублин', region: 'europe' },
  { country: 'Польша', capital: 'Варшава', region: 'europe' },
  { country: 'Чехия', capital: 'Прага', region: 'europe' },
  { country: 'Венгрия', capital: 'Будапешт', region: 'europe' },
  { country: 'Румыния', capital: 'Бухарест', region: 'europe' },
  { country: 'Болгария', capital: 'София', region: 'europe' },
  { country: 'Хорватия', capital: 'Загреб', region: 'europe' },
  { country: 'Сербия', capital: 'Белград', region: 'europe' },
  { country: 'Словения', capital: 'Любляна', region: 'europe' },
  { country: 'Словакия', capital: 'Братислава', region: 'europe' },
  { country: 'Эстония', capital: 'Таллин', region: 'europe' },
  { country: 'Латвия', capital: 'Рига', region: 'europe' },
  { country: 'Литва', capital: 'Вильнюс', region: 'europe' },
  { country: 'Исландия', capital: 'Рейкьявик', region: 'europe' },
  { country: 'Дания', capital: 'Копенгаген', region: 'europe' },
  { country: 'Великобритания', capital: 'Лондон', region: 'europe' },
  { country: 'Нидерланды', capital: 'Амстердам', region: 'europe' },
  { country: 'Бельгия', capital: 'Брюссель', region: 'europe' },
  { country: 'Австрия', capital: 'Вена', region: 'europe' },
  { country: 'Швейцария', capital: 'Берн', region: 'europe' },
  { country: 'Новая Зеландия', capital: 'Веллингтон', region: 'world' },
  { country: 'Саудовская Аравия', capital: 'Эр-Рияд', region: 'world' },
  { country: 'ОАЭ', capital: 'Абу-Даби', region: 'world' },
  { country: 'Катар', capital: 'Доха', region: 'world' },
  { country: 'Иордания', capital: 'Амман', region: 'world' },
  { country: 'Ливан', capital: 'Бейрут', region: 'world' },
  { country: 'Казахстан', capital: 'Астана', region: 'world' },
  { country: 'Узбекистан', capital: 'Ташкент', region: 'world' },
  { country: 'Монголия', capital: 'Улан-Батор', region: 'world' },
  { country: 'Непал', capital: 'Катманду', region: 'world' },
  { country: 'Пакистан', capital: 'Исламабад', region: 'world' },
  { country: 'Бангладеш', capital: 'Дакка', region: 'world' },
  { country: 'Малайзия', capital: 'Куала-Лумпур', region: 'world' },
  { country: 'Филиппины', capital: 'Манила', region: 'world' },
  { country: 'Сингапур', capital: 'Сингапур', region: 'world' },
  { country: 'Камбоджа', capital: 'Пномпень', region: 'world' },
  { country: 'Лаос', capital: 'Вьентьян', region: 'world' },
  { country: 'Мьянма', capital: 'Нейпьидо', region: 'world' },
  { country: 'Эфиопия', capital: 'Аддис-Абеба', region: 'world' },
  { country: 'Гана', capital: 'Аккра', region: 'world' },
  { country: 'Сенегал', capital: 'Дакар', region: 'world' }
];

const FLAG_FACTS: FlagFact[] = [
  { country: 'Франция', flag: '🇫🇷' },
  { country: 'Япония', flag: '🇯🇵' },
  { country: 'Канада', flag: '🇨🇦' },
  { country: 'Бразилия', flag: '🇧🇷' },
  { country: 'Австралия', flag: '🇦🇺' },
  { country: 'Египет', flag: '🇪🇬' },
  { country: 'Италия', flag: '🇮🇹' },
  { country: 'Испания', flag: '🇪🇸' },
  { country: 'Германия', flag: '🇩🇪' },
  { country: 'Норвегия', flag: '🇳🇴' },
  { country: 'Швеция', flag: '🇸🇪' },
  { country: 'Финляндия', flag: '🇫🇮' },
  { country: 'Греция', flag: '🇬🇷' },
  { country: 'Турция', flag: '🇹🇷' },
  { country: 'Южная Корея', flag: '🇰🇷' },
  { country: 'Китай', flag: '🇨🇳' },
  { country: 'Индия', flag: '🇮🇳' },
  { country: 'Аргентина', flag: '🇦🇷' },
  { country: 'Мексика', flag: '🇲🇽' },
  { country: 'Перу', flag: '🇵🇪' },
  { country: 'Колумбия', flag: '🇨🇴' },
  { country: 'Чили', flag: '🇨🇱' },
  { country: 'Марокко', flag: '🇲🇦' },
  { country: 'Кения', flag: '🇰🇪' },
  { country: 'ЮАР', flag: '🇿🇦' },
  { country: 'Нигерия', flag: '🇳🇬' },
  { country: 'Таиланд', flag: '🇹🇭' },
  { country: 'Вьетнам', flag: '🇻🇳' },
  { country: 'Португалия', flag: '🇵🇹' },
  { country: 'Ирландия', flag: '🇮🇪' }
];

const EUROPE_QUESTIONS: ManualQuestion[] = [
  {
    prompt: 'В какой стране находится город Барселона?',
    correctAnswer: 'Испания',
    answers: ['Испания', 'Португалия', 'Италия', 'Франция'],
    explanation: 'Барселона находится в Испании.',
    routePoint: 'Барселона'
  },
  {
    prompt: 'Какая страна известна фьордами и столицей Осло?',
    correctAnswer: 'Норвегия',
    answers: ['Норвегия', 'Швеция', 'Финляндия', 'Дания'],
    explanation: 'Осло - столица Норвегии.',
    routePoint: 'Осло'
  },
  {
    prompt: 'Какой город является столицей Чехии?',
    correctAnswer: 'Прага',
    answers: ['Прага', 'Братислава', 'Вена', 'Краков'],
    explanation: 'Столица Чехии - Прага.',
    routePoint: 'Прага'
  },
  {
    prompt: 'Какая страна по форме часто сравнивается с сапогом?',
    correctAnswer: 'Италия',
    answers: ['Италия', 'Греция', 'Хорватия', 'Испания'],
    explanation: 'Италия на карте напоминает сапог.',
    routePoint: 'Рим'
  },
  {
    prompt: 'В какой стране находится город Порту?',
    correctAnswer: 'Португалия',
    answers: ['Португалия', 'Испания', 'Франция', 'Бельгия'],
    explanation: 'Порту - крупный город на севере Португалии.',
    routePoint: 'Порту'
  },
  {
    prompt: 'Какая столица стоит на реке Дунай: Будапешт или Мадрид?',
    correctAnswer: 'Будапешт',
    answers: ['Будапешт', 'Мадрид', 'Осло', 'Дублин'],
    explanation: 'Будапешт расположен на Дунае.',
    routePoint: 'Будапешт'
  },
  {
    prompt: 'Какая страна граничит с Испанией на Пиренейском полуострове?',
    correctAnswer: 'Португалия',
    answers: ['Португалия', 'Норвегия', 'Польша', 'Исландия'],
    explanation: 'Португалия и Испания делят Пиренейский полуостров.',
    routePoint: 'Лиссабон'
  },
  {
    prompt: 'Столица какой страны - Варшава?',
    correctAnswer: 'Польша',
    answers: ['Польша', 'Чехия', 'Литва', 'Венгрия'],
    explanation: 'Варшава - столица Польши.',
    routePoint: 'Варшава'
  },
  {
    prompt: 'В какой стране находится город Брюгге?',
    correctAnswer: 'Бельгия',
    answers: ['Бельгия', 'Нидерланды', 'Германия', 'Дания'],
    explanation: 'Брюгге находится в Бельгии.',
    routePoint: 'Брюгге'
  },
  {
    prompt: 'Какая столица расположена в Исландии?',
    correctAnswer: 'Рейкьявик',
    answers: ['Рейкьявик', 'Хельсинки', 'Стокгольм', 'Осло'],
    explanation: 'Столица Исландии - Рейкьявик.',
    routePoint: 'Рейкьявик'
  },
  {
    prompt: 'Какая страна расположена севернее: Финляндия или Греция?',
    correctAnswer: 'Финляндия',
    answers: ['Финляндия', 'Греция', 'Португалия', 'Мальта'],
    explanation: 'Финляндия находится в Северной Европе.',
    routePoint: 'Хельсинки'
  },
  {
    prompt: 'В какой стране находится город Гданьск?',
    correctAnswer: 'Польша',
    answers: ['Польша', 'Латвия', 'Эстония', 'Швеция'],
    explanation: 'Гданьск - польский город на Балтийском море.',
    routePoint: 'Гданьск'
  },
  {
    prompt: 'Какой город является столицей Австрии?',
    correctAnswer: 'Вена',
    answers: ['Вена', 'Берн', 'Прага', 'Загреб'],
    explanation: 'Столица Австрии - Вена.',
    routePoint: 'Вена'
  },
  {
    prompt: 'Страна с городами Амстердам и Роттердам - это...',
    correctAnswer: 'Нидерланды',
    answers: ['Нидерланды', 'Бельгия', 'Дания', 'Германия'],
    explanation: 'Амстердам и Роттердам находятся в Нидерландах.',
    routePoint: 'Амстердам'
  },
  {
    prompt: 'Какая столица принадлежит Ирландии?',
    correctAnswer: 'Дублин',
    answers: ['Дублин', 'Лондон', 'Эдинбург', 'Кардифф'],
    explanation: 'Столица Ирландии - Дублин.',
    routePoint: 'Дублин'
  },
  {
    prompt: 'В какой стране находится город Сплит?',
    correctAnswer: 'Хорватия',
    answers: ['Хорватия', 'Словения', 'Сербия', 'Болгария'],
    explanation: 'Сплит расположен на побережье Хорватии.',
    routePoint: 'Сплит'
  },
  {
    prompt: 'Какая столица у Латвии?',
    correctAnswer: 'Рига',
    answers: ['Рига', 'Вильнюс', 'Таллин', 'Минск'],
    explanation: 'Рига - столица Латвии.',
    routePoint: 'Рига'
  },
  {
    prompt: 'В какой стране находится город Салоники?',
    correctAnswer: 'Греция',
    answers: ['Греция', 'Болгария', 'Турция', 'Италия'],
    explanation: 'Салоники - крупный город Греции.',
    routePoint: 'Салоники'
  },
  {
    prompt: 'Какая страна имеет столицу Берн?',
    correctAnswer: 'Швейцария',
    answers: ['Швейцария', 'Австрия', 'Германия', 'Бельгия'],
    explanation: 'Берн - столица Швейцарии.',
    routePoint: 'Берн'
  },
  {
    prompt: 'Какой город является столицей Дании?',
    correctAnswer: 'Копенгаген',
    answers: ['Копенгаген', 'Осло', 'Стокгольм', 'Хельсинки'],
    explanation: 'Столица Дании - Копенгаген.',
    routePoint: 'Копенгаген'
  },
  {
    prompt: 'В какой стране находится город Брашов?',
    correctAnswer: 'Румыния',
    answers: ['Румыния', 'Болгария', 'Словакия', 'Венгрия'],
    explanation: 'Брашов находится в Румынии.',
    routePoint: 'Брашов'
  },
  {
    prompt: 'Какая столица у Литвы?',
    correctAnswer: 'Вильнюс',
    answers: ['Вильнюс', 'Рига', 'Таллин', 'Варшава'],
    explanation: 'Столица Литвы - Вильнюс.',
    routePoint: 'Вильнюс'
  },
  {
    prompt: 'Столица какой страны - София?',
    correctAnswer: 'Болгария',
    answers: ['Болгария', 'Румыния', 'Сербия', 'Греция'],
    explanation: 'София - столица Болгарии.',
    routePoint: 'София'
  },
  {
    prompt: 'В какой стране находится город Гётеборг?',
    correctAnswer: 'Швеция',
    answers: ['Швеция', 'Норвегия', 'Дания', 'Финляндия'],
    explanation: 'Гётеборг находится в Швеции.',
    routePoint: 'Гётеборг'
  },
  {
    prompt: 'Какая столица у Словакии?',
    correctAnswer: 'Братислава',
    answers: ['Братислава', 'Прага', 'Любляна', 'Будапешт'],
    explanation: 'Столица Словакии - Братислава.',
    routePoint: 'Братислава'
  }
];

const DESCRIPTION_QUESTIONS: ManualQuestion[] = [
  {
    prompt: 'Город с Эйфелевой башней и набережными Сены - это...',
    correctAnswer: 'Париж',
    answers: ['Париж', 'Рим', 'Мадрид', 'Вена'],
    explanation: 'Эйфелева башня находится в Париже.',
    routePoint: 'Париж'
  },
  {
    prompt: 'Эта страна известна кенгуру, Большим Барьерным рифом и столицей Канберра.',
    correctAnswer: 'Австралия',
    answers: ['Австралия', 'Новая Зеландия', 'Канада', 'ЮАР'],
    explanation: 'Канберра - столица Австралии.',
    routePoint: 'Канберра'
  },
  {
    prompt: 'Эту страну часто называют Страной восходящего солнца.',
    correctAnswer: 'Япония',
    answers: ['Япония', 'Китай', 'Южная Корея', 'Таиланд'],
    explanation: 'Такое устойчивое название часто используют для Японии.',
    routePoint: 'Токио'
  },
  {
    prompt: 'Город у подножия Анд, столица Чили.',
    correctAnswer: 'Сантьяго',
    answers: ['Сантьяго', 'Лима', 'Богота', 'Кито'],
    explanation: 'Сантьяго - столица Чили.',
    routePoint: 'Сантьяго'
  },
  {
    prompt: 'Страна с городом Рио-де-Жанейро и столицей Бразилиа.',
    correctAnswer: 'Бразилия',
    answers: ['Бразилия', 'Аргентина', 'Колумбия', 'Перу'],
    explanation: 'Бразилиа - столица Бразилии.',
    routePoint: 'Бразилиа'
  },
  {
    prompt: 'Каир, Александрия и долина Нила находятся в этой стране.',
    correctAnswer: 'Египет',
    answers: ['Египет', 'Марокко', 'Кения', 'Тунис'],
    explanation: 'Каир - столица Египта.',
    routePoint: 'Каир'
  },
  {
    prompt: 'Эта страна занимает большую часть островов Новой Зеландии.',
    correctAnswer: 'Новая Зеландия',
    answers: ['Новая Зеландия', 'Австралия', 'Фиджи', 'Индонезия'],
    explanation: 'Веллингтон - столица Новой Зеландии.',
    routePoint: 'Веллингтон'
  },
  {
    prompt: 'Город Мехико является столицей какой страны?',
    correctAnswer: 'Мексика',
    answers: ['Мексика', 'Перу', 'Куба', 'Панама'],
    explanation: 'Мехико - столица Мексики.',
    routePoint: 'Мехико'
  },
  {
    prompt: 'Страна с городами Торонто, Монреаль и столицей Оттава.',
    correctAnswer: 'Канада',
    answers: ['Канада', 'США', 'Ирландия', 'Австралия'],
    explanation: 'Оттава - столица Канады.',
    routePoint: 'Оттава'
  },
  {
    prompt: 'Город Сеул является столицей этой страны.',
    correctAnswer: 'Южная Корея',
    answers: ['Южная Корея', 'Япония', 'Китай', 'Монголия'],
    explanation: 'Сеул - столица Южной Кореи.',
    routePoint: 'Сеул'
  },
  {
    prompt: 'Страна с городами Мумбаи, Дели и столицей Нью-Дели.',
    correctAnswer: 'Индия',
    answers: ['Индия', 'Пакистан', 'Бангладеш', 'Непал'],
    explanation: 'Нью-Дели - столица Индии.',
    routePoint: 'Нью-Дели'
  },
  {
    prompt: 'Город Найроби является столицей какой страны?',
    correctAnswer: 'Кения',
    answers: ['Кения', 'Гана', 'Эфиопия', 'Сенегал'],
    explanation: 'Найроби - столица Кении.',
    routePoint: 'Найроби'
  },
  {
    prompt: 'Страна с городами Касабланка, Фес и столицей Рабат.',
    correctAnswer: 'Марокко',
    answers: ['Марокко', 'Египет', 'Алжир', 'Тунис'],
    explanation: 'Рабат - столица Марокко.',
    routePoint: 'Рабат'
  },
  {
    prompt: 'Город Бангкок является столицей этой страны.',
    correctAnswer: 'Таиланд',
    answers: ['Таиланд', 'Вьетнам', 'Лаос', 'Камбоджа'],
    explanation: 'Бангкок - столица Таиланда.',
    routePoint: 'Бангкок'
  },
  {
    prompt: 'Страна с городом Буэнос-Айрес на берегу Ла-Платы.',
    correctAnswer: 'Аргентина',
    answers: ['Аргентина', 'Чили', 'Уругвай', 'Перу'],
    explanation: 'Буэнос-Айрес - столица Аргентины.',
    routePoint: 'Буэнос-Айрес'
  },
  {
    prompt: 'Город Ханой является столицей какой страны?',
    correctAnswer: 'Вьетнам',
    answers: ['Вьетнам', 'Таиланд', 'Малайзия', 'Филиппины'],
    explanation: 'Ханой - столица Вьетнама.',
    routePoint: 'Ханой'
  },
  {
    prompt: 'Страна с городами Богота и Медельин.',
    correctAnswer: 'Колумбия',
    answers: ['Колумбия', 'Перу', 'Чили', 'Аргентина'],
    explanation: 'Богота - столица Колумбии.',
    routePoint: 'Богота'
  },
  {
    prompt: 'Город Лима является столицей этой страны.',
    correctAnswer: 'Перу',
    answers: ['Перу', 'Чили', 'Мексика', 'Колумбия'],
    explanation: 'Лима - столица Перу.',
    routePoint: 'Лима'
  },
  {
    prompt: 'Город Абуджа является столицей какой страны?',
    correctAnswer: 'Нигерия',
    answers: ['Нигерия', 'Кения', 'Гана', 'ЮАР'],
    explanation: 'Абуджа - столица Нигерии.',
    routePoint: 'Абуджа'
  },
  {
    prompt: 'Страна с административной столицей Претория.',
    correctAnswer: 'ЮАР',
    answers: ['ЮАР', 'Кения', 'Нигерия', 'Марокко'],
    explanation: 'Претория - административная столица ЮАР.',
    routePoint: 'Претория'
  }
];

function makeOptions(correctAnswer: string, pool: string[], index: number): string[] {
  const uniquePool = [...new Set(pool)].filter((answer) => answer !== correctAnswer);
  const options = [correctAnswer];
  let cursor = index * 5 + 1;

  while (options.length < 4 && uniquePool.length > 0) {
    const candidate = uniquePool[cursor % uniquePool.length];
    if (!options.includes(candidate)) {
      options.push(candidate);
    }
    cursor += 3;
  }

  return options;
}

function difficultyFor(index: number, total: number): QuestionDifficulty {
  const position = index / Math.max(1, total - 1);

  if (position < 0.34) {
    return 'easy';
  }

  if (position < 0.72) {
    return 'medium';
  }

  return 'hard';
}

function correctIndex(answers: string[], correctAnswer: string): number {
  return Math.max(0, answers.indexOf(correctAnswer));
}

const capitalPool = CAPITAL_FACTS.map((fact) => fact.capital);
const countryPool = CAPITAL_FACTS.map((fact) => fact.country);
const flagCountryPool = FLAG_FACTS.map((flagFact) => flagFact.country);
const FLAG_CODES: Record<string, string> = {
  Франция: 'fr',
  Япония: 'jp',
  Канада: 'ca',
  Бразилия: 'br',
  Австралия: 'au',
  Египет: 'eg',
  Италия: 'it',
  Испания: 'es',
  Германия: 'de',
  Норвегия: 'no',
  Швеция: 'se',
  Финляндия: 'fi',
  Греция: 'gr',
  Турция: 'tr',
  'Южная Корея': 'kr',
  Китай: 'cn',
  Индия: 'in',
  Аргентина: 'ar',
  Мексика: 'mx',
  Перу: 'pe',
  Колумбия: 'co',
  Чили: 'cl',
  Марокко: 'ma',
  Кения: 'ke',
  ЮАР: 'za',
  Нигерия: 'ng',
  Таиланд: 'th',
  Вьетнам: 'vn',
  Португалия: 'pt',
  Ирландия: 'ie'
};

const WORLD_CAPITAL_QUESTIONS: Question[] = CAPITAL_FACTS.slice(0, 35).map((fact, index) => ({
  id: `world-capital-${index + 1}`,
  topic: 'world-capitals',
  type: 'text',
  difficulty: difficultyFor(index, 35),
  question: `Какая столица у страны ${fact.country}?`,
  answers: makeOptions(fact.capital, capitalPool, index),
  correctAnswerIndex: 0,
  explanation: `Страна: ${fact.country}. Столица: ${fact.capital}.`,
  routePoint: fact.capital
}));

const COUNTRY_BY_CAPITAL_QUESTIONS: Question[] = CAPITAL_FACTS.slice(35, 70).map((fact, index) => ({
  id: `country-by-capital-${index + 1}`,
  topic: 'country-by-capital',
  type: 'capital',
  difficulty: difficultyFor(index, 35),
  question: `Столицей какой страны является ${fact.capital}?`,
  answers: makeOptions(fact.country, countryPool, index + 35),
  correctAnswerIndex: 0,
  explanation: `Страна: ${fact.country}. Столица: ${fact.capital}.`,
  routePoint: fact.capital
}));

const FLAG_QUESTIONS: Question[] = FLAG_FACTS.map((fact, index) => ({
  id: `flag-${index + 1}`,
  topic: 'flags',
  type: 'flag',
  difficulty: difficultyFor(index, FLAG_FACTS.length),
  question: 'Какой стране принадлежит этот флаг?',
  answers: makeOptions(fact.country, flagCountryPool, index),
  correctAnswerIndex: 0,
  image: `assets/flags/${FLAG_CODES[fact.country] ?? 'fr'}.svg`,
  explanation: (() => {
    const capitalFact = CAPITAL_FACTS.find((item) => item.country === fact.country);
    return capitalFact
      ? `Флаг: ${fact.country}. Столица: ${capitalFact.capital}.`
      : `Флаг: ${fact.country}.`;
  })(),
  routePoint: fact.country
}));

const EUROPE_PACK_QUESTIONS: Question[] = EUROPE_QUESTIONS.map((question, index) => ({
  id: `europe-${index + 1}`,
  topic: 'europe',
  type: 'clue',
  difficulty: difficultyFor(index, EUROPE_QUESTIONS.length),
  question: question.prompt,
  answers: question.answers,
  correctAnswerIndex: correctIndex(question.answers, question.correctAnswer),
  explanation: question.explanation,
  routePoint: question.routePoint
}));

const DESCRIPTION_PACK_QUESTIONS: Question[] = DESCRIPTION_QUESTIONS.map((question, index) => ({
  id: `description-${index + 1}`,
  topic: 'random-route',
  type: 'clue',
  difficulty: difficultyFor(index, DESCRIPTION_QUESTIONS.length),
  question: question.prompt,
  answers: question.answers,
  correctAnswerIndex: correctIndex(question.answers, question.correctAnswer),
  explanation: question.explanation,
  routePoint: question.routePoint
}));

export const QUESTIONS: Question[] = [
  ...WORLD_CAPITAL_QUESTIONS,
  ...FLAG_QUESTIONS,
  ...COUNTRY_BY_CAPITAL_QUESTIONS,
  ...EUROPE_PACK_QUESTIONS,
  ...DESCRIPTION_PACK_QUESTIONS
];
