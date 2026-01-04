'use client';

import { useEditor } from "@/contexts/EditorContext";

export function useEditorCommands() {
    const { state } = useEditor();

    const focusEditor = () => {
        state.editorRef?.current?.focus();
    }
    
    const format = (command: string, value: string | null = null) => {
        focusEditor();
        document.execCommand(command, false, value);
    };

    const changeFontSize = (size: string) => {
        focusEditor();
        document.execCommand('fontSize', false, size);
    };

    const changeFontFamily = (font: string) => {
        focusEditor();
        document.execCommand('fontName', false, font);
    };

    const changeColor = (command: 'foreColor' | 'backColor', color: string) => {
        focusEditor();
        document.execCommand(command, false, color);
        if (command === 'foreColor') {
            document.documentElement.style.setProperty('--text-color', color);
        } else {
            document.documentElement.style.setProperty('--bg-color', color);
        }
    };
    
    const insertLink = (url: string, text: string) => {
        if (!url) return;
        const linkText = text || url;
        const html = `<a href="${url}" target="_blank" rel="noopener noreferrer">${linkText}</a>`;
        focusEditor();
        document.execCommand('insertHTML', false, html);
    };

    const insertImage = (url: string, alt: string, width: string) => {
        if (!url) return;
        let html = `<img src="${url}" alt="${alt}"`;
        if (width) {
            html += ` style="width: ${width}px; max-width: 100%; height: auto;"`;
        }
        html += ' />';
        focusEditor();
        document.execCommand('insertHTML', false, html);
    };

    const insertTable = (rows: number, cols: number) => {
        let table = '<table>';
        for (let i = 0; i < rows; i++) {
            table += '<tr>';
            for (let j = 0; j < cols; j++) {
                table += '<td><br></td>';
            }
            table += '</tr>';
        }
        table += '</table>';
        focusEditor();
        document.execCommand('insertHTML', false, table);
    };

    return { format, changeFontSize, changeFontFamily, changeColor, insertLink, insertImage, insertTable };
}
