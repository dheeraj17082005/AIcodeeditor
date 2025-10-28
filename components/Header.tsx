
import React from 'react';
import { BotIcon } from './icons/BotIcon';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 border-b border-bunker-800 bg-bunker-950/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <BotIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-xl font-bold text-bunker-100 tracking-tight">
          AI Code Editor
        </h1>
      </div>
       <a 
        href="https://ai.google.dev" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-sm text-bunker-400 hover:text-cyan-400 transition-colors"
      >
        Powered by Gemini
      </a>
    </header>
  );
};
