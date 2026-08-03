import type { Question, QuestionDifficulty } from '../data/questions';
import type { TopicId } from '../data/topics';
import { Randomizer } from './Randomizer';

export interface RoundQuestion extends Question {
  answers: string[];
}

export class QuizManager {
  private readonly questions: Question[];
  private readonly randomizer: Randomizer;
  private roundQuestions: RoundQuestion[] = [];
  private currentIndex = 0;

  constructor(questions: Question[], randomizer = new Randomizer()) {
    this.questions = questions;
    this.randomizer = randomizer;
  }

  startRound(topicId: TopicId, questionCount = 10): void {
    const pool = topicId === 'random-route'
      ? this.questions
      : this.questions.filter((question) => question.topic === topicId);
    const selected = this.selectProgressiveQuestions(pool, questionCount);

    this.roundQuestions = selected.map((question) => this.shuffleQuestionAnswers(question));
    this.currentIndex = 0;
  }

  getCurrentQuestion(): RoundQuestion {
    return this.roundQuestions[this.currentIndex];
  }

  getCurrentIndex(): number {
    return this.currentIndex;
  }

  getTotalQuestions(): number {
    return this.roundQuestions.length;
  }

  hasNextQuestion(): boolean {
    return this.currentIndex < this.roundQuestions.length - 1;
  }

  moveNext(): boolean {
    if (!this.hasNextQuestion()) {
      return false;
    }

    this.currentIndex += 1;
    return true;
  }

  isAnswerCorrect(answer: string): boolean {
    return this.getCorrectAnswer() === answer;
  }

  getCorrectAnswer(): string {
    const question = this.getCurrentQuestion();
    return question.answers[question.correctAnswerIndex];
  }

  getTwoWrongAnswersToHide(): string[] {
    const question = this.getCurrentQuestion();
    const wrongAnswers = question.answers.filter((answer) => answer !== this.getCorrectAnswer());
    return this.randomizer.shuffle(wrongAnswers).slice(0, 2);
  }

  private selectProgressiveQuestions(pool: Question[], questionCount: number): Question[] {
    const fullDifficultyPlan: QuestionDifficulty[] = ['easy', 'easy', 'easy', 'medium', 'medium', 'medium', 'medium', 'hard', 'hard', 'hard'];
    const difficultyPlan = fullDifficultyPlan
      .slice(0, questionCount);
    const unused = new Set(pool);
    const selected: Question[] = [];

    difficultyPlan.forEach((difficulty) => {
      const exactPool = [...unused].filter((question) => question.difficulty === difficulty);
      const fallbackPool = [...unused];
      const source = exactPool.length > 0 ? exactPool : fallbackPool;
      const nextQuestion = this.randomizer.shuffle(source)[0];

      if (nextQuestion) {
        selected.push(nextQuestion);
        unused.delete(nextQuestion);
      }
    });

    if (selected.length < questionCount) {
      selected.push(...this.randomizer.shuffle([...unused]).slice(0, questionCount - selected.length));
    }

    return selected;
  }

  private shuffleQuestionAnswers(question: Question): RoundQuestion {
    const correctAnswer = question.answers[question.correctAnswerIndex];
    const shuffledAnswers = this.randomizer.shuffle(question.answers);

    return {
      ...question,
      answers: shuffledAnswers,
      correctAnswerIndex: shuffledAnswers.indexOf(correctAnswer)
    };
  }
}
