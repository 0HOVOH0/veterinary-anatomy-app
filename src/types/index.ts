export type ChapterCategory = "heart" | "artery" | "vein" | "lymph" | "nerve";

export type ChapterTopic = {
  id: string;
  titleZh: string;
  titleEn: string;
  explanation: string;
  keyTerms: string[];
  takeaways: string[];
  examFocus: string[];
};

export type Chapter = {
  id: string;
  titleZh: string;
  titleEn: string;
  category: ChapterCategory;
  summary: string;
  keyTerms: string[];
  importantPoints: string[];
  relatedImages: string[];
  topics: ChapterTopic[];
};

export type FlashcardDifficulty = "easy" | "medium" | "hard";

export type Flashcard = {
  id: string;
  chapterId: string;
  front: string;
  back: string;
  tags: string[];
  difficulty: FlashcardDifficulty;
  mastery: number;
};

export type QuizQuestionType =
  | "single-choice"
  | "multiple-choice"
  | "ordering"
  | "matching"
  | "image-labeling";

export type QuizOption = {
  id: string;
  label: string;
};

export type QuizQuestion = {
  id: string;
  chapterId: string;
  topic: string;
  type: QuizQuestionType;
  question: string;
  options: QuizOption[];
  correctAnswer: string[];
  explanation: string;
  difficulty: FlashcardDifficulty;
  tags: string[];
};

export type AtlasAnnotation = {
  id: string;
  labelZh: string;
  labelEn: string;
  abbreviation: string;
  x: number;
  y: number;
  description: string;
  relatedChapterId: string;
};

export type AtlasImage = {
  id: string;
  title: string;
  chapterId: string;
  imageUrl: string;
  annotations: AtlasAnnotation[];
};

export type QuizResult = {
  questionId: string;
  chapterId: string;
  topic: string;
  isCorrect: boolean;
  selectedAnswer: string[];
  answeredAt: string;
  timeSpent: number;
};

export type UserNote = {
  id: string;
  title: string;
  content: string;
  chapterId: string;
  updatedAt: string;
};

export type ChapterStats = {
  chapterId: string;
  accuracy: number;
  correct: number;
  total: number;
};

export type TopicWeakness = {
  topic: string;
  chapterId: string;
  accuracy: number;
  wrongCount: number;
};

export type MindMapNode = {
  id: string;
  label: string;
  chapterId?: string;
  children?: MindMapNode[];
};
