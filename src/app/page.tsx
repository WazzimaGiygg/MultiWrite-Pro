'use client';

import { EditorProvider } from '@/contexts/EditorContext';
import Header from '@/components/editor/Header';
import Toolbar from '@/components/editor/Toolbar';
import TabsBar from '@/components/editor/TabsBar';
import PagesPanel from '@/components/editor/PagesPanel';
import EditorArea from '@/components/editor/EditorArea';
import PropertiesPanel from '@/components/editor/PropertiesPanel';
import StatusBar from '@/components/editor/StatusBar';
import { Modals } from '@/components/editor/Modals';

function MultiWritePro() {
  return (
    <EditorProvider>
      <div className="flex h-dvh flex-col bg-background text-foreground font-body">
        <Header />
        <Toolbar />
        <TabsBar />
        <main className="flex-grow flex overflow-hidden">
          <PagesPanel />
          <div className="flex-grow flex flex-col overflow-hidden">
            <EditorArea />
            <StatusBar />
          </div>
          <PropertiesPanel />
        </main>
      </div>
      <Modals />
    </EditorProvider>
  );
}

export default function Home() {
  return <MultiWritePro />;
}
