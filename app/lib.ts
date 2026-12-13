/** The mood numbers every character in this repo understands (view model property and state machine input `mood`). */
export const MOODS = {
  idle: 0,
  happy: 1,
  wave: 2,
  thinking: 3,
  sad: 4,
  loading: 5,
  listening: 6,
  talking: 7,
  sleeping: 8,
  attention: 9,
} as const;

export type Mood = keyof typeof MOODS;
export const MOOD_NAMES = Object.keys(MOODS) as Mood[];

export const CHARACTERS = ["kiko", "owly", "gummo"] as const;
export type Character = (typeof CHARACTERS)[number];

/** Prefix for files in public/. Empty in a normal app, the repo name on GitHub Pages. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const rivUrl = (character: Character) => `${BASE}/characters/${character}.riv`;
export const posterUrl = (character: Character) => `${BASE}/posters/${character}_idle.webp`;
