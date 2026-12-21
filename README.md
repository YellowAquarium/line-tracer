# Line Tracer

Line Tracer is a Windows app that builds real railway lines from OpenStreetMap data into Subway Builder saves (.metro files).

How to use the app, and the full list of changes, is in README.txt (the file shipped with each release).

## About this source

The 1.5.0 source was lost, so this tree was rebuilt from the Line Tracer 1.5.0 exe: the window files (page, window script, style sheet and engine script) were taken out of the exe and laid out readably. The window script and the engine script are the built (compiled) code, formatted for reading; the original Svelte and TypeScript files are not part of it. Changes made for 1.6.0 are marked with "1.6.0" comments.

The two scripts in `tools/` were used for that: `extract_exe_assets.py` pulls the window files out of a Tauri exe, and `extract_exe_icon.py` pulls out its icon.

## Layout

- `frontend/`: the window (`index.html`, `assets/index-RPBPBMlM.js`, the style sheet)
- `engine/engine-core.js`: the tracing engine from 1.5.0, with three small hooks for 1.6.0
- `engine/host.mjs`: runs the engine as its own process, reads the files and talks to the window
- `engine/osm-stream.mjs`: reads Overpass exports a piece at a time
- `engine/save-writer.mjs`: writes .metro saves straight to disk (the same bytes as before)
- `engine/codec.mjs`: the message format between the window and the engine
- `src-tauri/`: the app shell (Rust, Tauri 2)

From 1.6.0 the engine runs in its own Node.js process instead of inside the window, so it is not held to the window's memory cap of about 4 GB. The app sets its memory limit to 80% of the PC's RAM.

## Building

Built from Linux for Windows:

```
npm install
npm run build:engine
cd src-tauri
cargo build --release --target x86_64-pc-windows-gnu
```

The Windows build needs mingw-w64 and the `x86_64-pc-windows-gnu` Rust target.

Then put together one folder with:

- `Line Tracer.exe`: `src-tauri/target/x86_64-pc-windows-gnu/release/line-tracer.exe`, renamed
- `WebView2Loader.dll`: from the same folder
- `engine/engine.mjs`: from `dist-engine/`
- `engine/node.exe`: from the official Node.js 22 Windows x64 zip (nodejs.org), with its licence as `engine/node-LICENSE.txt`
- `README.txt`
