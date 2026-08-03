import { CAPITAL_FACTS, type Question } from './data/questions';
import type { Topic, TopicId } from './data/topics';
import type { TravelerRank } from './systems/RankSystem';

export type Language = 'ru' | 'be' | 'en';

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'be', label: 'BE' },
  { code: 'en', label: 'EN' }
];

type UiKey =
  | 'appTitle'
  | 'appSubtitle'
  | 'bestScore'
  | 'points'
  | 'stops'
  | 'play'
  | 'randomRoute'
  | 'orientationTitle'
  | 'portraitMode'
  | 'landscapeMode'
  | 'topicSelectTitle'
  | 'roundSubtitle'
  | 'back'
  | 'questionProgress'
  | 'score'
  | 'removeTwo'
  | 'secondChance'
  | 'secondChanceUsed'
  | 'secondChanceHint'
  | 'oneMoreTry'
  | 'correct'
  | 'wrong'
  | 'fact'
  | 'adUnavailable'
  | 'removedTwo'
  | 'removedTwoShort'
  | 'removeTwoTitle'
  | 'removeTwoMessage'
  | 'removeTwoReward'
  | 'watchAd'
  | 'cancel'
  | 'secondChanceTitle'
  | 'secondChanceMessage'
  | 'secondChanceReward'
  | 'secondChanceActive'
  | 'continue'
  | 'ok'
  | 'result'
  | 'correctAnswers'
  | 'bestStreak'
  | 'newRecord'
  | 'record'
  | 'playAgain'
  | 'chooseTopic'
  | 'mainMenu'
  | 'loadingRoute';

const UI: Record<Language, Record<UiKey, string>> = {
  ru: {
    appTitle: 'Вокруг света: Квиз',
    appSubtitle: 'Географический маршрут на 10 вопросов',
    bestScore: 'Лучший результат',
    points: 'очков',
    stops: '10 остановок',
    play: 'Играть',
    randomRoute: 'Случайный маршрут',
    orientationTitle: 'Вид экрана',
    portraitMode: 'Вертикально',
    landscapeMode: 'Горизонтально',
    topicSelectTitle: 'Выбор темы',
    roundSubtitle: 'Маршрут на 10 вопросов',
    back: 'Назад',
    questionProgress: 'Вопрос {current} из {total}',
    score: 'Очки: {score}',
    removeTwo: 'Убрать',
    secondChance: 'Второй шанс',
    secondChanceUsed: 'Подсказка уже использована в этом раунде.',
    secondChanceHint: 'Появится после неправильного ответа.',
    oneMoreTry: 'Одна повторная попытка',
    correct: 'Верно! +{points}',
    wrong: 'Неверно',
    fact: 'Факт: {text}',
    adUnavailable: 'Реклама недоступна',
    removedTwo: 'Два неверных ответа убраны',
    removedTwoShort: '2 убраны',
    removeTwoTitle: 'Убрать 2 ответа',
    removeTwoMessage: 'Посмотрите рекламу, чтобы убрать два неправильных варианта.',
    removeTwoReward: 'Награда: два неверных ответа исчезнут',
    watchAd: 'Смотреть рекламу',
    cancel: 'Отмена',
    secondChanceTitle: 'Второй шанс',
    secondChanceMessage: 'Посмотрите рекламу, чтобы попробовать ещё раз.',
    secondChanceReward: 'Награда: ещё одна попытка в этом вопросе',
    secondChanceActive: 'Второй шанс активен',
    continue: 'Продолжить',
    ok: 'Понятно',
    result: 'Результат',
    correctAnswers: 'правильных ответов',
    bestStreak: 'Лучшая серия: {streak}',
    newRecord: 'Новый рекорд',
    record: 'Рекорд: {score}',
    playAgain: 'Играть ещё',
    chooseTopic: 'Выбрать тему',
    mainMenu: 'Главное меню',
    loadingRoute: 'Собираем маршрут...'
  },
  be: {
    appTitle: 'Вакол свету: квіз',
    appSubtitle: 'Геаграфічны маршрут з 10 пытанняў',
    bestScore: 'Лепшы вынік',
    points: 'ачкоў',
    stops: '10 прыпынкаў',
    play: 'Пачаць',
    randomRoute: 'Выпадковы маршрут',
    orientationTitle: 'Выгляд экрана',
    portraitMode: 'Вертыкальна',
    landscapeMode: 'Гарызантальна',
    topicSelectTitle: 'Выберы тэму',
    roundSubtitle: 'Маршрут з 10 пытанняў',
    back: 'Назад',
    questionProgress: 'Пытанне {current} з {total}',
    score: 'Ачкі: {score}',
    removeTwo: 'Прыбраць',
    secondChance: 'Другі шанец',
    secondChanceUsed: 'Падказка ўжо выкарыстана ў гэтым раўндзе.',
    secondChanceHint: 'З’явіцца пасля няправільнага адказу.',
    oneMoreTry: 'Яшчэ адна спроба',
    correct: 'Правільна! +{points}',
    wrong: 'Няправільна',
    fact: 'Факт: {text}',
    adUnavailable: 'Рэклама недаступная',
    removedTwo: 'Два няправільныя адказы прыбраны',
    removedTwoShort: '2 прыбраны',
    removeTwoTitle: 'Прыбраць 2 адказы',
    removeTwoMessage: 'Паглядзіце рэкламу, каб прыбраць два няправільныя варыянты.',
    removeTwoReward: 'Узнагарода: два няправільныя адказы знікнуць',
    watchAd: 'Глядзець рэкламу',
    cancel: 'Адмена',
    secondChanceTitle: 'Другі шанец',
    secondChanceMessage: 'Паглядзіце рэкламу, каб паспрабаваць яшчэ раз.',
    secondChanceReward: 'Узнагарода: яшчэ адна спроба ў гэтым пытанні',
    secondChanceActive: 'Другі шанец актыўны',
    continue: 'Працягнуць',
    ok: 'Зразумела',
    result: 'Вынік',
    correctAnswers: 'правільных адказаў',
    bestStreak: 'Лепшая серыя: {streak}',
    newRecord: 'Новы рэкорд',
    record: 'Рэкорд: {score}',
    playAgain: 'Яшчэ раз',
    chooseTopic: 'Выбраць тэму',
    mainMenu: 'Галоўнае меню',
    loadingRoute: 'Будуем маршрут...'
  },
  en: {
    appTitle: 'Around the World: Quiz',
    appSubtitle: 'A 10-question geography route',
    bestScore: 'Best score',
    points: 'points',
    stops: '10 stops',
    play: 'Play',
    randomRoute: 'Random route',
    orientationTitle: 'Screen view',
    portraitMode: 'Vertical',
    landscapeMode: 'Horizontal',
    topicSelectTitle: 'Choose a Topic',
    roundSubtitle: '10-question route',
    back: 'Back',
    questionProgress: 'Question {current} of {total}',
    score: 'Score: {score}',
    removeTwo: 'Remove 2',
    secondChance: 'Second chance',
    secondChanceUsed: 'This hint has already been used this round.',
    secondChanceHint: 'Appears after a wrong answer.',
    oneMoreTry: 'One extra try',
    correct: 'Correct! +{points}',
    wrong: 'Incorrect',
    fact: 'Fact: {text}',
    adUnavailable: 'Ad unavailable',
    removedTwo: 'Two wrong answers removed',
    removedTwoShort: '2 removed',
    removeTwoTitle: 'Remove 2 Answers',
    removeTwoMessage: 'Watch an ad to remove two wrong options.',
    removeTwoReward: 'Reward: two wrong answers disappear',
    watchAd: 'Watch ad',
    cancel: 'Cancel',
    secondChanceTitle: 'Second Chance',
    secondChanceMessage: 'Watch an ad to try again.',
    secondChanceReward: 'Reward: one more try on this question',
    secondChanceActive: 'Second chance active',
    continue: 'Continue',
    ok: 'Got it',
    result: 'Result',
    correctAnswers: 'correct answers',
    bestStreak: 'Best streak: {streak}',
    newRecord: 'New record',
    record: 'Record: {score}',
    playAgain: 'Play again',
    chooseTopic: 'Choose topic',
    mainMenu: 'Main menu',
    loadingRoute: 'Planning the route...'
  }
};

