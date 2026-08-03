export interface TravelerRank {
  title: string;
  subtitle: string;
  color: number;
  stamp: string;
}

export function getTravelerRank(correctAnswers: number): TravelerRank {
  if (correctAnswers <= 3) {
    return {
      title: 'Новичок',
      subtitle: 'Первый маршрут открыт',
      color: 0xd85f4f,
      stamp: 'START'
    };
  }

  if (correctAnswers <= 6) {
    return {
      title: 'Турист',
      subtitle: 'Уверенно держишь курс',
      color: 0xe0a33a,
      stamp: 'TOUR'
    };
  }

  if (correctAnswers <= 8) {
    return {
      title: 'Путешественник',
      subtitle: 'Хорошо знаешь карту',
      color: 0x2f8f83,
      stamp: 'TRAVEL'
    };
  }

  if (correctAnswers === 9) {
    return {
      title: 'Эксперт',
      subtitle: 'Почти кругосветка без ошибок',
      color: 0x5679d6,
      stamp: 'EXPERT'
    };
  }

  return {
    title: 'Знаток мира',
    subtitle: 'Идеальный маршрут',
    color: 0x7d65c8,
    stamp: 'WORLD'
  };
}
