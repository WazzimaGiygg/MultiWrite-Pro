'use client';

import { createContext, useContext, useReducer, useEffect, type Dispatch, type ReactNode, useRef } from 'react';
import type { EditorState, Document as EditorDocument, Page, EditorAction } from '@/lib/types';
import type React from 'react';

const LOCAL_STORAGE_KEY = 'multiWriteProState';

const defaultContent = `<h1>Welcome to MultiWrite Pro</h1><p>This is an advanced text editor with formatting, multiple tabs, and pages. You can:</p><ul><li>Create multiple tabs for different documents</li><li>Add various pages in each document</li><li>Format text with bold, italic, underline</li><li>Change fonts, colors, and sizes</li><li>Insert lists, tables, links, and images</li><li>Save everything locally in your browser</li><li>Print your documents</li></ul><p>Start editing this text or create a new document!</p>`;

const defaultPage: Page = {
  id: 1,
  title: "Page 1",
  content: defaultContent,
  backgroundColor: "#ffffff",
  order: 1
};

const defaultDoc: EditorDocument = {
  id: 1,
  name: "Document 1",
  author: "",
  created: new Date().toISOString(),
  modified: new Date().toISOString(),
  pages: { 1: defaultPage },
  pageOrder: [1],
  activePage: 1,
};

const initialState: EditorState = {
  documents: { 1: defaultDoc },
  currentTabId: 1,
  nextTabId: 2,
  nextPageId: 2,
  autoSave: false,
  spellCheck: true,
  lastSaveTime: null,
  modalState: {},
  editorRef: null,
};

const EditorContext = createContext<{
  state: EditorState;
  dispatch: Dispatch<EditorAction>;
  exportCurrentDoc: () => void;
  importDocument: (data: any) => void;
} | undefined>(undefined);

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  let newState = { ...state };
  switch (action.type) {
    case 'SET_STATE':
        return { ...state, ...action.payload };

    case 'NEW_DOCUMENT':
        return {
            ...initialState,
            autoSave: state.autoSave,
            spellCheck: state.spellCheck,
        };

    case 'ADD_TAB': {
        const newTabId = state.nextTabId;
        const newPageId = state.nextPageId;
        const newPage: Page = { id: newPageId, title: "New Page", content: "<p>Start writing...</p>", backgroundColor: "#ffffff", order: 1 };
        const newDoc: EditorDocument = {
            id: newTabId, name: `Document ${newTabId}`, author: "", created: new Date().toISOString(), modified: new Date().toISOString(),
            pages: { [newPageId]: newPage }, pageOrder: [newPageId], activePage: newPageId
        };
        newState.documents = { ...state.documents, [newTabId]: newDoc };
        newState.currentTabId = newTabId;
        newState.nextTabId = newTabId + 1;
        newState.nextPageId = newPageId + 1;
        break;
    }
    
    case 'CLOSE_TAB': {
        const { tabId } = action.payload;
        if (Object.keys(state.documents).length <= 1) return state;
        const newDocs = { ...state.documents };
        delete newDocs[tabId];
        newState.documents = newDocs;
        if (state.currentTabId === tabId) {
            newState.currentTabId = parseInt(Object.keys(newDocs)[0]);
        }
        break;
    }
    
    case 'SWITCH_TAB':
        return { ...state, currentTabId: action.payload.tabId };

    case 'UPDATE_DOC_META':
        const currentDoc = state.documents[state.currentTabId];
        if (currentDoc) {
            const updatedDoc = { ...currentDoc, ...action.payload, modified: new Date().toISOString() };
            newState.documents = { ...state.documents, [state.currentTabId]: updatedDoc };
        }
        break;
        
    case 'ADD_PAGE': {
        const currentDoc = state.documents[state.currentTabId];
        if (currentDoc) {
            const newPageId = state.nextPageId;
            const newPage: Page = {
                id: newPageId, title: `Page ${currentDoc.pageOrder.length + 1}`, content: "<p>New page content...</p>", backgroundColor: "#ffffff",
                order: currentDoc.pageOrder.length + 1
            };
            const updatedDoc: EditorDocument = {
                ...currentDoc,
                pages: { ...currentDoc.pages, [newPageId]: newPage },
                pageOrder: [...currentDoc.pageOrder, newPageId],
                activePage: newPageId,
                modified: new Date().toISOString()
            };
            newState.documents = { ...state.documents, [state.currentTabId]: updatedDoc };
            newState.nextPageId = newPageId + 1;
        }
        break;
    }

    case 'DELETE_PAGE': {
        const currentDoc = state.documents[state.currentTabId];
        if (currentDoc && currentDoc.pageOrder.length > 1) {
            const newPages = { ...currentDoc.pages };
            delete newPages[action.payload.pageId];
            const newPageOrder = currentDoc.pageOrder.filter(id => id !== action.payload.pageId);
            const newActivePage = currentDoc.activePage === action.payload.pageId ? newPageOrder[0] : currentDoc.activePage;
            
            const updatedDoc = { ...currentDoc, pages: newPages, pageOrder: newPageOrder, activePage: newActivePage, modified: new Date().toISOString() };
            newState.documents = { ...state.documents, [state.currentTabId]: updatedDoc };
        }
        break;
    }

    case 'SWITCH_PAGE':
        const doc = state.documents[state.currentTabId];
        if(doc) {
            const updatedDoc = { ...doc, activePage: action.payload.pageId };
            newState.documents = { ...state.documents, [state.currentTabId]: updatedDoc };
        }
        break;
        
    case 'UPDATE_PAGE_CONTENT':
        const docToUpdate = state.documents[state.currentTabId];
        if (docToUpdate) {
            const pageToUpdate = docToUpdate.pages[docToUpdate.activePage];
            if (pageToUpdate) {
                const updatedPage = { ...pageToUpdate, content: action.payload.content };
                const updatedDoc = { ...docToUpdate, pages: { ...docToUpdate.pages, [docToUpdate.activePage]: updatedPage }, modified: new Date().toISOString() };
                newState.documents = { ...state.documents, [state.currentTabId]: updatedDoc };
            }
        }
        break;

    case 'UPDATE_PAGE_META':
        const docForPageMeta = state.documents[state.currentTabId];
        if (docForPageMeta) {
            const pageForMeta = docForPageMeta.pages[action.payload.id];
            if (pageForMeta) {
                const updatedPage = { ...pageForMeta, ...action.payload };
                const updatedDoc = { ...docForPageMeta, pages: { ...docForPageMeta.pages, [action.payload.id]: updatedPage }, modified: new Date().toISOString() };
                newState.documents = { ...state.documents, [state.currentTabId]: updatedDoc };
            }
        }
        break;

    case 'TOGGLE_AUTOSAVE':
        return { ...state, autoSave: action.payload };

    case 'TOGGLE_SPELLCHECK':
        return { ...state, spellCheck: action.payload };
        
    case 'SET_MODAL_STATE':
        return { ...state, modalState: { ...state.modalState, ...action.payload } };

    case 'SET_EDITOR_REF':
        return { ...state, editorRef: action.payload };
        
    case 'UPDATE_SAVE_TIME':
        return { ...state, lastSaveTime: new Date().toISOString() };

    case 'ADD_IMPORTED_DOC': {
        const { doc, tabId } = action.payload;
        newState.documents = { ...state.documents, [tabId]: doc };
        newState.currentTabId = tabId;
        newState.nextTabId = Math.max(state.nextTabId, tabId + 1);
        const maxPageId = Math.max(...Object.keys(doc.pages).map(Number));
        newState.nextPageId = Math.max(state.nextPageId, maxPageId + 1);
        break;
    }

    default:
        return state;
  }
  
  if (action.type !== 'SET_STATE' && action.type !== 'UPDATE_SAVE_TIME' && action.type !== 'NEW_DOCUMENT') {
    newState.lastSaveTime = new Date().toISOString();
  }
  return newState;
}

