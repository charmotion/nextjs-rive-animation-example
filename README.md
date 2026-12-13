# Next.js Rive animation example

A working **Next.js + Rive** example with the **App Router**: a `"use client"` component that loads a `.riv` file with `useRive` and switches between 10 animations through Data Binding, rendered from a Server Component, lazy loaded with `next/dynamic`, with the Rive WebAssembly file served by the app itself.

**[Live demo](https://charmotion.github.io/nextjs-rive-animation-example/)** · Next.js 16 + React 19 + TypeScript · `@rive-app/react-canvas` 4.43

<img src="docs/screenshot.png" width="640" alt="Next.js demo page: a blue fox Rive character waving, with buttons to switch character and mood">

## Quick answer

```tsx
// app/components/Mascot.tsx
"use client";

import { useEffect } from "react";
import { useRive, useViewModel, useViewModelInstance, useViewModelInstanceNumber } from "@rive-app/react-canvas";

export function Mascot({ mood }: { mood: number }) {
  const { rive, RiveComponent } = useRive({
    src: "/characters/kiko.riv", // a file in public/
    stateMachine: "CharacterViewModelMachine",
    autoplay: true,
  });
  const viewModel = useViewModel(rive, { name: "Character" });
  const instance = useViewModelInstance(viewModel, { useDefault: true, rive });
  const { setValue } = useViewModelInstanceNumber("mood", instance);

  useEffect(() => {
    if (instance) setValue(mood);
  }, [instance, mood, setValue]);

  return (
    <div style={{ width: 320, height: 320 }}>
      <RiveComponent />
    </div>
  );
}
```

```tsx
// app/page.tsx (a Server Component, no "use client")
import { Mascot } from "./components/Mascot";

export default function Page() {
  return <Mascot mood={2} />; // 2 = wave
}
```

## Run it

```bash
git clone https://github.com/charmotion/nextjs-rive-animation-example
cd nextjs-rive-animation-example
npm install
npm run dev
```

## What is in `app/`

| File | Shows |
|---|---|
| [`components/Mascot.tsx`](app/components/Mascot.tsx) | The Client Component: `useRive` + Data Binding hooks, fixed size box, self-hosted WASM |
| [`components/MoodPicker.tsx`](app/components/MoodPicker.tsx) | React state picks the character and mood; `key` remounts on a new `.riv` |
| [`components/LazyMascot.tsx`](app/components/LazyMascot.tsx) | `next/dynamic` with `ssr: false` inside a Client Component, poster while loading |
| [`page.tsx`](app/page.tsx) | A Server Component that renders all of the above with plain props |
| [`lib.ts`](app/lib.ts) | Mood numbers, character list, `public/` URLs with the base path |
| [`../scripts/copy-rive-wasm.mjs`](scripts/copy-rive-wasm.mjs) | Copies `rive.wasm` from `node_modules` to `public/rive/` before `dev` and `build` |

## Questions this repo answers

### How do I use Rive in Next.js with the App Router?

Install `@rive-app/react-canvas`, put the `.riv` file in `public/`, and call `useRive` in a component that starts with `"use client"`. Rive draws on a `<canvas>` in the browser, so the hook cannot run in a Server Component. Your pages and layouts can stay Server Components and simply render that client component.

### Why do I get "window is not defined" or a hooks error?

The file that calls `useRive` is missing `"use client"`, or it is imported into a Server Component that calls the hook itself. Move every Rive hook into one client component (like [`Mascot.tsx`](app/components/Mascot.tsx)) and pass it plain props from the server.

### Do I need `next/dynamic` with `ssr: false`?

No. A `"use client"` component is still rendered on the server once, but `useRive` only creates the Rive instance in the browser, so this repo works without it. Use `dynamic(..., { ssr: false })` when you want the Rive code in its own chunk, for example for a character far down the page. In the App Router that call must sit inside a Client Component, as in [`LazyMascot.tsx`](app/components/LazyMascot.tsx).

### How do I stop the layout from jumping when the animation loads?

Give the canvas a fixed size box (`width` and `height` on a wrapper `div`), so the space is reserved in the server HTML before the canvas draws anything. For an empty box during loading, show a still poster of the same character until Rive is ready.

### Where does the Rive WASM file come from, and can I host it myself?

By default the runtime downloads `rive.wasm` from unpkg. To serve it from your own domain (for a strict Content Security Policy or no third party requests), copy it from `node_modules/@rive-app/canvas/rive.wasm` into `public/` and point the runtime at it before the first `useRive`:

```ts
import { RuntimeLoader } from "@rive-app/react-canvas";
RuntimeLoader.setWasmUrl("/rive/rive.wasm");
```

This repo copies it in `predev` and `prebuild`, so the file always matches the installed runtime version.

### How do I switch to a different .riv file?

`useRive` loads its file once. Remount the component with a `key`:

```tsx
<Mascot key={character} character={character} mood={mood} />
```

### Does it work with `output: "export"` and a `basePath`?

Yes, the live demo is a static export on GitHub Pages under `/nextjs-rive-animation-example`. Files in `public/` do not get the base path automatically when you build a URL string yourself, so [`lib.ts`](app/lib.ts) adds it from `NEXT_PUBLIC_BASE_PATH`. On Vercel or `next start` at a domain root you need none of this.

### Data Binding or `useStateMachineInput`?

Rive recommends Data Binding for new work, and the runtime now warns that state machine inputs are deprecated. These character files also ship `CharacterStateMachine` with a number input `mood` if you need it. The [React example](https://github.com/charmotion/react-rive-state-machine-example) shows both side by side.

## The characters

Kiko, Owly and Gummo come from [free-rive-mascots](https://github.com/charmotion/free-rive-mascots). Every file has the same contract, so you can swap one for another without code changes.

| `mood` | Animation | | `mood` | Animation |
|:---:|---|---|:---:|---|
| 0 | idle | | 5 | loading |
| 1 | happy | | 6 | listening |
| 2 | wave | | 7 | talking |
| 3 | thinking | | 8 | sleeping |
| 4 | sad | | 9 | attention |

- View model `Character`: number `mood`, boolean `accents`
- State machines: `CharacterViewModelMachine` (Data Binding), `CharacterStateMachine` (inputs `mood`, `accents`), `LaunchStateMachine` (plays an intro once, then idles)

## More examples

- [react-rive-state-machine-example](https://github.com/charmotion/react-rive-state-machine-example): Vite + React, Data Binding hooks and `useStateMachineInput`
- [rive-loading-animation](https://github.com/charmotion/rive-loading-animation): a character as a loading animation, loading button and page preloader
- [rive-data-binding-example](https://github.com/charmotion/rive-data-binding-example): Data Binding in plain JavaScript
- [animated-ai-chatbot-avatar](https://github.com/charmotion/animated-ai-chatbot-avatar): a chat avatar that listens, thinks and talks
- [jetpack-compose-rive-example](https://github.com/charmotion/jetpack-compose-rive-example): Android and Jetpack Compose
- [swiftui-mascot-example](https://github.com/charmotion/swiftui-mascot-example): SwiftUI and Xcode
- Rive docs: [React runtime](https://rive.app/docs/runtimes/react/react) and [Data Binding](https://rive.app/docs/runtimes/data-binding)

## License

Code: MIT ([LICENSE](LICENSE)). Characters (`public/characters/*.riv`, `public/posters/*`): CC BY 4.0 ([LICENSE-CHARACTERS](LICENSE-CHARACTERS)). Credit them as "Mascot by Charmotion (charmotion.app)".

---

Want your own character like these? They were made with [Charmotion](https://charmotion.app), which turns one character image into a Rive file with this view model, the state machines, React code and videos. Not affiliated with Rive or Vercel.
