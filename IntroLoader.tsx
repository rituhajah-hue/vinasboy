import { useEffect, useState } from 'react';

/**
 * A brief intro animation that plays once on first load.
 * Shows the brand monogram, then fades away to reveal the page.
 */
export default function IntroLoader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 1600);
    const t2 = setTimeout(() => setHidden(true), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#080808] transition-opacity duration-700 ${
        done ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex h-20 w-20 items-center justify-center border border-[#333] text-[#F5F5F5] font-sans text-4xl font-bold animate-fade-in">
          A
        </div>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-[#888] animate-fade-in">
          Aakash Kamble
        </p>
      </div>
    </div>
  );
}
