import React, { useRef, useState } from 'react';
import { Check, Eraser, PenLine, Send, Type } from 'lucide-react';

interface StepScratchpadProps {
  onSendText: (text: string) => void;
  sendLabel?: string;
}

export const StepScratchpad: React.FC<StepScratchpadProps> = ({
  onSendText,
  sendLabel = 'Hantar ke Kotak',
}) => {
  const [mode, setMode] = useState<'type' | 'draw'>('type');
  const [draft, setDraft] = useState('');
  const [sentBadge, setSentBadge] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return { x: 0, y: 0 };
    const rect = c.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * c.width,
      y: ((e.clientY - rect.top) / rect.height) * c.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    drawingRef.current = true;
    c.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const onPointerUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (c && ctx) ctx.clearRect(0, 0, c.width, c.height);
  };

  const handleSend = () => {
    const value = draft.trim();
    if (!value) return;
    const lastLine = value.split('\n').map((l) => l.trim()).filter(Boolean).pop() || value;
    onSendText(lastLine);
    setSentBadge(true);
    window.setTimeout(() => setSentBadge(false), 2000);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Kertas Kiraan (Scratchpad)
        </span>
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg">
          <button
            type="button"
            onClick={() => setMode('type')}
            className={`min-h-[34px] px-2.5 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${
              mode === 'type'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Type className="w-3.5 h-3.5" /> Taip
          </button>
          <button
            type="button"
            onClick={() => setMode('draw')}
            className={`min-h-[34px] px-2.5 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${
              mode === 'draw'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <PenLine className="w-3.5 h-3.5" /> Lukis
          </button>
        </div>
      </div>

      {mode === 'type' ? (
        <div className="space-y-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            placeholder="Tulis langkah kiraan anda di sini. Baris terakhir boleh dihantar ke kotak jawapan."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setDraft('')}
              className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Padam
            </button>
            <button
              type="button"
              onClick={handleSend}
              disabled={!draft.trim()}
              className="min-h-[38px] px-3 rounded-lg bg-slate-900 dark:bg-blue-600 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {sentBadge ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Dihantar ✓
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" /> {sendLabel}
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <canvas
            ref={canvasRef}
            width={600}
            height={190}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="w-full h-[150px] rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 touch-none cursor-crosshair"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={clearCanvas}
              className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Eraser className="w-3.5 h-3.5" /> Padam Lakaran
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
