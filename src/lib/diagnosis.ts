import { chapters } from "@/data/chapters";
import { type ChapterStats, type QuizResult, type TopicWeakness } from "@/types";

export function getChapterStats(results: QuizResult[]): ChapterStats[] {
  return chapters.map((chapter) => {
    const related = results.filter((result) => result.chapterId === chapter.id);
    const correct = related.filter((result) => result.isCorrect).length;
    const total = related.length;

    return {
      chapterId: chapter.id,
      accuracy: total === 0 ? 0 : (correct / total) * 100,
      correct,
      total
    };
  });
}

export function getTopicWeaknesses(results: QuizResult[]): TopicWeakness[] {
  const map = new Map<string, { chapterId: string; total: number; correct: number }>();

  results.forEach((result) => {
    const key = `${result.chapterId}:${result.topic}`;
    const current = map.get(key) ?? { chapterId: result.chapterId, total: 0, correct: 0 };
    current.total += 1;
    current.correct += result.isCorrect ? 1 : 0;
    map.set(key, current);
  });

  return Array.from(map.entries())
    .map(([key, value]) => {
      const [, topic] = key.split(":");
      const accuracy = value.total === 0 ? 0 : (value.correct / value.total) * 100;

      return {
        topic,
        chapterId: value.chapterId,
        accuracy,
        wrongCount: value.total - value.correct
      };
    })
    .sort((a, b) => {
      if (a.accuracy === b.accuracy) {
        return b.wrongCount - a.wrongCount;
      }

      return a.accuracy - b.accuracy;
    });
}

export function getRecommendedChapters(results: QuizResult[]) {
  return getChapterStats(results)
    .filter((stat) => stat.total > 0)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3);
}
