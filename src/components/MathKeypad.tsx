import React, { useState } from 'react';
import { Delete, Eraser } from 'lucide-react';
import { MATH_KEYPAD_GROUPS } from '../data/keypad';

interface MathKeypadProps {
  onInsert: (token: string) => void;
  onBackspace: () => void;
  onClear: () => void;
}

export const MathKeypad: React.FC<MathKeypadProps> = ({ onInsert, onBackspace, onClear }) => {
  const [groupId, setGroupId] = useState(MATH_KEYPAD_GROUPS[0].id);
  const currentGroup = MATH_KEYPAD_GROUPS.find((g) => g.id === groupId) || MATH_KEYPAD_GROUPS[0];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 p-2.5">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex gap-1 overflow-x-auto no-scrollbar">
          {MATH_KEYPAD_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupId(g.id)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition ${
                g.id === groupId
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onBackspace}
            aria-label="Padam satu aksara"
            className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Delete className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClear}
            aria-label="Kosongkan jawapan"
            className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Eraser className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5">
        {currentGroup.keys.map((keyLabel) => (
          <button
            key={keyLabel}
            type="button"
            onClick={() => onInsert(keyLabel)}
            className="min-h-[42px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono font-semibold text-slate-900 dark:text-slate-100 hover:bg-blue-50 dark:hover:bg-slate-700 active:scale-[0.97] transition cursor-pointer"
          >
            {keyLabel === ' ' ? '␣' : keyLabel}
          </button>
        ))}
      </div>
    </div>
  );
};
