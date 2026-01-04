'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useEditor } from '@/contexts/EditorContext';
import { Download, Printer, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function PropertiesPanel() {
  const { state, dispatch, exportCurrentDoc } = useEditor();
  const [docName, setDocName] = useState('');
  const [docAuthor, setDocAuthor] = useState('');
  const [pageTitle, setPageTitle] = useState('');
  const [pageBgColor, setPageBgColor] = useState('#ffffff');
  
  const currentDoc = state.documents[state.currentTabId];
  const currentPage = currentDoc?.pages[currentDoc.activePage];

  useEffect(() => {
    if (currentDoc) {
      setDocName(currentDoc.name);
      setDocAuthor(currentDoc.author);
    }
    if (currentPage) {
      setPageTitle(currentPage.title);
      setPageBgColor(currentPage.backgroundColor);
    }
  }, [currentDoc, currentPage]);

  const handleDocNameChange = () => {
    dispatch({ type: 'UPDATE_DOC_META', payload: { name: docName } });
  };

  const handleDocAuthorChange = () => {
    dispatch({ type: 'UPDATE_DOC_META', payload: { author: docAuthor } });
  };

  const handlePageTitleChange = () => {
    if (currentPage) {
      dispatch({ type: 'UPDATE_PAGE_META', payload: { id: currentPage.id, title: pageTitle } });
    }
  };
  
  const handlePageBgColorChange = (color: string) => {
    setPageBgColor(color);
    if(currentPage) {
        dispatch({ type: 'UPDATE_PAGE_META', payload: { id: currentPage.id, backgroundColor: color } });
    }
  };

  const wordCount = currentPage?.content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length || 0;
  const charCount = currentPage?.content.replace(/<[^>]*>/g, '').length || 0;

  if (!currentDoc) return (
    <aside className="hidden xl:flex flex-col w-72 bg-card border-l flex-shrink-0 p-4">
      <p>No document selected.</p>
    </aside>
  );

  return (
    <aside className="hidden xl:flex flex-col w-72 bg-card border-l flex-shrink-0">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-lg">Properties</h3>
      </div>
      <div className="flex-grow p-4 space-y-6 overflow-y-auto">
        <div>
          <h4 className="font-semibold mb-2 text-sm">Document</h4>
          <div className="space-y-3">
            <div>
              <Label htmlFor="docName">Name</Label>
              <Input id="docName" value={docName} onChange={(e) => setDocName(e.target.value)} onBlur={handleDocNameChange} />
            </div>
            <div>
              <Label htmlFor="docAuthor">Author</Label>
              <Input id="docAuthor" value={docAuthor} onChange={(e) => setDocAuthor(e.target.value)} onBlur={handleDocAuthorChange} />
            </div>
          </div>
        </div>
        <Separator />
        <div>
          <h4 className="font-semibold mb-2 text-sm">Page</h4>
          <div className="space-y-3">
            <div>
              <Label htmlFor="pageTitle">Title</Label>
              <Input id="pageTitle" value={pageTitle} onChange={(e) => setPageTitle(e.target.value)} onBlur={handlePageTitleChange} />
            </div>
            <div>
              <Label htmlFor="pageBgColor">Background Color</Label>
              <div className="flex items-center gap-2">
                <Input type="color" id="pageBgColor" value={pageBgColor} onChange={(e) => handlePageBgColorChange(e.target.value)} className="w-12 h-10 p-1" />
                <Input type="text" value={pageBgColor} onChange={(e) => handlePageBgColorChange(e.target.value)} className="flex-1"/>
              </div>
            </div>
          </div>
        </div>
        <Separator />
        <div>
          <h4 className="font-semibold mb-2 text-sm">Settings</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="autoSave">Auto-Save</Label>
              <Switch id="autoSave" checked={state.autoSave} onCheckedChange={(checked) => dispatch({ type: 'TOGGLE_AUTOSAVE', payload: checked })} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="spellCheck">Spell Check</Label>
              <Switch id="spellCheck" checked={state.spellCheck} onCheckedChange={(checked) => dispatch({ type: 'TOGGLE_SPELLCHECK', payload: checked })} />
            </div>
          </div>
        </div>
        <Separator />
        <div>
            <h4 className="font-semibold mb-2 text-sm">Statistics</h4>
            <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Page Words:</span> <span>{wordCount}</span></div>
                <div className="flex justify-between"><span>Page Chars:</span> <span>{charCount}</span></div>
            </div>
        </div>
      </div>
      <div className="p-4 border-t space-y-2">
        <Button variant="outline" className="w-full" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { aiSuggestions: true } })}>
          <Sparkles className="mr-2" />
          AI Suggestions
        </Button>
        <Button variant="outline" className="w-full" onClick={exportCurrentDoc}>
          <Download className="mr-2" />
          Export Document
        </Button>
        <Button variant="outline" className="w-full" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { printPreview: true } })}>
          <Printer className="mr-2" />
          Print Document
        </Button>
      </div>
    </aside>
  );
}
