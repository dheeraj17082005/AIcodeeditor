
import React from 'react';
import { AiAction } from '../types';
import { ACTION_CONTROLS } from '../constants';
import { MagicWandIcon } from './icons/MagicWandIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';

interface ControlsProps {
  action: AiAction;
  setAction: (action: AiAction) => void;
  isLoading: boolean;
  onRun: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ action, setAction, isLoading, onRun }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 bg-bunker-900/50 p-3 rounded-lg border border-bunker-800">
      <div className="relative w-full sm:w-auto">
        <select
          value={action}
          onChange={(e) => setAction(e.target.value as AiAction)}
          disabled={isLoading}
          className="w-full sm:w-48 appearance-none bg-bunker-800 border border-bunker-700 text-bunker-200 text-sm rounded-md pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
        >
          {ACTION_CONTROLS.map((control) => (
            <option key={control.value} value={control.value}>
              {control.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-bunker-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
      </div>
      <div className="flex-grow w-full sm:w-auto"></div>
      <button
        onClick={onRun}
        disabled={isLoading}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-cyan-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-cyan-500 disabled:bg-bunker-700 disabled:text-bunker-400 disabled:cursor-not-allowed transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bunker-950 focus:ring-cyan-500"
      >
        {isLoading ? (
          <>
            <LoadingSpinner className="w-5 h-5" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <MagicWandIcon className="w-5 h-5" />
            <span>Run</span>
          </>
        )}
      </button>
    </div>
  );
};
