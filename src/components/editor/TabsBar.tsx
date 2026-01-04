'use client';

import { Button } from '@/components/ui/button';
import { useEditor } from '@/contexts/EditorContext';
import { Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '../ui/scroll-area';

export default function TabsBar() {
  const { state, dispatch } = useEditor();

  const handleAddTab = () => {
    dispatch({ type: 'ADD_TAB', payload: { open: true } });
  };

  const handleSwitchTab = (tabId: number) => {
    dispatch({ type: 'SWITCH_TAB', payload: { tabId } });
  };
  
  const handleCloseTab = (e: React.MouseEvent, tabId: number) => {
    e.stopPropagation();
    dispatch({ type: 'CLOSE_TAB', payload: { tabId } });
  };


  return (
    <div className="bg-card border-b flex items-center flex-shrink-0 pl-4 pr-2 shadow-sm">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex items-center">
          {Object.values(state.documents).map((doc) => (
            <div
              key={doc.id}
              onClick={() => handleSwitchTab(doc.id)}
              className={cn(
                'flex items-center gap-2 pl-3 pr-1 py-2 border-b-2 text-sm cursor-pointer whitespace-nowrap',
                doc.id === state.currentTabId
                  ? 'border-primary text-primary-foreground bg-primary/10'
                  : 'border-transparent text-muted-foreground hover:bg-secondary'
              )}
            >
              <span>{doc.name}</span>
              <Button
                variant="ghost"
                size="icon"
                className="w-5 h-5 rounded-full"
                onClick={(e) => handleCloseTab(e, doc.id)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <Button variant="ghost" size="icon" className="ml-2" onClick={handleAddTab}>
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  );
}
