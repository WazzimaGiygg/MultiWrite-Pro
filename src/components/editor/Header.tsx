'use client';

import { Button } from '@/components/ui/button';
import { useEditor } from '@/contexts/EditorContext';
import { File, FileText, FolderOpen, Printer, Save } from 'lucide-react';

export default function Header() {
  const { dispatch, exportCurrentDoc } = useEditor();

  const handlePrint = () => {
    dispatch({ type: 'SET_MODAL_STATE', payload: { printPreview: true } });
  }

  const handleNew = () => {
    if (confirm('Are you sure you want to start a new document? This will close all current tabs.')) {
      dispatch({ type: 'NEW_DOCUMENT' });
    }
  };

  return (
    <header className="bg-card p-3 px-4 md:px-6 border-b flex justify-between items-center flex-shrink-0 shadow-sm">
      <div className="flex items-center gap-3">
        <FileText className="w-7 h-7 text-primary" />
        <h1 className="text-xl md:text-2xl font-semibold text-foreground tracking-tight">MultiWrite Pro</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={handleNew}>
          <File className="mr-2" />
          New
        </Button>
        <Button variant="ghost" size="sm" onClick={exportCurrentDoc}>
          <Save className="mr-2" />
          Save
        </Button>
        <Button variant="ghost" size="sm" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { load: true } })}>
          <FolderOpen className="mr-2" />
          Load
        </Button>
        <Button variant="ghost" size="sm" onClick={handlePrint}>
          <Printer className="mr-2" />
          Print
        </Button>
      </div>
    </header>
  );
}
