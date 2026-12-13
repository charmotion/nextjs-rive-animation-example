"use client";

// next/dynamic with ssr: false is only allowed inside a Client Component in the App Router.
// The Rive code is split into its own chunk and downloaded when this component renders;
// until then the poster (a still of the same character) holds the space.
import dynamic from "next/dynamic";
import { posterUrl, type Character, type Mood } from "../lib";

const Mascot = dynamic(() => import("./Mascot").then((m) => m.Mascot), {
  ssr: false,
  loading: () => <Poster character="gummo" size={260} />,
});

function Poster({ character, size }: { character: Character; size: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={posterUrl(character)} width={size} height={size} alt="" style={{ display: "block" }} />;
}

export function LazyMascot({ mood = "sleeping" }: { mood?: Mood }) {
  return <Mascot character="gummo" mood={mood} size={260} />;
}
