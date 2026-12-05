# Python Academy (Phase 1 MVP)
React + TypeScript + Vite, CodeMirror 6, Pyodide in a Web Worker. Progress is stored on this device (localStorage) behind `src/lib/store.ts`, so Supabase can replace it later.

Run: `npm install && npm run dev`   Build: `npm run build`   Tests: `npm run build && npx vite preview --port 4173` then `node tests/e2e.mjs` and `node tests/c.mjs` (needs Chrome at /usr/bin/google-chrome).

Sample curriculum is in `src/data/curriculum.ts` and is flagged as sample in the UI. Not deployed. No accounts or keys are used.
