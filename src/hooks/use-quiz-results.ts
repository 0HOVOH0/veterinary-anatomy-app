"use client";

import { STORAGE_KEYS } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { type QuizResult } from "@/types";

export function useQuizResults() {
  const state = useLocalStorage<QuizResult[]>(STORAGE_KEYS.quizResults, []);

  const addResult = (result: QuizResult) => {
    state.setValue((prev) => [result, ...prev].slice(0, 300));
  };

  const clearResults = () => {
    state.setValue([]);
  };

  return {
    ready: state.ready,
    results: state.value,
    addResult,
    clearResults
  };
}