const TOPIC_TEXT: Record<TopicId, Record<Language, Pick<Topic, 'title' | 'subtitle'>>> = {
  'world-capitals': {
    ru: { title: 'Столицы мира', subtitle: 'Классический маршрут по столицам' },
    be: { title: 'Сталіцы свету', subtitle: 'Класічны маршрут па сталіцах' },
    en: { title: 'World Capitals', subtitle: 'A classic route through capitals' }
  },
  flags: {
    ru: { title: 'Флаги стран', subtitle: 'Узнай страну по флагу' },
    be: { title: 'Сцягі краін', subtitle: 'Пазнай краіну па сцягу' },
    en: { title: 'Country Flags', subtitle: 'Guess the country by its flag' }
  },
  'country-by-capital': {
    ru: { title: 'Страны по столицам', subtitle: 'От столицы к стране' },
    be: { title: 'Краіны па сталіцах', subtitle: 'Ад сталіцы да краіны' },
    en: { title: 'Countries by Capital', subtitle: 'From capital to country' }
  },
  europe: {
    ru: { title: 'Европа', subtitle: 'Города, страны и ориентиры Европы' },
    be: { title: 'Еўропа', subtitle: 'Гарады, краіны і арыенціры Еўропы' },
    en: { title: 'Europe', subtitle: 'Cities, countries, and landmarks' }
  },
  'random-route': {
    ru: { title: 'Случайный маршрут', subtitle: 'Смешанный тур из всех паков' },
    be: { title: 'Выпадковы маршрут', subtitle: 'Змешаны тур з усіх набораў' },
    en: { title: 'Random Route', subtitle: 'A mixed tour from every pack' }
  }
};

