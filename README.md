<p align="center">
  <img src="branding/social-preview.png" alt="Bar None — Ultrawide Black Bar Remover" width="100%">
</p>

## Download

[![Latest release](https://img.shields.io/github/v/release/TrueEddie/bar-none-ultrawide-fixer?label=latest&color=brightgreen)](https://github.com/TrueEddie/bar-none-ultrawide-fixer/releases/latest)
[![Total downloads](https://img.shields.io/github/downloads/TrueEddie/bar-none-ultrawide-fixer/total?label=downloads&color=blue&cacheSeconds=3600&v=2)](https://github.com/TrueEddie/bar-none-ultrawide-fixer/releases)

**[⬇️ Download the latest version](https://github.com/TrueEddie/bar-none-ultrawide-fixer/releases/latest)** from the latest release. No installer; just run it.

- **Windows:** grab `bar-none.exe`.

> **Windows SmartScreen warning** — Because `bar-none.exe` isn't code-signed, the first
> time you run it Windows may show **"Windows protected your PC."** Click **More info**,
> then **Run anyway** to launch it. (Code signing requires a paid certificate)

- **Linux (beta):** grab the `…-beta.AppImage` (`chmod +x` it, then run) or the `…-beta.deb`. _Untested/experimental — if you encounter any problems, please open an issue._ For Proton/Wine games, point Bar None at the Windows `.exe` inside the game's prefix.

If you find Bar None useful, you can support development:

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/TrueEddie)

---

# Bar None — Ultrawide Black Bar Remover

A tiny Windows desktop app that removes the **black bars** that many games show on
ultrawide / super-ultrawide monitors.

Lots of games hardcode a **16:9** aspect ratio, sometimes only for cutscenes and sometimes
for the whole game. On a 21:9 or 32:9 display that leaves black bars at the sides, or on
all four sides when a 16:9 frame is letterboxed inside an ultrawide one. The community fix
is to open the game file that holds the value (usually the `.exe`, sometimes a `.dll`) in a
hex editor and replace the 4 bytes that encode `16:9` with the 4 bytes for your monitor's
aspect ratio. **Bar None automates exactly that** — pick the file, pick your resolution,
click Patch. It always makes a backup first.

> ⚠️ Editing a game's files can violate its terms of service and may trip anti-cheat
> systems in multiplayer games. Use it on single-player games, at your own risk. A
> timestamped backup is always created so you can restore the original.

## Before & after

The same _007 First Light_ cutscene on an ultrawide display. Before, it's locked to
16:9 with black bars on all four sides; after patching with Bar None, it fills the screen.

**Before** — black bars boxing in the cutscene:

![Before: 007 First Light cutscene with black bars on all four sides](screenshots/before-bar-none.jpg)

**After** — patched to the monitor's aspect ratio, no bars:

![After: the same cutscene filling the full ultrawide screen](screenshots/after-bar-none.jpg)

---

## Example: a whole-game fix (Inside)

Some games are locked to 16:9 throughout, not only in cutscenes. _Inside_ is one, and the
value is in a DLL rather than the `.exe` (on the Epic Games version, at least).

**Before** — bars down both sides during gameplay:

![Before: Inside gameplay with black bars at both sides](screenshots/inside-before.jpg)

**After** — the same scene filling the screen:

![After: the same Inside scene filling the full ultrawide screen](screenshots/inside-after.jpg)

1. Close the game.
2. In Bar None, pick `Inside\INSIDE_Data\Managed\Assembly-CSharp-firstpass.dll`.
3. Set your monitor's resolution.
4. Click **Patch File**. The dialog should show **6 matches**.

These steps were tested on the Epic Games version at 5120×2160, where patching `INSIDE.exe`
does not work. The Steam version is untested; community guides for it patch `INSIDE.exe`, so
try that first there.

---

## How it works

The bytes a game stores for its aspect ratio are just the ratio as an IEEE-754
little-endian **float32**:

| Aspect                                 | Value   | Bytes         |
| -------------------------------------- | ------- | ------------- |
| 16:9 (the default most games hardcode) | 1.77778 | `39 8E E3 3F` |
| 2560×1080 / 5120×2160 (21:9)           | 2.37037 | `26 B4 17 40` |
| 3440×1440 (21:9)                       | 2.38889 | `8E E3 18 40` |
| 3840×1080 (32:9)                       | 3.55556 | `39 8E 63 40` |

Bar None searches the file for the 16:9 bytes and replaces **every** occurrence with the
bytes for your target ratio. Because both patterns are exactly 4 bytes, the replacement is
in place — **the file size never changes and no offsets shift**, which is what makes this
safe.

---

## Using the app

1. **Launch `bar-none.exe`.** No installation required.
2. **Search** — click to pick the game's `.exe` or `.dll`, or drag it onto the window. Bar
   None shows which game it belongs to, worked out from the folder it's in. The dropdown
   next to it lists your **last 5 files** for quick re-selection.
3. **Target resolution** — type your monitor's `width × height` (e.g. `3440 × 1440`). The
   app computes the target aspect bytes live and shows them as the **→ to** value.
4. **From bytes** — shown as a tag, defaulting to `39 8E E3 3F` (16:9), which almost every
   affected game uses. **Click the tag** to edit it inline for the rare game whose default
   differs; the ↺ button resets it back to 16:9. The chosen "from" bytes are remembered
   per file.
5. **Patch File** — the confirmation dialog shows the file, search/replace bytes,
   and **how many matches were found** in the file, color-coded so you can spot an unusually
   high count (possible coincidental matches) before writing. If nothing matches, it tells
   you there instead of patching. Review and confirm.
6. You'll see **"Replaced N occurrence(s)"** and the path of the backup that was created.

Then launch the game and enjoy the full screen.

The hamburger menu (top-left) holds a **light/dark theme** toggle, **Reset saved data**
(clears recents and restores defaults — see below), and **About**.

### Backups & restoring

A backup is **always** made automatically, right before patching, named:

```
<file>.YYYYMMDD-HHMMSS.bak
```

It's saved next to the patched file. The timestamp keeps earlier backups from being
overwritten. When a backup exists for the selected file, a **Restore** button appears in the
app — one click rolls the file back to its most recent backup. (You can also undo manually
by renaming the `.bak` back to the original name, or re-verifying the game files through
Steam/Epic.)

### Saved data

Bar None remembers your theme, target resolution, "from" bytes, and the last 5
files in a small `settings.json` in your Windows app-config folder. **Reset saved
data** in the menu clears all of it and returns the app to its first-run state (your theme
choice is kept).

### If it says "pattern not found"

That means the 16:9 bytes weren't in the file — usually because the game is **already
patched**, or it uses a different default value. Nothing is written and no backup is made
in that case.

---

## Building from source

### Prerequisites

- [Node.js](https://nodejs.org/) (npm)
- [Rust toolchain](https://www.rust-lang.org/tools/install) (`rustup`, MSVC)
- Windows: the MSVC C++ build tools and the WebView2 runtime (preinstalled on Windows 11)

See the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for details.

### Commands

```sh
npm install

# Run in development (hot-reloads the UI)
npm run tauri dev

# Build the portable exe -> src-tauri/target/release/bar-none.exe
npm run tauri build
```

The portable `bar-none.exe` is the only artifact needed to share the app. Installer
bundles (`.msi` / NSIS) are disabled by default; re-enable them by setting
`bundle.active` to `true` in `src-tauri/tauri.conf.json`.

---

## Contributing

`main` is protected — direct pushes are blocked and changes land via pull request. Work on
a branch and open a PR:

```sh
git switch -c my-change
# ...commit your work on the branch...
git push -u origin my-change
gh pr create --fill
gh pr merge --merge   # self-merge once you're happy
```

---

## Tech stack

- **[Tauri](https://tauri.app/) v2** — desktop shell; all file I/O (read, backup, write)
  runs in the Rust backend ([`src-tauri/src/lib.rs`](src-tauri/src/lib.rs)).
- **[Vue 3](https://vuejs.org/)** + **[Pinia](https://pinia.vuejs.org/)** — UI and state.
- **[PrimeVue](https://primevue.org/)** + **[Tailwind CSS](https://tailwindcss.com/) v4** —
  components and styling.

The core patch logic and a timestamped-backup end-to-end test live in
[`src-tauri/src/lib.rs`](src-tauri/src/lib.rs); run them with `cargo test --lib` from
`src-tauri/`. Run the frontend tests with `npm test` (Node 22.18 or newer).

---

## License

Bar None is **source-available** and **free for noncommercial use** under the
[PolyForm Noncommercial License 1.0.0](LICENSE). You're welcome to use, modify, and share
it for personal, hobby, educational, and other noncommercial purposes. **Commercial use is
not permitted.** This is not an OSI "open source" license. See [`LICENSE`](LICENSE) for the
full terms.

Copyright (c) 2026 Eddie Cosme.
