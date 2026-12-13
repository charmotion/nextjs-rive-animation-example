// Copies the Rive WebAssembly runtime into public/ so the app serves it itself
// instead of fetching it from unpkg. Runs before `dev` and `build` (see package.json).
// The file comes from node_modules, so it always matches the installed runtime version.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const canvasDir = dirname(require.resolve("@rive-app/canvas/package.json"));
mkdirSync("public/rive", { recursive: true });
copyFileSync(join(canvasDir, "rive.wasm"), "public/rive/rive.wasm");
console.log("copied rive.wasm to public/rive/");
