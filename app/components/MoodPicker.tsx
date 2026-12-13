"use client";

import { useState } from "react";
import { Mascot } from "./Mascot";
import { CHARACTERS, MOOD_NAMES, MOODS, type Character, type Mood } from "../lib";

/** React state picks the character and the mood; Mascot writes the mood into the Rive file. */
export function MoodPicker() {
  const [character, setCharacter] = useState<Character>("kiko");
  const [mood, setMood] = useState<Mood>("wave");
  const [accents, setAccents] = useState(true);

  return (
    <div className="demo">
      <div className="card stage">
        {/* key: a new .riv needs a fresh useRive, so remount on character change */}
        <Mascot key={character} character={character} mood={mood} accents={accents} size={300} />
      </div>
      <div className="card">
        <p className="label">Character</p>
        <div className="row">
          {CHARACTERS.map((c) => (
            <button key={c} aria-pressed={c === character} onClick={() => setCharacter(c)}>
              {c}
            </button>
          ))}
        </div>
        <p className="label">
          <code>mood</code>
        </p>
        <div className="row">
          {MOOD_NAMES.map((m) => (
            <button key={m} aria-pressed={m === mood} onClick={() => setMood(m)}>
              {MOODS[m]} {m}
            </button>
          ))}
        </div>
        <p className="label">
          <code>accents</code>
        </p>
        <div className="row">
          <button aria-pressed={accents} onClick={() => setAccents((a) => !a)}>
            accents: {String(accents)}
          </button>
        </div>
      </div>
    </div>
  );
}