export function EditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  // Load state from local storage on initial mount
  useEffect(() => {
    try {
      const savedState = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedState) {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'SET_STATE', payload: parsedState });
      }
    } catch (error) {
      console.error("Failed to load state from local storage", error);
    }
  }, []);

  // Save state to local storage on change
  useEffect(() => {
    if (state.autoSave) {
        try {
            const stateToSave = { ...state, editorRef: null };
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
        } catch (error) {
            console.error("Failed to save state to local storage", error);
        }
    }
  }, [state]);

  // Auto-save interval
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state.autoSave) {
        interval = setInterval(() => {
            try {
                const stateToSave = { ...state, editorRef: null };
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
                dispatch({ type: 'UPDATE_SAVE_TIME' });
            } catch (error) {
                console.error("Auto-save failed:", error);
            }
        }, 30000);
    }
    return () => clearInterval(interval);
  }, [state.autoSave, state]);


  const exportCurrentDoc = () => {
    const doc = state.documents[state.currentTabId];
    if (!doc) return;

    const dataToExport = { document: doc };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.name}.json`;
    a.click();
    URL.revokeObjectURL(url);
    a.remove();
    
    // Also save to "savedDocuments"
    try {
        const savedDocs = JSON.parse(localStorage.getItem('savedDocuments') || '[]');
        const existingIndex = savedDocs.findIndex((d: any) => d.document.id === doc.id);
        if (existingIndex > -1) {
            savedDocs[existingIndex] = dataToExport;
        } else {
            savedDocs.push(dataToExport);
        }
        localStorage.setItem('savedDocuments', JSON.stringify(savedDocs));
    } catch (e) {
        console.error("Could not update local saved documents", e);
    }
  };

  const importDocument = (data: any) => {
    if (data.document) {
        const docData = data.document;
        const newTabId = state.nextTabId;
        const newDoc: EditorDocument = { ...defaultDoc, ...docData, id: newTabId, name: docData.name || `Document ${newTabId}` };
        
        dispatch({ type: 'ADD_IMPORTED_DOC', payload: { doc: newDoc, tabId: newTabId }});
    }
  }

  return (
    <EditorContext.Provider value={{ state, dispatch, exportCurrentDoc, importDocument }}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const context = useContext(EditorContext);
  if (context === undefined) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
}
