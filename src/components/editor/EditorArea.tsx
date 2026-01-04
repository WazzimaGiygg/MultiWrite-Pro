'use client';

import { useEditor } from '@/contexts/EditorContext';
import { useEffect, useRef } from 'react';
import type React from 'react';

const EditorArea = () => {
  const { state, dispatch } = useEditor();
  const editorRef = useRef<HTMLDivElement>(null);

  const currentDoc = state.documents[state.currentTabId];
  const currentPage = currentDoc?.pages[currentDoc.activePage];
  
  // Update editor ref in context
  useEffect(() => {
    if (editorRef.current) {
      dispatch({ type: 'SET_EDITOR_REF', payload: editorRef });
    }
  }, [dispatch, editorRef]);

  // Handle content update only when page changes to avoid cursor jumps
  useEffect(() => {
    if (currentPage && editorRef.current) {
        if (editorRef.current.innerHTML !== currentPage.content) {
            editorRef.current.innerHTML = currentPage.content;
        }
    }
  }, [currentPage?.id]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const content = e.currentTarget.innerHTML;
    dispatch({ type: 'UPDATE_PAGE_CONTENT', payload: { content }});
  };

  if (!currentPage) {
    return (
      <div className="flex-grow flex items-center justify-center p-6 overflow-y-auto bg-secondary/30">
        <p>Loading document...</p>
      </div>
    );
  }

  return (
    <div className="flex-grow p-4 md:p-6 overflow-y-auto bg-secondary/30">
      <div
        key={currentPage.id}
        ref={editorRef}
        id="editor"
        contentEditable={true}
        spellCheck={state.spellCheck}
        onInput={handleInput}
        className="editor bg-card p-6 md:p-8 rounded-lg min-h-full shadow-inner outline-none focus:ring-2 focus:ring-ring mx-auto max-w-4xl prose dark:prose-invert prose-h1:text-primary prose-h2:text-primary prose-h3:text-primary prose-h4:text-primary"
        style={{ backgroundColor: currentPage.backgroundColor }}
        dangerouslySetInnerHTML={{ __html: currentPage.content }}
      />
    </div>
  );
};

export default EditorArea;
