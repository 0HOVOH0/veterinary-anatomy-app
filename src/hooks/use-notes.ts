"use client";

import { STORAGE_KEYS } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { type UserNote } from "@/types";

export function useNotes() {
  const state = useLocalStorage<UserNote[]>(STORAGE_KEYS.notes, []);

  const saveNote = (note: UserNote) => {
    state.setValue((prev) => {
      const exists = prev.some((item) => item.id === note.id);

      if (exists) {
        return prev.map((item) => (item.id === note.id ? note : item));
      }

      return [note, ...prev];
    });
  };

  const deleteNote = (noteId: string) => {
    state.setValue((prev) => prev.filter((item) => item.id !== noteId));
  };

  return {
    ready: state.ready,
    notes: state.value,
    saveNote,
    deleteNote
  };
}
