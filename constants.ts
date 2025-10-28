
import { AiAction } from './types';

export const ACTION_CONTROLS = [
  {
    value: AiAction.GENERATE,
    label: 'Generate Code',
    placeholder: 'e.g., "A React component for a login form with email and password fields."',
  },
  {
    value: AiAction.EXPLAIN,
    label: 'Explain Code',
    placeholder: 'Paste code here to get a detailed explanation of how it works.',
  },
  {
    value: AiAction.REFACTOR,
    label: 'Refactor Code',
    placeholder: 'Paste code here to improve its structure, readability, and performance.',
  },
  {
    value: AiAction.FIX_BUGS,
    label: 'Fix Bugs',
    placeholder: 'Paste buggy code here and let the AI find and fix the issues.',
  },
  {
    value: AiAction.TRANSLATE,
    label: 'Translate Code',
    placeholder: 'e.g., "Translate this to Python:"\n\nfunction hello() {\n  console.log("Hello, World!");\n}',
  },
];
