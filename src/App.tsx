import { useEffect } from "react";
import { useMetronome } from "./hooks/useMetronome";

import MetronomeControls from "./components/MetronomeControls";
import AccuracyDisplay from "./components/AccuracyDisplay";
import FeedbackText from "./components/FeedbackText";
// import BeatPulse from "./components/BeatPulse";
import VolumeSlider from "./components/VolumeSlider";
import BpmSlider from "./components/BPMSlider";
// import BeatIndicator from "./components/BeatIndicator";
import BeatBars from "./components/BeatBars";
import TimeSignatureSelector from "./components/TimeSignatureSelector";
import BeatSubdivisions from "./components/BeatSubdivisions";
import SubdivisionSelector from "./components/SubdivisionSelector";
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const {
    bpm,
    setBpm,
    isRunning,
    accuracy,
    feedback,
    volume,
    start,
    stop,
    tap,
    setVol,
    timeSignature,
    setTimeSignature,
    subdivision,
    setSubdivision,
  } = useMetronome();

  // Spacebar listener
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        tap();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tap]);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-lg mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Rhythm Tap Trainer</h1>
        <p className="opacity-80 mb-6">
          Tap SPACE on each beat — <strong>{bpm} BPM</strong>
          {/* Tap SPACE on each beat — <strong>{BPM} BPM</strong> */}
        </p>

        <MetronomeControls isRunning={isRunning} start={start} stop={stop} />

        {accuracy !== null && (
          <div className="absolute top-50 left-20">
            <AccuracyDisplay accuracy={accuracy} />
          </div>
        )}

        <div className="absolute top-50 right-20">
          <FeedbackText feedback={feedback} />
        </div>

        {/* <BeatPulse bpm={bpm} isRunning={isRunning} /> */}
        {/* <BeatPulse bpm={BPM} isRunning={isRunning} /> */}

        {/* <BeatIndicator bpm={bpm} isRunning={isRunning} /> */}

        <BeatBars
          bpm={bpm}
          isRunning={isRunning}
          timeSignature={timeSignature}
        />

        <BeatSubdivisions
          bpm={bpm}
          isRunning={isRunning}
          subdivision={subdivision}
        />

        <SubdivisionSelector
          subdivision={subdivision}
          onChange={setSubdivision}
        />
        <div className="flex flex-row mt-4 justify-between items-center">
          <TimeSignatureSelector
            timeSignature={timeSignature}
            onChange={setTimeSignature}
          />
        </div>

        <VolumeSlider volume={volume} onChange={setVol} />

        <BpmSlider bpm={bpm} onChange={setBpm} />
      </div>
        <Analytics />
    </div>
  );
}

// import { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const BPM = 90; // metronome tempo

// export default function App() {
//   const audioCtxRef = useRef<AudioContext | null>(null);
//   const masterGainRef = useRef<GainNode | null>(null);
//   const runningRef = useRef(false);
//   const lastBeatTimeRef = useRef<number | null>(null);

//   const [isRunning, setIsRunning] = useState(false);
//   const [accuracy, setAccuracy] = useState<number | null>(null);
//   const [feedback, setFeedback] = useState<string | null>(null);
//   const [volume, setVolume] = useState(1);

//   // Create / resume AudioContext and start loop
//   const startMetronome = async () => {
//     if (!audioCtxRef.current) {
//       const ctx = new AudioContext();
//       audioCtxRef.current = ctx;

//       const gain = ctx.createGain();
//       gain.gain.value = volume;
//       gain.connect(ctx.destination);
//       masterGainRef.current = gain;
//     }

//     const ctx = audioCtxRef.current!;
//     await ctx.resume();

//     runningRef.current = true;
//     setIsRunning(true);

//     const interval = (60 / BPM) * 1000;

//     const loop = async () => {
//       if (!runningRef.current || !audioCtxRef.current) return;

//       if (ctx.state === "suspended") {
//         await ctx.resume();
//       }

//       const now = performance.now();
//       lastBeatTimeRef.current = now;

//       playWoodblockClick(ctx, masterGainRef.current!);

//       setTimeout(loop, interval);
//     };

//     loop();
//   };

//   const stopMetronome = () => {
//     runningRef.current = false;
//     setIsRunning(false);
//     setAccuracy(null);
//     setFeedback(null);
//   };

//   // WebAudio woodblock-style click
//   function playWoodblockClick(ctx: AudioContext, outputGain: GainNode) {
//     const duration = 0.14; // 140ms
//     const sampleRate = ctx.sampleRate;
//     const length = Math.floor(duration * sampleRate);
//     const buffer = ctx.createBuffer(1, length, sampleRate);
//     const data = buffer.getChannelData(0);

//     const bodyFreq = 800;      // lower "wood" tone
//     const transientFreq = 3000; // sharp attack

//     for (let i = 0; i < length; i++) {
//       const t = i / sampleRate;
//       const env = Math.exp(-t * 25); // fast decay

