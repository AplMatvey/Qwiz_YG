export type TopicId =
  | 'world-capitals'
  | 'flags'
  | 'country-by-capital'
  | 'europe'
  | 'random-route';

export interface Topic {
  id: TopicId;
  title: string;
  subtitle: string;
  accent: number;
  icon: string;
}

export const TOPICS: Topic[] = [
  {
    id: 'world-capitals',
    title: 'Столицы мира',
    subtitle: 'Классический маршрут по столицам',
    accent: 0x2f8f83,
    icon: '🏛'
  },
  {
    id: 'flags',
    title: 'Флаги стран',
    subtitle: 'Узнай страну по флагу',
    accent: 0xd85f4f,
    icon: '⚑'
  },
  {
    id: 'country-by-capital',
    title: 'Страны по столицам',
    subtitle: 'От столицы к стране',
    accent: 0x5679d6,
    icon: '⌖'
  },
  {
    id: 'europe',
    title: 'Европа',
    subtitle: 'Города, страны и ориентиры Европы',
    accent: 0x7d65c8,
    icon: '✦'
  },
  {
    id: 'random-route',
    title: 'Случайный маршрут',
    subtitle: 'Смешанный тур из всех паков',
    accent: 0xe0a33a,
    icon: '✈'
  }
];

export function getTopic(topicId: TopicId): Topic {
  return TOPICS.find((topic) => topic.id === topicId) ?? TOPICS[0];
}
