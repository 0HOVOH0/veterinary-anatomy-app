import { atlasImages } from "@/data/atlas";
import { chapters } from "@/data/chapters";
import { flashcards } from "@/data/flashcards";
import { quizQuestions } from "@/data/quiz";

export const chapterMap = Object.fromEntries(chapters.map((chapter) => [chapter.id, chapter]));
export const atlasMap = Object.fromEntries(atlasImages.map((image) => [image.id, image]));

export function getChapterCards(chapterId: string) {
  return flashcards.filter((card) => card.chapterId === chapterId);
}

export function getChapterQuestions(chapterId: string) {
  return quizQuestions.filter((question) => question.chapterId === chapterId);
}
