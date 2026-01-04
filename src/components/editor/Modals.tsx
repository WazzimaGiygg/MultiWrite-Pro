'use client';

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEditor } from "@/contexts/EditorContext";
import { useEditorCommands } from "@/hooks/use-editor-commands";
import { contextualWritingAssistant } from "@/ai/flows/contextual-writing-assistant";
import { useState, useEffect } from "react";
import { ScrollArea } from "../ui/scroll-area";
import type { Document as EditorDocument } from "@/lib/types";

export function Modals() {
  return (
    <>
      <LinkModal />
      <ImageModal />
      <TableModal />
      <LoadModal />
      <PrintPreviewModal />
      <AiSuggestionsModal />
    </>
  );
}

function LinkModal() {
  const { state, dispatch } = useEditor();
  const { insertLink } = useEditorCommands();
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');

  const handleInsert = () => {
    insertLink(url, text);
    dispatch({ type: 'SET_MODAL_STATE', payload: { link: false } });
    setUrl('');
    setText('');
  };

  return (
    <Dialog open={state.modalState.link} onOpenChange={(open) => dispatch({ type: 'SET_MODAL_STATE', payload: { link: open } })}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Insert Link</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="link-url" className="text-right">URL</Label>
            <Input id="link-url" value={url} onChange={(e) => setUrl(e.target.value)} className="col-span-3" placeholder="https://example.com" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="link-text" className="text-right">Text</Label>
            <Input id="link-text" value={text} onChange={(e) => setText(e.target.value)} className="col-span-3" placeholder="Text to display" />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { link: false } })}>Cancel</Button>
          <Button type="submit" onClick={handleInsert}>Insert</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ImageModal() {
  const { state, dispatch } = useEditor();
  const { insertImage } = useEditorCommands();
  const [url, setUrl] = useState('');
  const [alt, setAlt] = useState('');
  const [width, setWidth] = useState('');

  const handleInsert = () => {
    insertImage(url, alt, width);
    dispatch({ type: 'SET_MODAL_STATE', payload: { image: false } });
    setUrl(''); setAlt(''); setWidth('');
  };

  return (
    <Dialog open={state.modalState.image} onOpenChange={(open) => dispatch({ type: 'SET_MODAL_STATE', payload: { image: open } })}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Insert Image</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="img-url" className="text-right">URL</Label>
            <Input id="img-url" value={url} onChange={(e) => setUrl(e.target.value)} className="col-span-3" placeholder="https://example.com/image.jpg" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="img-alt" className="text-right">Alt Text</Label>
            <Input id="img-alt" value={alt} onChange={(e) => setAlt(e.target.value)} className="col-span-3" placeholder="Image description" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="img-width" className="text-right">Width (px)</Label>
            <Input id="img-width" type="number" value={width} onChange={(e) => setWidth(e.target.value)} className="col-span-3" placeholder="e.g., 500" />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { image: false } })}>Cancel</Button>
          <Button type="submit" onClick={handleInsert}>Insert</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TableModal() {
    const { state, dispatch } = useEditor();
    const { insertTable } = useEditorCommands();
    const [rows, setRows] = useState(3);
    const [cols, setCols] = useState(3);
  
    const handleInsert = () => {
      insertTable(rows, cols);
      dispatch({ type: 'SET_MODAL_STATE', payload: { table: false } });
    };
  
    return (
      <Dialog open={state.modalState.table} onOpenChange={(open) => dispatch({ type: 'SET_MODAL_STATE', payload: { table: open } })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Insert Table</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="table-rows" className="text-right">Rows</Label>
              <Input id="table-rows" type="number" value={rows} onChange={(e) => setRows(parseInt(e.target.value, 10))} className="col-span-3" min="1" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="table-cols" className="text-right">Columns</Label>
              <Input id="table-cols" type="number" value={cols} onChange={(e) => setCols(parseInt(e.target.value, 10))} className="col-span-3" min="1" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { table: false } })}>Cancel</Button>
            <Button type="submit" onClick={handleInsert}>Insert</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
}
  

