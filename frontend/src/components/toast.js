'use client';
import { useEffect } from "react";

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    success: 'bg-teal-900/80 border-teal-500/40 text-teal-300',
    error: 'bg-red-900/80 border-red-500/40 text-red-300',
    warning: 'bg-amber-900/80 border-amber-500/40 text-amber-300',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm shadow-lg text-sm font-medium animate-fade-in ${styles[type]}`}>
      <span>
        {type === 'success' && '✓'}
        {type === 'error' && '✕'}
        {type === 'warning' && '⚠'}
      </span>
      {message}
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100 transition">×</button>
    </div>
  );
}