// A Server Component (no "use client"). It can render Client Components such as <Mascot />
// and pass them plain props; the Rive code itself only runs in the browser.
import { Mascot } from "./components/Mascot";
import { MoodPicker } from "./components/MoodPicker";
import { LazyMascot } from "./components/LazyMascot";

export default function Home() {
  return (
    <main>
      <h1>Next.js Rive animation example</h1>
      <p className="lede">
        Rive characters in a Next.js App Router page. The page is a Server Component; the character is a Client
        Component that loads a <code>.riv</code> file and switches between 10 animations through one number,{" "}
        <code>mood</code>.
      </p>

      <h2>Change the animation from React state</h2>
      <MoodPicker />

      <h2>Rendered straight from a Server Component</h2>
      <div className="demo">
        <div className="card stage">
          <Mascot character="owly" mood="happy" size={260} />
        </div>
        <div className="card">
          <p>
            <code>app/page.tsx</code> has no <code>&quot;use client&quot;</code>. It renders{" "}
            <code>{'<Mascot character="owly" mood="happy" />'}</code> and passes plain props. Only{" "}
            <code>Mascot.tsx</code>, which calls <code>useRive</code>, is marked <code>&quot;use client&quot;</code>.
          </p>
          <p>
            The box has a fixed size, so the space is reserved in the server HTML and nothing jumps when the canvas
            starts drawing.
          </p>
        </div>
      </div>

      <h2>Lazy loaded with next/dynamic</h2>
      <div className="demo">
        <div className="card stage">
          <LazyMascot mood="sleeping" />
        </div>
        <div className="card">
          <p>
            <code>LazyMascot.tsx</code> imports the Rive component with <code>{"dynamic(..., { ssr: false })"}</code>, so
            in an app where only this component uses Rive, the Rive JavaScript becomes its own chunk that loads in the
            browser. A still poster holds the space until it is ready. (On this page the other demos already load it.)
          </p>
        </div>
      </div>

      <footer>
        Source on <a href="https://github.com/charmotion/nextjs-rive-animation-example">GitHub</a>. Code MIT,
        characters CC BY 4.0. Characters made with <a href="https://charmotion.app">Charmotion</a>, which turns your own
        character image into a Rive file like these. Not affiliated with Rive or Vercel.
      </footer>
    </main>
  );
}