function LoadModal() {
  const { state, dispatch, importDocument } = useEditor();
  const [savedDocs, setSavedDocs] = useState<{document: EditorDocument}[]>([]);

  useEffect(() => {
    if (state.modalState.load) {
        try {
            const docs = JSON.parse(localStorage.getItem('savedDocuments') || '[]');
            setSavedDocs(docs);
        } catch (error) {
            console.error("Failed to load saved documents:", error);
            setSavedDocs([]);
        }
    }
  }, [state.modalState.load]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        importDocument(data);
        dispatch({ type: 'SET_MODAL_STATE', payload: { load: false } });
      } catch (error) {
        alert("Failed to parse JSON file.");
        console.error(error);
      }
    };
    reader.readAsText(file);
  };
  
  const handleLoadSaved = (doc: {document: EditorDocument}) => {
    importDocument(doc);
    dispatch({ type: 'SET_MODAL_STATE', payload: { load: false } });
  }

  return (
    <Dialog open={state.modalState.load} onOpenChange={(open) => dispatch({ type: 'SET_MODAL_STATE', payload: { load: open } })}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Load Document</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div>
            <Label htmlFor="load-file">Load from file</Label>
            <Input id="load-file" type="file" accept=".json" onChange={handleFileChange} className="mt-2"/>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or
              </span>
            </div>
          </div>
          <div>
            <Label>Load from local saves</Label>
            <ScrollArea className="h-48 mt-2 rounded-md border p-2">
                {savedDocs.length > 0 ? (
                    savedDocs.map((doc, index) => (
                        <div key={index} className="flex justify-between items-center p-2 rounded-md hover:bg-secondary">
                            <div>
                                <p className="font-medium">{doc.document.name}</p>
                                <p className="text-sm text-muted-foreground">
                                    Saved on {new Date(doc.document.modified).toLocaleDateString()}
                                </p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => handleLoadSaved(doc)}>Load</Button>
                        </div>
                    ))
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        No locally saved documents.
                    </div>
                )}
            </ScrollArea>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { load: false } })}>Cancel</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PrintPreviewModal() {
    const { state, dispatch } = useEditor();
    const [previewHtml, setPreviewHtml] = useState('');
    const [printStyles, setPrintStyles] = useState('');

    useEffect(() => {
        if (state.modalState.printPreview) {
            const doc = state.documents[state.currentTabId];
            if (!doc) return;
            const page = doc.pages[doc.activePage];
            if (!page) return;

            // Fetch CSS content for printing
            fetch('/src/app/globals.css')
              .then(response => response.text())
              .then(css => {
                const tailwindCss = Array.from(document.styleSheets).reduce((acc, sheet) => {
                  try {
                    return acc + Array.from(sheet.cssRules).map(rule => rule.cssText).join('\n');
                  } catch (e) { return acc; }
                }, '');

                const printCss = `
                    @media print {
                        body { 
                            background-color: white !important; 
                        }
                        #print-preview-content {
                           color: black !important;
                           background-color: ${page.backgroundColor} !important;
                        }
                        h1, h2, h3, h4, h5, h6 {
                            color: var(--primary) !important;
                        }
                    }
                    ${css}
                    ${tailwindCss}
                `;
                setPrintStyles(printCss);
                
                const printContent = `
                    <div style="font-family: 'Inter', sans-serif; background-color: ${page.backgroundColor};">
                        <h1>${doc.name}</h1>
                        <h2>${page.title}</h2>
                        <div class="prose dark:prose-invert">${page.content}</div>
                    </div>
                `;
                setPreviewHtml(printContent);
            });
        }
    }, [state.modalState.printPreview, state.documents, state.currentTabId]);

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
                <html>
                    <head>
                        <title>Print - ${state.documents[state.currentTabId]?.name}</title>
                        <style>${printStyles}</style>
                    </head>
                    <body>
                        ${previewHtml}
                    </body>
                </html>
            `);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
        }
        dispatch({ type: 'SET_MODAL_STATE', payload: { printPreview: false } });
    }

    return (
        <Dialog open={state.modalState.printPreview} onOpenChange={(open) => dispatch({ type: 'SET_MODAL_STATE', payload: { printPreview: open } })}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Print Preview</DialogTitle>
                </DialogHeader>
                <ScrollArea className="h-[60vh] my-4">
                    <div id="print-preview-content" className="p-4 bg-white text-black rounded-sm prose" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </ScrollArea>
                <DialogFooter>
                    <Button type="button" variant="secondary" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { printPreview: false } })}>Cancel</Button>
                    <Button type="submit" onClick={handlePrint}>Print</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

function AiSuggestionsModal() {
    const { state, dispatch } = useEditor();
    const [suggestions, setSuggestions] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (state.modalState.aiSuggestions) {
                setIsLoading(true);
                const currentDoc = state.documents[state.currentTabId];
                const currentPage = currentDoc.pages[currentDoc.activePage];
                const plainText = currentPage.content.replace(/<[^>]+>/g, ' ');

                try {
                    const result = await contextualWritingAssistant({ documentContent: plainText });
                    setSuggestions(result.suggestions);
                } catch (error) {
                    console.error("AI suggestion error:", error);
                    setSuggestions("Sorry, an error occurred while generating suggestions.");
                } finally {
                    setIsLoading(false);
                }
            }
        };
        fetchSuggestions();
    }, [state.modalState.aiSuggestions, state.documents, state.currentTabId]);

    return (
        <Dialog open={state.modalState.aiSuggestions} onOpenChange={(open) => dispatch({ type: 'SET_MODAL_STATE', payload: { aiSuggestions: open } })}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>AI Writing Suggestions</DialogTitle>
                    <DialogDescription>
                        Here are some suggestions to improve your writing based on the current page content.
                    </DialogDescription>
                </DialogHeader>
                <ScrollArea className="h-64 my-4 p-4 border rounded-md">
                    {isLoading ? <p>Generating suggestions...</p> : <p className="whitespace-pre-wrap">{suggestions}</p>}
                </ScrollArea>
                <DialogFooter>
                    <Button type="button" onClick={() => dispatch({ type: 'SET_MODAL_STATE', payload: { aiSuggestions: false } })}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
