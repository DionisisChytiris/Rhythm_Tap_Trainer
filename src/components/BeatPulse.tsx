import { motion } from "framer-motion";

export default function BeatPulse({ bpm, isRunning }: { bpm: number; isRunning: boolean }) {
  if (!isRunning) return null;

  return (
    <div className="mt-4 h-32 flex items-center justify-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0.7 }}
        animate={{ scale: 1.2, opacity: 1 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: (60 / bpm) * 0.9,
          ease: "easeInOut",
        }}
        className="w-24 h-24 rounded-full bg-emerald-400/25 border border-emerald-500/70 shadow-[0_0_25px_rgba(16,185,129,0.8)]"
      />
    </div>
  );
}
