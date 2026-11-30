import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const KEY = 'kp-hint-dismissed';

const typing = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/** Keyboard shortcuts (P prints the CV, T switches the theme) and a small floating hint for mouse users. */
export function ShortcutHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(KEY) === '1';
    } catch {
      /* storage blocked */
    }
    setVisible(!dismissed && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || typing(e.target)) return;
      const k = e.key.toLowerCase();
      if (k === 'p') {
        e.preventDefault();
        window.print();
      } else if (k === 't') {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.querySelector<HTMLButtonElement>(`[data-theme-option="${next}"]`)?.click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!visible) return null;
  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="shortcut-hint no-print" role="note" aria-label="Keyboard shortcuts">
      <span><kbd>P</kbd> Print CV</span>
      <span><kbd>T</kbd> Theme</span>
      <button type="button" onClick={dismiss} aria-label="Hide keyboard shortcuts" className="-mr-1 grid h-6 w-6 place-items-center rounded-full text-smoke transition-colors hover:text-fg">
        <X size={12} aria-hidden="true" />
      </button>
    </div>
  );
}
