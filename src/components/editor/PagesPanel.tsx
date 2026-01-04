'use client';

import { Button } from '@/components/ui/button';
import { useEditor } from '@/contexts/EditorContext';
import { File, Plus, Edit, Trash2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreVertical } from 'lucide-react';

export default function PagesPanel() {
  const { state, dispatch } = useEditor();

  const currentDoc = state.documents[state.currentTabId];

  if (!currentDoc) {
    return (
      <aside className="hidden lg:flex flex-col w-60 bg-card border-r flex-shrink-0 p-4">
        <p>No document selected.</p>
      </aside>
    );
  }

  const handleAddPage = () => {
    dispatch({ type: 'ADD_PAGE' });
  };

  const handleSwitchPage = (pageId: number) => {
    dispatch({ type: 'SWITCH_PAGE', payload: { pageId } });
  };
  
  const handleRenamePage = (pageId: number) => {
    const page = currentDoc.pages[pageId];
    const newTitle = prompt('Enter new page title:', page.title);
    if (newTitle) {
      dispatch({ type: 'UPDATE_PAGE_META', payload: { id: pageId, title: newTitle } });
    }
  };

  const handleDeletePage = (pageId: number) => {
    if (confirm('Are you sure you want to delete this page?')) {
      dispatch({ type: 'DELETE_PAGE', payload: { pageId } });
    }
  };

  return (
    <aside className="hidden lg:flex flex-col w-60 bg-card border-r flex-shrink-0">
      <div className="p-4 flex justify-between items-center border-b">
        <h3 className="font-semibold text-lg">Pages</h3>
        <Button variant="ghost" size="icon" onClick={handleAddPage}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="flex-grow">
        <div className="p-2 space-y-1">
          {currentDoc.pageOrder.map((pageId) => {
            const page = currentDoc.pages[pageId];
            if (!page) return null;
            return (
              <div
                key={page.id}
                onClick={() => handleSwitchPage(page.id)}
                className={cn(
                  'group flex items-center justify-between p-2 rounded-md cursor-pointer hover:bg-secondary',
                  page.id === currentDoc.activePage && 'bg-secondary'
                )}
              >
                <div className="flex items-center gap-2 overflow-hidden">
                    <File className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate text-sm">{page.title}</span>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleRenamePage(page.id); }}>
                      <Edit className="mr-2 h-4 w-4" />
                      <span>Rename</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleDeletePage(page.id); }} className="text-destructive focus:text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
}
