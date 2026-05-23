"use client";

import { useEffect, useState } from "react";

import { readStorage, writeStorage } from "@/lib/storage";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setValue(readStorage<T>(key, initialValue));
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!ready) {
      return;
    }

    writeStorage(key, value);
  }, [key, ready, value]);

  return { value, setValue, ready };
}
