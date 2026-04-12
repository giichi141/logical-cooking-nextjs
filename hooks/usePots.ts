'use client';
import { useState, useEffect } from 'react';
import { Pot } from '@/lib/types';
import { DEFAULT_POTS } from '@/lib/constants';

const STORAGE_KEY = 'logical-cooking-pots';

function loadPots(): Pot[] {
  if (typeof window === 'undefined') return DEFAULT_POTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_POTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_POTS;
  } catch {
    return DEFAULT_POTS;
  }
}

export function usePots() {
  const [pots, setPots] = useState<Pot[]>(DEFAULT_POTS);

  useEffect(() => {
    setPots(loadPots());
  }, []);

  function savePots(next: Pot[]) {
    setPots(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function addPot(name: string, weight: number) {
    savePots([...pots, { id: crypto.randomUUID(), name, weight }]);
  }

  function removePot(id: string) {
    savePots(pots.filter((p) => p.id !== id));
  }

  return { pots, addPot, removePot };
}
