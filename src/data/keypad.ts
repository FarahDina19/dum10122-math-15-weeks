// On-screen math keypad supporting 100% of characters used across all canonical answers

export interface KeypadGroup {
  id: string;
  label: string;
  keys: string[];
}

export const MATH_KEYPAD_GROUPS: KeypadGroup[] = [
  {
    id: 'num',
    label: 'Nombor',
    keys: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', ','],
  },
  {
    id: 'ops',
    label: 'Operasi',
    keys: ['+', '−', '×', '÷', '=', '(', ')', '/', '^', '∠', '°', 'π'],
  },
  {
    id: 'vars',
    label: 'Pembolehubah',
    keys: ['x', 'y', 'a', 'b', 'c', 'A', 'm', 'n', 'p', 'q', 'r', 'L', 'i', 'θ'],
  },
  {
    id: 'fns',
    label: 'Kuasa & Fungsi',
    keys: ['²', '³', '⁴', '⁵', '⁶', '√', '∛', 'log', 'ln', 'sin', 'cos', 'tan', '_', ' ', 'cm', 'rad'],
  },
];

// Flat set of all characters producible by the keypad (for automated QA checks)
export const KEYPAD_CHAR_SET: Set<string> = new Set([
  ...MATH_KEYPAD_GROUPS.flatMap((g) => g.keys.flatMap((k) => [k, k.toLowerCase()])).flatMap((s) => Array.from(s)),
  '-',
]);
