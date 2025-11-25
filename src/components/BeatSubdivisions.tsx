import { useEffect, useState } from "react";

export default function BeatSubdivisions({
  bpm,
  isRunning,
  subdivision,
}: {
  bpm: number;
  isRunning: boolean;
  subdivision: number;
}) {
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    // Avoid calling setState synchronously inside the effect to prevent cascading renders.
    if (!isRunning) {
      const timeoutId = window.setTimeout(() => setPulseIndex(0), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const interval = (60 / bpm) * 1000 / subdivision;

    const id = window.setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % subdivision);
    }, interval);

    return () => window.clearInterval(id);
  }, [bpm, isRunning, subdivision]);

  return (
    <div className="flex justify-center gap-2 mt-6">
      {Array.from({ length: subdivision }).map((_, i) => (
        <div
          key={i}
          className={`w-6 h-6 rounded-full transition-all duration-150
            ${pulseIndex === i ? "bg-yellow-300" : "bg-gray-700"}`}
        />
      ))}
    </div>
  );
}
