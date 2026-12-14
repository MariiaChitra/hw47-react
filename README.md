# HW47 — Message Draft with Autosave

A lightweight React + TypeScript application for writing message drafts with automatic saving to `localStorage`.

## Installation & Running

1. Clone the repository and navigate into the project folder:
   ```bash
   git clone <your-repo-url>
   cd message-draft

2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production (with TypeScript type checking):
   ```bash
   npm run build
   ```
   
## Answers to Questions

1. **Why would the text disappear after refreshing the page if stored only in `useState`?**
   `useState` keeps data only in the browser tab's working memory (RAM). When the page reloads, the JavaScript environment resets and all in-memory state is lost.

2. **What does `useEffect` do in your application?**
   `useEffect` synchronizes React state with the browser's `localStorage`. Whenever `text` changes, it calls `saveDraft(text)` to persist the latest draft.

3. **Why does the text need to be included in the effect's dependencies?**
   Including `[text]` in the dependency array tells React to run the effect every time `text` updates. Without it, the effect would only run once on initial mount and would not save subsequent edits.

4. **Why must the saved draft be read when creating the initial state?**
   If state starts as an empty string (`useState('')`), `useEffect` will run right after the first render and overwrite the saved draft in `localStorage` with `""`. Reading `loadDraft()` inside `useState(() => loadDraft())` loads the saved text before any effects execute.

5. **Will the draft be available on another computer? Why?**
   No. `localStorage` is scoped to a single browser profile on a single device and does not sync across computers or servers.

6. **Optional: Should the effect that saves the text depend on the preview visibility state?**
   No. `showPreview` only controls whether the preview panel is displayed and does not alter the draft text. Keeping it out of the dependency array prevents unnecessary writes to `localStorage` when toggling the preview.

## How Autosaving Was Tested

1. Typed `Hello! I wanted to confirm the time of our meeting.` into the editor and verified that the character counter updated dynamically.
2. Refreshed the page (`F5` / `Cmd+R`) and confirmed the text remained in the field.
3. Added several more words, refreshed again, and confirmed the newest version was restored.
4. Clicked **Clear draft**, refreshed the page, and verified that the textarea stayed empty and the previous draft did not reappear.