const RANK_TEXT: Record<string, Record<Language, Pick<TravelerRank, 'title' | 'subtitle'>>> = {
  START: {
    ru: { title: 'Новичок', subtitle: 'Первый маршрут открыт' },
    be: { title: 'Навічок', subtitle: 'Першы маршрут адкрыты' },
    en: { title: 'Rookie', subtitle: 'First route unlocked' }
  },
  TOUR: {
    ru: { title: 'Турист', subtitle: 'Уверенно держишь курс' },
    be: { title: 'Турыст', subtitle: 'Упэўнена трымаеш курс' },
    en: { title: 'Tourist', subtitle: 'You keep a steady course' }
  },
  TRAVEL: {
    ru: { title: 'Путешественник', subtitle: 'Хорошо знаешь карту' },
    be: { title: 'Падарожнік', subtitle: 'Добра ведаеш карту' },
    en: { title: 'Traveler', subtitle: 'You know the map well' }
  },
  EXPERT: {
    ru: { title: 'Эксперт', subtitle: 'Почти кругосветка без ошибок' },
    be: { title: 'Эксперт', subtitle: 'Амаль кругасветка без памылак' },
    en: { title: 'Expert', subtitle: 'Almost a perfect world tour' }
  },
  WORLD: {
    ru: { title: 'Знаток мира', subtitle: 'Идеальный маршрут' },
    be: { title: 'Знаўца свету', subtitle: 'Ідэальны маршрут' },
    en: { title: 'World Expert', subtitle: 'A perfect route' }
  }
};