//       const tone =
//         Math.sin(2 * Math.PI * bodyFreq * t) * env * 0.7 +
//         Math.sin(2 * Math.PI * transientFreq * t) * env * 0.5;

//       data[i] = tone;
//     }

//     const src = ctx.createBufferSource();
//     src.buffer = buffer;

//     const gain = ctx.createGain();
//     gain.gain.value = 1;

//     src.connect(gain);
//     gain.connect(outputGain);

//     src.start();
//   }

//   // Handle user tap (SPACE)
//   const handleTap = () => {
//     const lastBeat = lastBeatTimeRef.current;
//     if (!lastBeat) return;

//     const now = performance.now();
//     const beatMs = (60 / BPM) * 1000;
//     let offset = now - lastBeat;

//     // If they tap just after the "next" beat, treat it as early
//     if (offset > beatMs / 2) {
//       offset -= beatMs;
//     }

//     setAccuracy(offset);

//     const abs = Math.abs(offset);
//     let fb: string;

//     if (abs < 30) fb = "Perfect!";
//     else if (abs < 75) fb = "Good";
//     else if (abs < 140) fb = "Late / Early";
//     else fb = "Off Beat";

//     setFeedback(fb);

//     setTimeout(() => setFeedback(null), 600);
//   };

//   // Listen for spacebar
//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.code === "Space") {
//         e.preventDefault();
//         handleTap();
//       }
//     };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   // Volume slider handler
//   const handleVolumeChange = (value: number) => {
//     setVolume(value);
//     if (masterGainRef.current) {
//       masterGainRef.current.gain.value = value;
//     }
//   };

//   return (
//   <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4">
//     <div className="w-full max-w-lg mx-auto text-center">

//       <h1 className="text-4xl font-bold mb-6">Rhythm Tap Trainer</h1>
//       <p className="opacity-80 mb-6">
//         Tap SPACE on each beat. Tempo: <strong>{BPM} BPM</strong>
//       </p>

//       {/* Start / Stop buttons */}
//       <div className="mb-6 flex items-center justify-center gap-4">
//         {isRunning ? (
//           <button
//             onClick={stopMetronome}
//             className="px-6 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition"
//           >
//             Stop
//           </button>
//         ) : (
//           <button
//             onClick={startMetronome}
//             className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700 transition"
//           >
//             Start
//           </button>
//         )}
//       </div>

//       {/* Accuracy display */}
//       {accuracy !== null && (
//         <div className="text-2xl mb-4">
//           Offset:{" "}
//           <span
//             className={
//               Math.abs(accuracy) < 30
//                 ? "text-green-400"
//                 : Math.abs(accuracy) < 75
//                 ? "text-yellow-300"
//                 : "text-red-400"
//             }
//           >
//             {accuracy.toFixed(0)} ms
//           </span>
//         </div>
//       )}

//       {/* Feedback text */}
//       <AnimatePresence>
//         {feedback && (
//           <motion.div
//             key={feedback}
//             initial={{ scale: 0.7, opacity: 0 }}
//             animate={{ scale: 1.1, opacity: 1 }}
//             exit={{ scale: 0.7, opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             className="text-4xl font-bold mb-4"
//           >
//             {feedback}
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Pulse animation */}
//       <div className="mt-4 h-32 flex items-center justify-center">
//         {isRunning && (
//           <motion.div
//             initial={{ scale: 0.9, opacity: 0.7 }}
//             animate={{ scale: 1.2, opacity: 1 }}
//             transition={{
//               repeat: Infinity,
//               repeatType: "reverse",
//               duration: (60 / BPM) * 0.9,
//               ease: "easeInOut",
//             }}
//             className="w-24 h-24 rounded-full bg-emerald-400/25 border border-emerald-500/70 shadow-[0_0_25px_rgba(16,185,129,0.8)]"
//           />
//         )}
//       </div>

//       {/* Volume slider */}
//       <div className="mt-8 text-left">
//         <label className="block text-sm opacity-80 mb-1">
//           Volume: <span className="font-mono">{volume.toFixed(2)}</span>
//         </label>
//         <input
//           type="range"
//           min={0}
//           max={1}
//           step={0.01}
//           value={volume}
//           onChange={(e) => handleVolumeChange(Number(e.target.value))}
//           className="w-full"
//         />
//       </div>

//       {/* Test sound button */}
//       <button
//         className="px-4 py-2 bg-blue-700 rounded mt-6"
//         onClick={() => {
//           if (!audioCtxRef.current) {
//             audioCtxRef.current = new AudioContext();
//           }
//           const ctx = audioCtxRef.current;

//           const osc = ctx.createOscillator();
//           osc.type = "square";
//           osc.frequency.value = 440;

//           const gain = ctx.createGain();
//           gain.gain.value = 0.3;

//           osc.connect(gain);
//           gain.connect(masterGainRef.current!);

//           osc.start();
//           osc.stop(ctx.currentTime + 0.5);
//         }}
//       >
//         Test Sound
//       </button>

//     </div>
//   </div>
// );

// }
