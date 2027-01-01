// Work out which game a picked file belongs to, from its path alone. DLL names
// such as Assembly-CSharp-firstpass.dll repeat across games, so the file name by
// itself doesn't say what you're patching.

export interface GameInfo {
  /** Display name of the game. */
  name: string;
  /** For Unity games, the game's .exe (its icon is the recognizable one). */
  unityExe: string | null;
}

export function identifyGame(path: string): GameInfo {
  const sep = path.includes("\\") ? "\\" : "/";
  const parts = path.split(/[\\/]/);
  const dirs = parts.slice(0, -1);
  const lower = dirs.map((d) => d.toLowerCase());

  // Unity keeps its files under <Game>_Data, next to <Game>.exe.
  let unityName = "";
  let unityExe: string | null = null;
  for (let i = dirs.length - 1; i >= 0; i--) {
    if (dirs[i].length > 5 && lower[i].endsWith("_data")) {
      unityName = dirs[i].slice(0, -5);
      unityExe = [...dirs.slice(0, i), `${unityName}.exe`].join(sep);
      break;
    }
  }

  // Store libraries: Epic Games\<Game> and steamapps\common\<Game>.
  let storeName = "";
  for (let i = 0; i < dirs.length - 1; i++) {
    if (lower[i] === "epic games") storeName = dirs[i + 1];
    else if (lower[i] === "steamapps" && lower[i + 1] === "common") storeName = dirs[i + 2] ?? "";
    if (storeName) break;
  }

  return { name: storeName || unityName || dirs[dirs.length - 1] || parts[parts.length - 1], unityExe };
}
