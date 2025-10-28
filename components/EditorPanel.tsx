
import React, { useState, useEffect } from 'react';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';

interface EditorPanelProps {
  title: string;
  value: string;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  isReadOnly: boolean;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  title,
  value,
  onChange,
  placeholder,
  isReadOnly,
}) => {
    const [hasCopied, setHasCopied] = useState(false);

    const handleCopy = () => {
        if(value) {
            navigator.clipboard.writeText(value);
            setHasCopied(true);
        }
    }

    useEffect(() => {
        if(hasCopied) {
            const timer = setTimeout(() => {
                setHasCopied(false);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [hasCopied]);

  return (
    <div className="bg-bunker-900/50 rounded-lg border border-bunker-800 flex flex-col h-full">
      <div className="flex justify-between items-center p-3 border-b border-bunker-800">
        <h2 className="text-sm font-semibold text-bunker-300">{title}</h2>
        {isReadOnly && value && (
            <button 
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-bunker-400 hover:text-cyan-400 transition-colors disabled:cursor-not-allowed"
                disabled={hasCopied}
            >
                {hasCopied ? <CheckIcon className="w-4 h-4 text-green-400"/> : <CopyIcon className="w-4 h-4"/>}
                {hasCopied ? 'Copied!' : 'Copy'}
            </button>
        )}
      </div>
      <div className="flex-grow p-1">
        {isReadOnly ? (
          <pre className="w-full h-full p-3 text-sm font-mono whitespace-pre-wrap overflow-auto text-bunker-200 custom-scrollbar">
            <code>
                {value || <span className="text-bunker-500 select-none">{placeholder}</span>}
            </code>
          </pre>
        ) : (
          <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full h-full p-3 bg-transparent text-sm font-mono resize-none focus:outline-none text-bunker-200 placeholder:text-bunker-600 custom-scrollbar"
            spellCheck="false"
          />
        )}
      </div>
       <style>{`
            .custom-scrollbar::-webkit-scrollbar {
                width: 8px;
                height: 8px;
            }
            .custom-scrollbar::-webkit-scrollbar-track {
                background: transparent;
            }
            .custom-scrollbar::-webkit-scrollbar-thumb {
                background-color: #3a445b;
                border-radius: 10px;
                border: 2px solid #111318;
            }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                background-color: #434f6d;
            }
        `}</style>
    </div>
  );
};
