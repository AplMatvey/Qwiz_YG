export interface ScoreSnapshot {
  correctAnswers: number;
  totalAnswered: number;
  score: number;
  bestStreak: number;
}

export class ScoreManager {
  private correctAnswers = 0;
  private totalAnswered = 0;
  private score = 0;
  private streak = 0;
  private bestStreak = 0;

  reset(): void {
    this.correctAnswers = 0;
    this.totalAnswered = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
  }

  recordCorrect(secondChance = false): number {
    this.totalAnswered += 1;
    this.correctAnswers += 1;
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);

    const basePoints = secondChance ? 50 : 100;
    const streakBonus = secondChance ? 0 : Math.min(50, (this.streak - 1) * 10);
    const gained = basePoints + streakBonus;
    this.score += gained;

    return gained;
  }

  recordWrong(): void {
    this.totalAnswered += 1;
    this.streak = 0;
  }

  getSnapshot(): ScoreSnapshot {
    return {
      correctAnswers: this.correctAnswers,
      totalAnswered: this.totalAnswered,
      score: this.score,
      bestStreak: this.bestStreak
    };
  }
}