const NAME_TRANSLATIONS: Record<string, { be: string; en: string }> = {
  'Абу-Даби': { be: 'Абу-Дабі', en: 'Abu Dhabi' },
  Абуджа: { be: 'Абуджа', en: 'Abuja' },
  Австралия: { be: 'Аўстралія', en: 'Australia' },
  Австрия: { be: 'Аўстрыя', en: 'Austria' },
  'Аддис-Абеба': { be: 'Адыс-Абеба', en: 'Addis Ababa' },
  Аккра: { be: 'Акра', en: 'Accra' },
  Алжир: { be: 'Алжыр', en: 'Algeria' },
  Амман: { be: 'Аман', en: 'Amman' },
  Амстердам: { be: 'Амстэрдам', en: 'Amsterdam' },
  Анкара: { be: 'Анкара', en: 'Ankara' },
  Аргентина: { be: 'Аргенціна', en: 'Argentina' },
  Астана: { be: 'Астана', en: 'Astana' },
  Афины: { be: 'Афіны', en: 'Athens' },
  Бангкок: { be: 'Бангкок', en: 'Bangkok' },
  Бангладеш: { be: 'Бангладэш', en: 'Bangladesh' },
  Барселона: { be: 'Барселона', en: 'Barcelona' },
  Бейрут: { be: 'Бейрут', en: 'Beirut' },
  Белград: { be: 'Бялград', en: 'Belgrade' },
  Бельгия: { be: 'Бельгія', en: 'Belgium' },
  Берлин: { be: 'Берлін', en: 'Berlin' },
  Берн: { be: 'Берн', en: 'Bern' },
  Богота: { be: 'Багата', en: 'Bogota' },
  Болгария: { be: 'Балгарыя', en: 'Bulgaria' },
  Бразилиа: { be: 'Бразіліа', en: 'Brasilia' },
  Бразилия: { be: 'Бразілія', en: 'Brazil' },
  Братислава: { be: 'Браціслава', en: 'Bratislava' },
  Брашов: { be: 'Брашаў', en: 'Brasov' },
  Брюгге: { be: 'Бруге', en: 'Bruges' },
  Брюссель: { be: 'Брусель', en: 'Brussels' },
  Будапешт: { be: 'Будапешт', en: 'Budapest' },
  Бухарест: { be: 'Бухарэст', en: 'Bucharest' },
  'Буэнос-Айрес': { be: 'Буэнас-Айрэс', en: 'Buenos Aires' },
  Варшава: { be: 'Варшава', en: 'Warsaw' },
  Великобритания: { be: 'Вялікабрытанія', en: 'United Kingdom' },
  Веллингтон: { be: 'Велінгтан', en: 'Wellington' },
  Вена: { be: 'Вена', en: 'Vienna' },
  Венгрия: { be: 'Венгрыя', en: 'Hungary' },
  Вильнюс: { be: 'Вільнюс', en: 'Vilnius' },
  Вьентьян: { be: 'В’енцьян', en: 'Vientiane' },
  Вьетнам: { be: 'В’етнам', en: 'Vietnam' },
  Гана: { be: 'Гана', en: 'Ghana' },
  Гданьск: { be: 'Гданьск', en: 'Gdansk' },
  Германия: { be: 'Германія', en: 'Germany' },
  Гётеборг: { be: 'Гётэборг', en: 'Gothenburg' },
  Греция: { be: 'Грэцыя', en: 'Greece' },
  Дакар: { be: 'Дакар', en: 'Dakar' },
  Дакка: { be: 'Дака', en: 'Dhaka' },
  Дания: { be: 'Данія', en: 'Denmark' },
  Доха: { be: 'Доха', en: 'Doha' },
  Дублин: { be: 'Дублін', en: 'Dublin' },
  Египет: { be: 'Егіпет', en: 'Egypt' },
  Загреб: { be: 'Заграб', en: 'Zagreb' },
  Индия: { be: 'Індыя', en: 'India' },
  Индонезия: { be: 'Інданезія', en: 'Indonesia' },
  Иордания: { be: 'Іарданія', en: 'Jordan' },
  Ирландия: { be: 'Ірландыя', en: 'Ireland' },
  Исламабад: { be: 'Ісламабад', en: 'Islamabad' },
  Исландия: { be: 'Ісландыя', en: 'Iceland' },
  Испания: { be: 'Іспанія', en: 'Spain' },
  Италия: { be: 'Італія', en: 'Italy' },
  Казахстан: { be: 'Казахстан', en: 'Kazakhstan' },
  Каир: { be: 'Каір', en: 'Cairo' },
  Камбоджа: { be: 'Камбоджа', en: 'Cambodia' },
  Канада: { be: 'Канада', en: 'Canada' },
  Канберра: { be: 'Канбера', en: 'Canberra' },
  Кардифф: { be: 'Кардыф', en: 'Cardiff' },
  Катар: { be: 'Катар', en: 'Qatar' },
  Катманду: { be: 'Катманду', en: 'Kathmandu' },
  Кения: { be: 'Кенія', en: 'Kenya' },
  Китай: { be: 'Кітай', en: 'China' },
  Кито: { be: 'Кіта', en: 'Quito' },
  Колумбия: { be: 'Калумбія', en: 'Colombia' },
  Копенгаген: { be: 'Капенгаген', en: 'Copenhagen' },
  Краков: { be: 'Кракаў', en: 'Krakow' },
  'Куала-Лумпур': { be: 'Куала-Лумпур', en: 'Kuala Lumpur' },
  Куба: { be: 'Куба', en: 'Cuba' },
  Лаос: { be: 'Лаос', en: 'Laos' },
  Латвия: { be: 'Латвія', en: 'Latvia' },
  Ливан: { be: 'Ліван', en: 'Lebanon' },
  Лима: { be: 'Ліма', en: 'Lima' },
  Лиссабон: { be: 'Лісабон', en: 'Lisbon' },
  Литва: { be: 'Літва', en: 'Lithuania' },
  Лондон: { be: 'Лондан', en: 'London' },
  Любляна: { be: 'Любляна', en: 'Ljubljana' },
  Мадрид: { be: 'Мадрыд', en: 'Madrid' },
  Малайзия: { be: 'Малайзія', en: 'Malaysia' },
  Мальта: { be: 'Мальта', en: 'Malta' },
  Манила: { be: 'Маніла', en: 'Manila' },
  Марокко: { be: 'Марока', en: 'Morocco' },
  Мексика: { be: 'Мексіка', en: 'Mexico' },
  Мехико: { be: 'Мехіка', en: 'Mexico City' },
  Минск: { be: 'Мінск', en: 'Minsk' },
  Монголия: { be: 'Манголія', en: 'Mongolia' },
  Мьянма: { be: 'М’янма', en: 'Myanmar' },
  Найроби: { be: 'Найробі', en: 'Nairobi' },
  Нейпьидо: { be: 'Нэйп’іда', en: 'Naypyidaw' },
  Непал: { be: 'Непал', en: 'Nepal' },
  Нигерия: { be: 'Нігерыя', en: 'Nigeria' },
  Нидерланды: { be: 'Нідэрланды', en: 'Netherlands' },
  'Новая Зеландия': { be: 'Новая Зеландыя', en: 'New Zealand' },
  Норвегия: { be: 'Нарвегія', en: 'Norway' },
  'Нью-Дели': { be: 'Нью-Дэлі', en: 'New Delhi' },
  ОАЭ: { be: 'ААЭ', en: 'UAE' },
  Осло: { be: 'Осла', en: 'Oslo' },
  Оттава: { be: 'Атава', en: 'Ottawa' },
  Пакистан: { be: 'Пакістан', en: 'Pakistan' },
  Панама: { be: 'Панама', en: 'Panama' },
  Париж: { be: 'Парыж', en: 'Paris' },
  Пекин: { be: 'Пекін', en: 'Beijing' },
  Перу: { be: 'Перу', en: 'Peru' },
  Пномпень: { be: 'Пнампень', en: 'Phnom Penh' },
  Польша: { be: 'Польшча', en: 'Poland' },
  Порту: { be: 'Порту', en: 'Porto' },
  Португалия: { be: 'Партугалія', en: 'Portugal' },
  Прага: { be: 'Прага', en: 'Prague' },
  Претория: { be: 'Прэторыя', en: 'Pretoria' },
  Рабат: { be: 'Рабат', en: 'Rabat' },
  Рейкьявик: { be: 'Рэйк’явік', en: 'Reykjavik' },
  Рига: { be: 'Рыга', en: 'Riga' },
  Рим: { be: 'Рым', en: 'Rome' },
  Румыния: { be: 'Румынія', en: 'Romania' },
  Салоники: { be: 'Салонікі', en: 'Thessaloniki' },
  Сантьяго: { be: 'Сант’яга', en: 'Santiago' },
  'Саудовская Аравия': { be: 'Саудаўская Аравія', en: 'Saudi Arabia' },
  Сенегал: { be: 'Сенегал', en: 'Senegal' },
  Сербия: { be: 'Сербія', en: 'Serbia' },
  Сеул: { be: 'Сеул', en: 'Seoul' },
  Сингапур: { be: 'Сінгапур', en: 'Singapore' },
  Словакия: { be: 'Славакія', en: 'Slovakia' },
  Словения: { be: 'Славенія', en: 'Slovenia' },
  София: { be: 'Сафія', en: 'Sofia' },
  Сплит: { be: 'Спліт', en: 'Split' },
  Стокгольм: { be: 'Стакгольм', en: 'Stockholm' },
  США: { be: 'ЗША', en: 'USA' },
  Таиланд: { be: 'Тайланд', en: 'Thailand' },
  Таллин: { be: 'Талін', en: 'Tallinn' },
  Ташкент: { be: 'Ташкент', en: 'Tashkent' },
  Токио: { be: 'Токіа', en: 'Tokyo' },
  Тунис: { be: 'Туніс', en: 'Tunisia' },
  Турция: { be: 'Турцыя', en: 'Turkey' },
  Узбекистан: { be: 'Узбекістан', en: 'Uzbekistan' },
  'Улан-Батор': { be: 'Улан-Батар', en: 'Ulaanbaatar' },
  Уругвай: { be: 'Уругвай', en: 'Uruguay' },
  Фиджи: { be: 'Фіджы', en: 'Fiji' },
  Филиппины: { be: 'Філіпіны', en: 'Philippines' },
  Финляндия: { be: 'Фінляндыя', en: 'Finland' },
  Франция: { be: 'Францыя', en: 'France' },
  Ханой: { be: 'Ханой', en: 'Hanoi' },
  Хельсинки: { be: 'Хельсінкі', en: 'Helsinki' },
  Хорватия: { be: 'Харватыя', en: 'Croatia' },
  Чехия: { be: 'Чэхія', en: 'Czechia' },
  Чили: { be: 'Чылі', en: 'Chile' },
  Швейцария: { be: 'Швейцарыя', en: 'Switzerland' },
  Швеция: { be: 'Швецыя', en: 'Sweden' },
  Эдинбург: { be: 'Эдынбург', en: 'Edinburgh' },
  'Эр-Рияд': { be: 'Эр-Рыяд', en: 'Riyadh' },
  Эстония: { be: 'Эстонія', en: 'Estonia' },
  Эфиопия: { be: 'Эфіопія', en: 'Ethiopia' },
  ЮАР: { be: 'ПАР', en: 'South Africa' },
  'Южная Корея': { be: 'Паўднёвая Карэя', en: 'South Korea' },
  Япония: { be: 'Японія', en: 'Japan' }
};

