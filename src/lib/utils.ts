// Safe utilities for iframe clipboard, audio feedback, CSV export, and math normalization

export interface CopyResult {
  ok: boolean;
  message: string;
}

/**
 * Shared clipboard helper that works reliably inside restricted iframes and iOS Safari.
 * Tries navigator.clipboard.writeText first, falls back to a hidden textarea + execCommand('copy').
 */
export async function copyTextSafe(text: string, label = 'Teks'): Promise<CopyResult> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return { ok: true, message: `${label} berjaya disalin!` };
    } catch {
      // Fall through to execCommand fallback
    }
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', 'true');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(ta);
    if (copied) {
      return { ok: true, message: `${label} berjaya disalin!` };
    }
  } catch {
    // Fall through to manual copy message
  }

  return {
    ok: false,
    message: `Salinan automatik disekat pelayar. Sila pilih dan salin ${label.toLowerCase()} secara manual.`,
  };
}

let audioCtx: AudioContext | null = null;

export function playFeedbackTone(kind: 'ok' | 'wrong' | 'win', enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const playNote = (freq: number, offset: number, dur: number, type: OscillatorType) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.08, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    };

    if (kind === 'ok') {
      playNote(523.25, 0, 0.12, 'triangle');
      playNote(659.25, 0.09, 0.18, 'triangle');
    } else if (kind === 'win') {
      playNote(523.25, 0, 0.12, 'triangle');
      playNote(659.25, 0.09, 0.12, 'triangle');
      playNote(783.99, 0.18, 0.28, 'triangle');
    } else {
      playNote(240, 0, 0.14, 'sine');
      playNote(195, 0.1, 0.18, 'sine');
    }
  } catch {
    // Ignore audio errors on locked devices
  }
}

/** Normalize student math text for forgiving, accurate comparison */
export function normalizeMath(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁴/g, '^4')
    .replace(/⁵/g, '^5')
    .replace(/⁶/g, '^6')
    .replace(/π/g, 'pi')
    .replace(/°/g, '')
    .replace(/√/g, 'sqrt')
    .replace(/∛/g, 'cbrt')
    .replace(/∠/g, '<')
    .replace(/θ/g, 't')
    .replace(/log₁₀/g, 'log10')
    .replace(/log₂/g, 'log2')
    .replace(/log₃/g, 'log3')
    .replace(/logₐ/g, 'loga');
}

export function isMathAnswerCorrect(userInput: string, accepted: string[]): boolean {
  const clean = normalizeMath(userInput);
  if (!clean) return false;
  for (const ans of accepted) {
    const target = normalizeMath(ans);
    if (clean === target) return true;
    // Allow commutative sum terms separated by '+' (no minus confusion)
    if (clean.includes('+') && target.includes('+') && !clean.includes('-') && !target.includes('-')) {
      const aParts = clean.split('+').sort().join('+');
      const bParts = target.split('+').sort().join('+');
      if (aParts === bParts) return true;
    }
  }
  // Numeric tolerance check when both look like plain numbers
  const userNum = Number(clean);
  if (!Number.isNaN(userNum) && clean !== '' && /^-?\d+(\.\d+)?$/.test(clean)) {
    for (const ans of accepted) {
      const t = normalizeMath(ans);
      if (/^-?\d+(\.\d+)?$/.test(t)) {
        const targetNum = Number(t);
        if (Math.abs(userNum - targetNum) <= 0.02) return true;
      }
    }
  }
  return false;
}

/** Escape a value safely for CSV and guard against spreadsheet formula injection */
export function csvCell(value: unknown): string {
  let str = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function computeNextStreak(lastActiveDate: string | undefined, currentStreak: number): {
  streak: number;
  lastActiveDate: string;
} {
  const today = getTodayIsoDate();
  if (lastActiveDate === today) {
    return { streak: Math.max(1, currentStreak), lastActiveDate: today };
  }
  if (!lastActiveDate) {
    return { streak: 1, lastActiveDate: today };
  }
  const prev = new Date(`${lastActiveDate}T00:00:00Z`).getTime();
  const curr = new Date(`${today}T00:00:00Z`).getTime();
  const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { streak: currentStreak + 1, lastActiveDate: today };
  }
  return { streak: 1, lastActiveDate: today };
}

export function shuffleArray<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120);
  return cleaned || `id_${Date.now()}`;
}
