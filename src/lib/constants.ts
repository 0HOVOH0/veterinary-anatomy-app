export const STORAGE_KEYS = {
  quizResults: "vet-review-quiz-results",
  flashcardMastery: "vet-review-flashcard-mastery",
  savedDeck: "vet-review-saved-deck",
  notes: "vet-review-notes"
} as const;

export const CATEGORY_META = {
  heart: {
    label: "Heart",
    labelZh: "心臟",
    color: "bg-vessel-heart",
    light: "bg-rose-50 text-rose-700 border-rose-200"
  },
  artery: {
    label: "Artery",
    labelZh: "動脈",
    color: "bg-vessel-artery",
    light: "bg-red-50 text-red-700 border-red-200"
  },
  vein: {
    label: "Vein",
    labelZh: "靜脈",
    color: "bg-vessel-vein",
    light: "bg-blue-50 text-blue-700 border-blue-200"
  },
  lymph: {
    label: "Lymph",
    labelZh: "淋巴",
    color: "bg-vessel-lymph",
    light: "bg-emerald-50 text-emerald-700 border-emerald-200"
  },
  nerve: {
    label: "Nerve",
    labelZh: "神經",
    color: "bg-vessel-nerve",
    light: "bg-amber-50 text-amber-700 border-amber-200"
  }
} as const;
