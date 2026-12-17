// Windows-only workaround, run after `npm install`.
//
// On machines where Windows Application Control (e.g. Smart App Control) blocks Next's native
// compiler (next-swc.win32-x64-msvc.node), Next falls back to its WebAssembly compiler. Next 16.5
// cannot import the installed @next/swc-wasm-nodejs package by name on Windows, but it does look in
// node_modules/next/wasm/. This copies the installed package there so the fallback works offline.
// It is harmless where the native compiler loads. Use the *:webpack scripts on such machines,
// because Turbopack needs the native compiler.
import { cpSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

if (process.platform === "win32") {
  const require = createRequire(import.meta.url);
  try {
    const from = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
    const to = join(dirname(require.resolve("next/package.json")), "wasm", "@next", "swc-wasm-nodejs");
    if (!existsSync(join(to, "wasm.js"))) {
      cpSync(from, to, { recursive: true });
      console.log("Linked @next/swc-wasm-nodejs for the Windows WebAssembly fallback.");
    }
  } catch (err) {
    console.warn("Skipped linking the SWC WebAssembly fallback:", err.message);
  }
}
