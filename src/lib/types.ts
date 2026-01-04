import type React from 'react';

export interface Page {
  id: number;
  title: string;
  content: string;
  backgroundColor: string;
  order: number;
}

export interface Document {
  id: number;
  name: string;
  author: string;
  created: string;
  modified: string;
  pages: { [pageId: number]: Page };
  pageOrder: number[];
  activePage: number;
}

export interface ModalState {
  link?: boolean;
  image?: boolean;
  table?: boolean;
  load?: boolean;
  printPreview?: boolean;
  aiSuggestions?: boolean;
}

export interface EditorState {
  documents: { [docId: number]: Document };
  currentTabId: number;
  nextTabId: number;
  nextPageId: number;
  autoSave: boolean;
  spellCheck: boolean;
  lastSaveTime: string | null;
  modalState: ModalState;
  editorRef: React.RefObject<HTMLDivElement> | null;
}

export type EditorAction =
  | { type: 'SET_STATE'; payload: Partial<EditorState> }
  | { type: 'NEW_DOCUMENT' }
  | { type: 'ADD_TAB' }
  | { type: 'CLOSE_TAB'; payload: { tabId: number } }
  | { type: 'SWITCH_TAB'; payload: { tabId: number } }
  | { type: 'UPDATE_DOC_META'; payload: Partial<Pick<Document, 'name' | 'author'>> }
  | { type: 'ADD_PAGE' }
  | { type: 'DELETE_PAGE'; payload: { pageId: number } }
  | { type: 'SWITCH_PAGE'; payload: { pageId: number } }
  | { type: 'UPDATE_PAGE_CONTENT'; payload: { content: string } }
  | { type: 'UPDATE_PAGE_META'; payload: Partial<Page> & { id: number } }
  | { type: 'TOGGLE_AUTOSAVE'; payload: boolean }
  | { type: 'TOGGLE_SPELLCHECK'; payload: boolean }
  | { type: 'SET_MODAL_STATE'; payload: Partial<ModalState> }
  | { type: 'SET_EDITOR_REF'; payload: React.RefObject<HTMLDivElement> }
  | { type: 'ADD_IMPORTED_DOC', payload: { doc: Document, tabId: number } }
  | { type: 'UPDATE_SAVE_TIME' };
