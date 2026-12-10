import { useState, useEffect } from 'react';
import { DraftEditor } from './components/DraftEditor';
import './App.css';

const STORAGE_KEY = 'message-draft';

function loadDraft(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '';
  } catch (error) {
    console.error('Failed to load draft from localStorage:', error);
    return '';
  }
}

function saveDraft(text: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, text);
  } catch (error) {
    console.error('Failed to save draft to localStorage:', error);
  }
}

export function App() {
  // Lazy initialization reads from localStorage once on initial render
  const [text, setText] = useState<string>(() => loadDraft());
  const [showPreview, setShowPreview] = useState<boolean>(false);

  // Sync text changes to localStorage
  useEffect(() => {
    saveDraft(text);
  }, [text]);

  const handleClear = () => {
    setText('');
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleTogglePreview = () => {
    setShowPreview((prev) => !prev);
  };

  return (
      <main className="app">
        <h1>Message Draft</h1>
        <DraftEditor
            text={text}
            charCount={text.length}
            showPreview={showPreview}
            onTextChange={setText}
            onClear={handleClear}
            onTogglePreview={handleTogglePreview}
        />
      </main>
  );
}

export default App;