const MANUAL_QUESTION_TEXT: Record<string, Record<'be' | 'en', { question: string; explanation: string }>> = {
  'europe-1': {
    be: { question: 'У якой краіне знаходзіцца горад Барселона?', explanation: 'Барселона знаходзіцца ў Іспаніі.' },
    en: { question: 'In which country is Barcelona located?', explanation: 'Barcelona is located in Spain.' }
  },
  'europe-2': {
    be: { question: 'Якая краіна вядомая фіёрдамі і сталіцай Осла?', explanation: 'Осла — сталіца Нарвегіі.' },
    en: { question: 'Which country is known for fjords and the capital Oslo?', explanation: 'Oslo is the capital of Norway.' }
  },
  'europe-3': {
    be: { question: 'Які горад з’яўляецца сталіцай Чэхіі?', explanation: 'Сталіца Чэхіі — Прага.' },
    en: { question: 'Which city is the capital of Czechia?', explanation: 'Prague is the capital of Czechia.' }
  },
  'europe-4': {
    be: { question: 'Якую краіну па форме часта параўноўваюць з ботам?', explanation: 'Італія на карце нагадвае бот.' },
    en: { question: 'Which country is often compared to a boot because of its shape?', explanation: 'Italy looks like a boot on the map.' }
  },
  'europe-5': {
    be: { question: 'У якой краіне знаходзіцца горад Порту?', explanation: 'Порту — буйны горад на поўначы Партугаліі.' },
    en: { question: 'In which country is Porto located?', explanation: 'Porto is a major city in northern Portugal.' }
  },
  'europe-6': {
    be: { question: 'Якая сталіца стаіць на рацэ Дунай: Будапешт ці Мадрыд?', explanation: 'Будапешт размешчаны на Дунаі.' },
    en: { question: 'Which capital stands on the Danube: Budapest or Madrid?', explanation: 'Budapest is located on the Danube.' }
  },
  'europe-7': {
    be: { question: 'Якая краіна мяжуе з Іспаніяй на Пірэнейскім паўвостраве?', explanation: 'Партугалія і Іспанія дзеляць Пірэнейскі паўвостраў.' },
    en: { question: 'Which country borders Spain on the Iberian Peninsula?', explanation: 'Portugal and Spain share the Iberian Peninsula.' }
  },
  'europe-8': {
    be: { question: 'Сталіца якой краіны — Варшава?', explanation: 'Варшава — сталіца Польшчы.' },
    en: { question: 'Warsaw is the capital of which country?', explanation: 'Warsaw is the capital of Poland.' }
  },
  'europe-9': {
    be: { question: 'У якой краіне знаходзіцца горад Бруге?', explanation: 'Бруге знаходзіцца ў Бельгіі.' },
    en: { question: 'In which country is Bruges located?', explanation: 'Bruges is located in Belgium.' }
  },
  'europe-10': {
    be: { question: 'Якая сталіца знаходзіцца ў Ісландыі?', explanation: 'Сталіца Ісландыі — Рэйк’явік.' },
    en: { question: 'Which capital is located in Iceland?', explanation: 'The capital of Iceland is Reykjavik.' }
  },
  'europe-11': {
    be: { question: 'Якая краіна размешчана паўночней: Фінляндыя ці Грэцыя?', explanation: 'Фінляндыя знаходзіцца ў Паўночнай Еўропе.' },
    en: { question: 'Which country is farther north: Finland or Greece?', explanation: 'Finland is located in Northern Europe.' }
  },
  'europe-12': {
    be: { question: 'У якой краіне знаходзіцца горад Гданьск?', explanation: 'Гданьск — польскі горад на Балтыйскім моры.' },
    en: { question: 'In which country is Gdansk located?', explanation: 'Gdansk is a Polish city on the Baltic Sea.' }
  },
  'europe-13': {
    be: { question: 'Які горад з’яўляецца сталіцай Аўстрыі?', explanation: 'Сталіца Аўстрыі — Вена.' },
    en: { question: 'Which city is the capital of Austria?', explanation: 'The capital of Austria is Vienna.' }
  },
  'europe-14': {
    be: { question: 'Краіна з гарадамі Амстэрдам і Ротэрдам — гэта...', explanation: 'Амстэрдам і Ротэрдам знаходзяцца ў Нідэрландах.' },
    en: { question: 'The country with Amsterdam and Rotterdam is...', explanation: 'Amsterdam and Rotterdam are in the Netherlands.' }
  },
  'europe-15': {
    be: { question: 'Якая сталіца належыць Ірландыі?', explanation: 'Сталіца Ірландыі — Дублін.' },
    en: { question: 'Which capital belongs to Ireland?', explanation: 'The capital of Ireland is Dublin.' }
  },
  'europe-16': {
    be: { question: 'У якой краіне знаходзіцца горад Спліт?', explanation: 'Спліт размешчаны на ўзбярэжжы Харватыі.' },
    en: { question: 'In which country is Split located?', explanation: 'Split is located on the coast of Croatia.' }
  },
  'europe-17': {
    be: { question: 'Якая сталіца ў Латвіі?', explanation: 'Рыга — сталіца Латвіі.' },
    en: { question: 'What is the capital of Latvia?', explanation: 'Riga is the capital of Latvia.' }
  },
  'europe-18': {
    be: { question: 'У якой краіне знаходзіцца горад Салонікі?', explanation: 'Салонікі — буйны горад Грэцыі.' },
    en: { question: 'In which country is Thessaloniki located?', explanation: 'Thessaloniki is a major city in Greece.' }
  },
  'europe-19': {
    be: { question: 'Якая краіна мае сталіцу Берн?', explanation: 'Берн — сталіца Швейцарыі.' },
    en: { question: 'Which country has Bern as its capital?', explanation: 'Bern is the capital of Switzerland.' }
  },
  'europe-20': {
    be: { question: 'Які горад з’яўляецца сталіцай Даніі?', explanation: 'Сталіца Даніі — Капенгаген.' },
    en: { question: 'Which city is the capital of Denmark?', explanation: 'The capital of Denmark is Copenhagen.' }
  },
  'europe-21': {
    be: { question: 'У якой краіне знаходзіцца горад Брашаў?', explanation: 'Брашаў знаходзіцца ў Румыніі.' },
    en: { question: 'In which country is Brasov located?', explanation: 'Brasov is located in Romania.' }
  },
  'europe-22': {
    be: { question: 'Якая сталіца ў Літвы?', explanation: 'Сталіца Літвы — Вільнюс.' },
    en: { question: 'What is the capital of Lithuania?', explanation: 'The capital of Lithuania is Vilnius.' }
  },
  'europe-23': {
    be: { question: 'Сталіца якой краіны — Сафія?', explanation: 'Сафія — сталіца Балгарыі.' },
    en: { question: 'Sofia is the capital of which country?', explanation: 'Sofia is the capital of Bulgaria.' }
  },
  'europe-24': {
    be: { question: 'У якой краіне знаходзіцца горад Гётэборг?', explanation: 'Гётэборг знаходзіцца ў Швецыі.' },
    en: { question: 'In which country is Gothenburg located?', explanation: 'Gothenburg is located in Sweden.' }
  },
  'europe-25': {
    be: { question: 'Якая сталіца ў Славакіі?', explanation: 'Сталіца Славакіі — Браціслава.' },
    en: { question: 'What is the capital of Slovakia?', explanation: 'The capital of Slovakia is Bratislava.' }
  },
  'description-1': {
    be: { question: 'Горад з Эйфелевай вежай і набярэжнымі Сены — гэта...', explanation: 'Эйфелева вежа знаходзіцца ў Парыжы.' },
    en: { question: 'The city with the Eiffel Tower and the Seine embankments is...', explanation: 'The Eiffel Tower is in Paris.' }
  },
  'description-2': {
    be: { question: 'Гэтая краіна вядомая кенгуру, Вялікім Бар’ерным рыфам і сталіцай Канбера.', explanation: 'Канбера — сталіца Аўстраліі.' },
    en: { question: 'This country is known for kangaroos, the Great Barrier Reef, and the capital Canberra.', explanation: 'Canberra is the capital of Australia.' }
  },
  'description-3': {
    be: { question: 'Гэтую краіну часта называюць Краінай узыходзячага сонца.', explanation: 'Такую ўстойлівую назву часта выкарыстоўваюць для Японіі.' },
    en: { question: 'This country is often called the Land of the Rising Sun.', explanation: 'This nickname is often used for Japan.' }
  },
  'description-4': {
    be: { question: 'Горад ля падножжа Андаў, сталіца Чылі.', explanation: 'Сант’яга — сталіца Чылі.' },
    en: { question: 'A city at the foot of the Andes, the capital of Chile.', explanation: 'Santiago is the capital of Chile.' }
  },
  'description-5': {
    be: { question: 'Краіна з горадам Рыа-дэ-Жанейра і сталіцай Бразіліа.', explanation: 'Бразіліа — сталіца Бразіліі.' },
    en: { question: 'The country with Rio de Janeiro and the capital Brasilia.', explanation: 'Brasilia is the capital of Brazil.' }
  },
  'description-6': {
    be: { question: 'Каір, Александрыя і даліна Ніла знаходзяцца ў гэтай краіне.', explanation: 'Каір — сталіца Егіпта.' },
    en: { question: 'Cairo, Alexandria, and the Nile Valley are in this country.', explanation: 'Cairo is the capital of Egypt.' }
  },
  'description-7': {
    be: { question: 'Гэтая краіна займае большую частку астравоў Новай Зеландыі.', explanation: 'Велінгтан — сталіца Новай Зеландыі.' },
    en: { question: 'This country occupies most of the islands of New Zealand.', explanation: 'Wellington is the capital of New Zealand.' }
  },
  'description-8': {
    be: { question: 'Горад Мехіка з’яўляецца сталіцай якой краіны?', explanation: 'Мехіка — сталіца Мексікі.' },
    en: { question: 'Mexico City is the capital of which country?', explanation: 'Mexico City is the capital of Mexico.' }
  },
  'description-9': {
    be: { question: 'Краіна з гарадамі Таронта, Манрэаль і сталіцай Атава.', explanation: 'Атава — сталіца Канады.' },
    en: { question: 'The country with Toronto, Montreal, and the capital Ottawa.', explanation: 'Ottawa is the capital of Canada.' }
  },
  'description-10': {
    be: { question: 'Горад Сеул з’яўляецца сталіцай гэтай краіны.', explanation: 'Сеул — сталіца Паўднёвай Карэі.' },
    en: { question: 'Seoul is the capital of this country.', explanation: 'Seoul is the capital of South Korea.' }
  },
  'description-11': {
    be: { question: 'Краіна з гарадамі Мумбаі, Дэлі і сталіцай Нью-Дэлі.', explanation: 'Нью-Дэлі — сталіца Індыі.' },
    en: { question: 'The country with Mumbai, Delhi, and the capital New Delhi.', explanation: 'New Delhi is the capital of India.' }
  },
  'description-12': {
    be: { question: 'Горад Найробі з’яўляецца сталіцай якой краіны?', explanation: 'Найробі — сталіца Кеніі.' },
    en: { question: 'Nairobi is the capital of which country?', explanation: 'Nairobi is the capital of Kenya.' }
  },
  'description-13': {
    be: { question: 'Краіна з гарадамі Касабланка, Фес і сталіцай Рабат.', explanation: 'Рабат — сталіца Марока.' },
    en: { question: 'The country with Casablanca, Fez, and the capital Rabat.', explanation: 'Rabat is the capital of Morocco.' }
  },
  'description-14': {
    be: { question: 'Горад Бангкок з’яўляецца сталіцай гэтай краіны.', explanation: 'Бангкок — сталіца Тайланда.' },
    en: { question: 'Bangkok is the capital of this country.', explanation: 'Bangkok is the capital of Thailand.' }
  },
  'description-15': {
    be: { question: 'Краіна з горадам Буэнас-Айрэс на беразе Ла-Платы.', explanation: 'Буэнас-Айрэс — сталіца Аргенціны.' },
    en: { question: 'The country with Buenos Aires on the shore of the La Plata.', explanation: 'Buenos Aires is the capital of Argentina.' }
  },
  'description-16': {
    be: { question: 'Горад Ханой з’яўляецца сталіцай якой краіны?', explanation: 'Ханой — сталіца В’етнама.' },
    en: { question: 'Hanoi is the capital of which country?', explanation: 'Hanoi is the capital of Vietnam.' }
  },
  'description-17': {
    be: { question: 'Краіна з гарадамі Багата і Медэльін.', explanation: 'Багата — сталіца Калумбіі.' },
    en: { question: 'The country with Bogota and Medellin.', explanation: 'Bogota is the capital of Colombia.' }
  },
  'description-18': {
    be: { question: 'Горад Ліма з’яўляецца сталіцай гэтай краіны.', explanation: 'Ліма — сталіца Перу.' },
    en: { question: 'Lima is the capital of this country.', explanation: 'Lima is the capital of Peru.' }
  },
  'description-19': {
    be: { question: 'Горад Абуджа з’яўляецца сталіцай якой краіны?', explanation: 'Абуджа — сталіца Нігерыі.' },
    en: { question: 'Abuja is the capital of which country?', explanation: 'Abuja is the capital of Nigeria.' }
  },
  'description-20': {
    be: { question: 'Краіна з адміністрацыйнай сталіцай Прэторыя.', explanation: 'Прэторыя — адміністрацыйная сталіца ПАР.' },
    en: { question: 'The country with the administrative capital Pretoria.', explanation: 'Pretoria is the administrative capital of South Africa.' }
  }
};

