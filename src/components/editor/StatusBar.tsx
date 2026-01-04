'use client';

import { useEditor } from '@/contexts/EditorContext';

export default function StatusBar() {
  const { state } = useEditor();

  const currentDoc = state.documents[state.currentTabId];
  if (!currentDoc) return null;

  const totalWords = Object.values(currentDoc.pages).reduce((acc, page) => {
    return acc + page.content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  }, 0);

  const totalChars = Object.values(currentDoc.pages).reduce((acc, page) => {
    return acc + page.content.replace(/<[^>]*>/g, '').length;
  }, 0);
  
  const lastSaveDisplay = state.lastSaveTime 
    ? `Last save: ${new Date(state.lastSaveTime).toLocaleTimeString()}`
    : 'Not saved';

  return (
    <footer className="bg-card px-4 py-1.5 border-t text-xs text-muted-foreground flex justify-between items-center flex-shrink-0">
      <div className="flex items-center gap-4">
        <span>Words: {totalWords}</span>
        <span>Characters: {totalChars}</span>
      </div>
      <div>
        <span>{lastSaveDisplay}</span>
      </div>
    </footer>
  );
}
