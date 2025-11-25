import { useEffect, useState } from "react";

export default function BeatBars({
  bpm,
  isRunning,
  timeSignature,
}: {
  bpm: number;
  isRunning: boolean;
  timeSignature: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isRunning) {
      // schedule the reset asynchronously to avoid triggering a cascading render
      const raf = requestAnimationFrame(() => setActiveIndex(0));
      return () => cancelAnimationFrame(raf);
    }

    const interval = (60 / bpm) * 1000;

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % timeSignature);
    }, interval);

    return () => clearInterval(id);
  }, [bpm, isRunning, timeSignature]);

  return (
    <div className="flex justify-center gap-4 mt-10">
      {Array.from({ length: timeSignature }).map((_, i) => (
        <div
          key={i}
          className={`w-[50px] h-[150px] rounded-md transition-all duration-150 
            ${activeIndex === i ? "bg-emerald-400" : "bg-gray-700"}`}
        />
      ))}
    </div>
  );
}
