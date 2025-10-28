
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { EditorPanel } from './components/EditorPanel';
import { LoadingSpinner } from './components/icons/LoadingSpinner';
import { AiAction } from './types';
import { runCodeAI } from './services/geminiService';
import { ACTION_CONTROLS } from './constants';

function App() {
  const [inputCode, setInputCode] = useState('');
  const [output, setOutput] = useState('');
  const [action, setAction] = useState<AiAction>(AiAction.GENERATE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRun = useCallback(async () => {
    if (!inputCode.trim()) {
      setError('Please enter some code or a description.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setOutput('');

    try {
      const result = await runCodeAI(inputCode, action);
      const codeBlockRegex = /```(?:[a-zA-Z]+)?\n([\s\S]*?)\n```/;
      const match = result.match(codeBlockRegex);
      setOutput(match ? match[1].trim() : result.trim());
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Error: ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [inputCode, action]);

  const placeholderText = ACTION_CONTROLS.find(a => a.value === action)?.placeholder || 'Enter code or a description...';

  return (
    <div className="min-h-screen bg-bunker-950 text-bunker-200 font-sans flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col p-4 gap-4 md:px-6 lg:px-8">
        <Controls
          action={action}
          setAction={setAction}
          isLoading={isLoading}
          onRun={handleRun}
        />
        <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-4">
          <EditorPanel
            title="Input"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder={placeholderText}
            isReadOnly={false}
          />
          <div className="relative bg-bunker-900/50 rounded-lg border border-bunker-800 flex flex-col">
            {isLoading && (
              <div className="absolute inset-0 bg-bunker-950/80 flex flex-col items-center justify-center z-10 rounded-lg">
                <LoadingSpinner />
                <p className="mt-4 text-bunker-300">AI is thinking...</p>
              </div>
            )}
            {error && (
               <div className="absolute inset-0 bg-red-950/90 flex flex-col items-center justify-center z-10 rounded-lg p-4">
                <p className="text-red-300 text-center font-semibold">{error}</p>
              </div>
            )}
            <EditorPanel
              title="AI Output"
              value={output}
              isReadOnly={true}
              placeholder="AI-generated code will appear here..."
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
