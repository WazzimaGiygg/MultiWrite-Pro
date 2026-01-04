'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useEditorCommands } from '@/hooks/use-editor-commands';
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link,
  Image as ImageIcon,
  Quote,
  Table,
  Undo,
  Redo,
  Eraser,
} from 'lucide-react';
import type React from 'react';
import { useEditor } from '@/contexts/EditorContext';

const ToolbarButton = (props: React.ComponentProps<typeof Button>) => {
    return <Button variant="ghost" size="icon" className="h-8 w-8" {...props} onMouseDown={(e) => e.preventDefault()} />
}

export default function Toolbar() {
  const { format, changeFontSize, changeFontFamily, changeColor } = useEditorCommands();
  const { dispatch } = useEditor();

  return (
    <div className="bg-card p-2 border-b flex items-center gap-2 flex-wrap flex-shrink-0">
      <div className="flex items-center gap-1">
        <ToolbarButton onClick={() => format('undo')} title="Undo"><Undo /></ToolbarButton>
        <ToolbarButton onClick={() => format('redo')} title="Redo"><Redo /></ToolbarButton>
      </div>
      <Separator orientation="vertical" className="h-6" />
      <div className="flex items-center gap-1">
        <Select onValueChange={(value) => changeFontSize(value)} defaultValue='3'>
          <SelectTrigger className="w-[80px] h-8 text-xs">
            <SelectValue placeholder="Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">8pt</SelectItem>
            <SelectItem value="2">10pt</SelectItem>
            <SelectItem value="3">12pt</SelectItem>
            <SelectItem value="4">14pt</SelectItem>
            <SelectItem value="5">18pt</SelectItem>
            <SelectItem value="6">24pt</SelectItem>
            <SelectItem value="7">36pt</SelectItem>
          </SelectContent>
        </Select>
        <Select onValueChange={(value) => changeFontFamily(value)} defaultValue='Inter'>
            <SelectTrigger className="w-[120px] h-8 text-xs">
                <SelectValue placeholder="Font" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Inter">Inter</SelectItem>
                <SelectItem value="Arial">Arial</SelectItem>
                <SelectItem value="Georgia">Georgia</SelectItem>
                <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                <SelectItem value="Courier New">Courier New</SelectItem>
                <SelectItem value="Verdana">Verdana</SelectItem>
            </SelectContent>
        </Select>
      </div>
      <Separator orientation="vertical" className="h-6" />
      <div className="flex items-center gap-1">
        <ToolbarButton onClick={() => format('bold')} title="Bold"><Bold /></ToolbarButton>
        <ToolbarButton onClick={() => format('italic')} title="Italic"><Italic /></ToolbarButton>
        <ToolbarButton onClick={() => format('underline')} title="Underline"><Underline /></ToolbarButton>
      </div>
      <Separator orientation="vertical" className="h-6" />
       <div className="flex items-center gap-1">
        <label htmlFor="textColor" className="cursor-pointer h-8 w-8 flex items-center justify-center rounded-md hover:bg-secondary">
          <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: 'var(--text-color, #000)' }}></div>
        </label>
        <input id="textColor" type="color" className="sr-only" onChange={(e) => changeColor('foreColor', e.target.value)} />
        <label htmlFor="bgColor" className="cursor-pointer h-8 w-8 flex items-center justify-center rounded-md hover:bg-secondary">
            <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: 'var(--bg-color, #fff)' }}></div>
        </label>
        <input id="bgColor" type="color" className="sr-only" onChange={(e) => changeColor('backColor', e.target.value)}/>
      </div>
      <Separator orientation="vertical" className="h-6" />
      <div className="flex items-center gap-1">
        <ToolbarButton onClick={() => format('justifyLeft')} title="Align Left"><AlignLeft /></ToolbarButton>
        <ToolbarButton onClick={() => format('justifyCenter')} title="Align Center"><AlignCenter /></ToolbarButton>
        <ToolbarButton onClick={() => format('justifyRight')} title="Align Right"><AlignRight /></ToolbarButton>
        <ToolbarButton onClick={() => format('justifyFull')} title="Justify"><AlignJustify /></ToolbarButton>
      </div>
      <Separator orientation="vertical" className="h-6" />
      <div className="flex items-center gap-1">
        <ToolbarButton onClick={() => format('insertUnorderedList')} title="Unordered List"><List /></ToolbarButton>
        <ToolbarButton onClick={() => format('insertOrderedList')} title="Ordered List"><ListOrdered /></ToolbarButton>
      </div>
      <Separator orientation="vertical" className="h-6" />
      <div className="flex items-center gap-1">
        <ToolbarButton onClick={() => dispatch({type: 'SET_MODAL_STATE', payload: {link: true}})} title="Insert Link"><Link /></ToolbarButton>
        <ToolbarButton onClick={() => dispatch({type: 'SET_MODAL_STATE', payload: {image: true}})} title="Insert Image"><ImageIcon /></ToolbarButton>
        <ToolbarButton onClick={() => dispatch({type: 'SET_MODAL_STATE', payload: {table: true}})} title="Insert Table"><Table /></ToolbarButton>
        <ToolbarButton onClick={() => format('formatBlock', '<blockquote>')} title="Blockquote"><Quote /></ToolbarButton>
      </div>
      <Separator orientation="vertical" className="h-6" />
      <div className="flex items-center gap-1">
        <ToolbarButton onClick={() => format('removeFormat')} title="Clear Formatting"><Eraser /></ToolbarButton>
      </div>
    </div>
  );
}
