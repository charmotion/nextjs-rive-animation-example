"use client";

// Rive draws on a <canvas> in the browser, so every component that calls useRive
// must be a Client Component. Server Components can still render <Mascot />.
import { useEffect } from "react";
import {
  RuntimeLoader,
  useRive,
  useViewModel,
  useViewModelInstance,
  useViewModelInstanceBoolean,
  useViewModelInstanceNumber,
} from "@rive-app/react-canvas";
import { BASE, MOODS, rivUrl, type Character, type Mood } from "../lib";

// Serve the WebAssembly runtime from this app (copied to public/rive by scripts/copy-rive-wasm.mjs)
// instead of unpkg. Optional: delete these lines and Rive loads it from the CDN.
RuntimeLoader.setWasmUrl(`${BASE}/rive/rive.wasm`);

type Props = {
  character?: Character;
  mood: Mood;
  accents?: boolean;
  size?: number;
};

/**
 * Data Binding: the file has a view model "Character" with a number `mood` and a boolean `accents`.
 * The state machine "CharacterViewModelMachine" reads them; we only write the properties.
 * useRive loads its file once: remount with a `key` to switch characters.
 */
export function Mascot({ character = "kiko", mood, accents = true, size = 320 }: Props) {
  const { rive, RiveComponent } = useRive({
    src: rivUrl(character),
    stateMachine: "CharacterViewModelMachine",
    autoplay: true,
  });

  const viewModel = useViewModel(rive, { name: "Character" });
  const instance = useViewModelInstance(viewModel, { useDefault: true, rive });
  const { setValue: setMood } = useViewModelInstanceNumber("mood", instance);
  const { setValue: setAccents } = useViewModelInstanceBoolean("accents", instance);

  useEffect(() => {
    if (instance) setMood(MOODS[mood]);
  }, [instance, mood, setMood]);

  useEffect(() => {
    if (instance) setAccents(accents);
  }, [instance, accents, setAccents]);

  // A fixed size box: the space is reserved during server render, so nothing shifts when the canvas appears.
  return (
    <div style={{ width: size, height: size }}>
      <RiveComponent role="img" aria-label={`${character}, ${mood}`} />
    </div>
  );
}
