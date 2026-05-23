"use client";

import { STORAGE_KEYS } from "@/lib/constants";
import { clamp } from "@/lib/utils";
import { useLocalStorage } from "@/hooks/use-local-storage";

type FlashcardMasteryMap = Record<string, number>;

export function useFlashcardStore() {
  const masteryState = useLocalStorage<FlashcardMasteryMap>(
    STORAGE_KEYS.flashcardMastery,
    {}
  );
  const savedDeckState = useLocalStorage<string[]>(STORAGE_KEYS.savedDeck, []);

  const getMastery = (cardId: string, fallback: number) =>
    masteryState.value[cardId] ?? fallback;

  const setMastery = (cardId: string, next: number) => {
    masteryState.setValue((prev) => ({
      ...prev,
      [cardId]: clamp(next, 0, 5)
    }));
  };

  const markKnown = (cardId: string, fallback: number) => {
    setMastery(cardId, getMastery(cardId, fallback) + 1);
  };

  const markUnknown = (cardId: string, fallback: number) => {
    setMastery(cardId, getMastery(cardId, fallback) - 1);
  };

  const saveCards = (cardIds: string[]) => {
    savedDeckState.setValue((prev) => Array.from(new Set([...prev, ...cardIds])));
  };

  const toggleSavedCard = (cardId: string) => {
    savedDeckState.setValue((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  return {
    ready: masteryState.ready && savedDeckState.ready,
    mastery: masteryState.value,
    savedDeck: savedDeckState.value,
    getMastery,
    setMastery,
    markKnown,
    markUnknown,
    saveCards,
    toggleSavedCard
  };
}