export interface LocalizedQuestionText {
  question: string;
  answers: string[];
  explanation: string;
}

export function normalizeLanguage(language: string | null | undefined): Language {
  if (language === 'be' || language === 'en' || language === 'ru') {
    return language;
  }

  return 'ru';
}

export function t(language: Language, key: UiKey, params: Record<string, string | number> = {}): string {
  let text = UI[language][key] ?? UI.ru[key];
  Object.entries(params).forEach(([name, value]) => {
    text = text.split(`{${name}}`).join(String(value));
  });
  return text;
}

export function translateName(value: string, language: Language): string {
  if (language === 'ru') {
    return value;
  }

  return NAME_TRANSLATIONS[value]?.[language] ?? value;
}

export function localizeTopic(topic: Topic, language: Language): Topic {
  return {
    ...topic,
    ...(TOPIC_TEXT[topic.id]?.[language] ?? TOPIC_TEXT[topic.id]?.ru)
  };
}

export function localizeRank(rank: TravelerRank, language: Language): TravelerRank {
  return {
    ...rank,
    ...(RANK_TEXT[rank.stamp]?.[language] ?? RANK_TEXT[rank.stamp]?.ru)
  };
}

export function localizeQuestionText(question: Question, language: Language): LocalizedQuestionText {
  if (language === 'ru') {
    return {
      question: question.question,
      answers: question.answers,
      explanation: question.explanation ?? ''
    };
  }

  const manual = MANUAL_QUESTION_TEXT[question.id]?.[language];
  if (manual) {
    return {
      question: manual.question,
      answers: question.answers.map((answer) => translateName(answer, language)),
      explanation: manual.explanation
    };
  }

  const answers = question.answers.map((answer) => translateName(answer, language));
  const correctAnswer = translateName(question.answers[question.correctAnswerIndex], language);
  const routePoint = question.routePoint ? translateName(question.routePoint, language) : correctAnswer;

  if (question.id.startsWith('world-capital-')) {
    const country = extractCountryFromCapitalQuestion(question.question);
    const translatedCountry = translateName(country, language);
    const capitalFact = findCapitalFactByCountry(country);
    return {
      question: language === 'be'
        ? `Якая сталіца ў краіны ${translatedCountry}?`
        : `What is the capital of ${translatedCountry}?`,
      answers,
      explanation: formatCapitalFact(language, country, question.answers[question.correctAnswerIndex], capitalFact?.region)
    };
  }

  if (question.id.startsWith('country-by-capital-')) {
    const country = question.answers[question.correctAnswerIndex];
    const capitalFact = findCapitalFactByCountry(country);
    return {
      question: language === 'be'
        ? `Сталіцай якой краіны з’яўляецца ${routePoint}?`
        : `Which country has ${routePoint} as its capital?`,
      answers,
      explanation: formatCapitalFact(language, country, question.routePoint ?? '', capitalFact?.region)
    };
  }

  if (question.id.startsWith('flag-')) {
    const capitalFact = findCapitalFactByCountry(question.answers[question.correctAnswerIndex]);
    return {
      question: language === 'be'
        ? 'Якой краіне належыць гэты сцяг?'
        : 'Which country does this flag belong to?',
      answers,
      explanation: capitalFact
        ? formatFlagFact(language, capitalFact.country, capitalFact.capital)
        : language === 'be'
          ? `Гэта сцяг краіны ${correctAnswer}.`
          : `This is the flag of ${correctAnswer}.`
    };
  }

  return {
    question: question.question,
    answers,
    explanation: question.explanation ?? ''
  };
}

function extractCountryFromCapitalQuestion(question: string): string {
  const match = question.match(/страны\s+(.+)\?/u);
  return match?.[1] ?? '';
}

function findCapitalFactByCountry(country: string) {
  return CAPITAL_FACTS.find((fact) => fact.country === country);
}

function formatCapitalFact(language: Language, country: string, capital: string, _region: 'world' | 'europe' = 'world'): string {
  const countryName = translateName(country, language);
  const capitalName = translateName(capital, language);

  if (language === 'be') {
    return `Краіна: ${countryName}. Сталіца: ${capitalName}.`;
  }

  if (language === 'en') {
    return `Country: ${countryName}. Capital: ${capitalName}.`;
  }

  return `Страна: ${countryName}. Столица: ${capitalName}.`;
}

function formatFlagFact(language: Language, country: string, capital: string): string {
  const countryName = translateName(country, language);
  const capitalName = translateName(capital, language);

  if (language === 'be') {
    return `Сцяг: ${countryName}. Сталіца: ${capitalName}.`;
  }

  if (language === 'en') {
    return `Flag: ${countryName}. Capital: ${capitalName}.`;
  }

  return `Флаг: ${countryName}. Столица: ${capitalName}.`;
}
