import { useEffect, useState } from "react";

export default function BeatBars({
  bpm,
  isRunning,
}: {
  bpm: number;
  isRunning: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isRunning) {
      // defer the reset to avoid calling setState synchronously within the effect
      const timeoutId = window.setTimeout(() => setActiveIndex(0), 0);
      return () => clearTimeout(timeoutId);
    }

    const interval = (60 / bpm) * 1000;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 4); // 0 → 1 → 2 → 3 → loop
    }, interval);

    return () => clearInterval(id);
  }, [bpm, isRunning]);

  return (
    <div className="flex justify-center gap-4 mt-10">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`w-[50px] h-[150px] rounded-md transition-all duration-150 
            ${activeIndex === i ? "bg-emerald-400" : "bg-gray-700"}`}
        />
      ))}
    </div>
  );
}
