import { useRef, useState, useEffect } from "react";
import playWoodblockClick from "../utils/woodblockClick";
import { playSubdivisionClick } from "../utils/subdivisionClick";

export function useMetronome() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const runningRef = useRef(false);
  const lastBeatTimeRef = useRef<number | null>(null);
  const beatIndexRef = useRef(0);
  const subdivisionRef = useRef(1);

  const [subdivision, setSubdivision] = useState(1);
  const [timeSignature, setTimeSignature] = useState(4);
  const [isRunning, setIsRunning] = useState(false);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [volume, setVolume] = useState(30);
  const [bpm, setBpm] = useState(90); // NEW: BPM is now state
  const bpmRef = useRef(bpm);

  useEffect(() => {
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = volume / 100; // correct scaling
    }
  }, [volume]);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);

  useEffect(() => {
    beatIndexRef.current = 0;
  }, [timeSignature]);

useEffect(() => {
  subdivisionRef.current = subdivision;
  beatIndexRef.current = 0;   // reset accented beat
}, [subdivision]);

  // Start metronome loop
  const start = async () => {
    if (!audioCtxRef.current) {
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      const gain = ctx.createGain();
      gain.gain.value = volume / 100;
      gain.connect(ctx.destination);
      masterGainRef.current = gain;
    }

    const ctx = audioCtxRef.current!;
    await ctx.resume();

    runningRef.current = true;
    setIsRunning(true);

    // Reset beat index for correct accent
    beatIndexRef.current = 0;

    const loop = async () => {
      if (!runningRef.current) return;

      const interval = (60 / bpmRef.current) * 1000;
      const ctx = audioCtxRef.current!;

      if (ctx.state === "suspended") await ctx.resume();

      const now = performance.now();
      lastBeatTimeRef.current = now;

      playWoodblockClick(
        ctx,
        masterGainRef.current!,
        beatIndexRef.current // NEW
      );

      // 1) MAIN BEAT
      // playWoodblockClick(ctx, masterGainRef.current!);

      // 2) SUBDIVISIONS
      if (subdivision > 1) {
        const total = subdivisionRef.current;
        const baseInterval = interval / total;

        for (let i = 1; i < total; i++) {
          setTimeout(() => {
            if (runningRef.current) {
              playSubdivisionClick(
                ctx,
                masterGainRef.current!,
                i, // subdivision index
                total // which mode (2,3,4)
              );
            }
          }, baseInterval * i);
        }
      }

      beatIndexRef.current = (beatIndexRef.current + 1) % timeSignature;
      setTimeout(loop, interval);
    };

    //   const loop = async () => {
    //     if (!runningRef.current) return;

    //     const interval = (60 / bpmRef.current) * 1000;

    //     if (ctx.state === "suspended") await ctx.resume();

    //     const now = performance.now();
    //     lastBeatTimeRef.current = now;

    //     playWoodblockClick(ctx, masterGainRef.current!);

    //     setTimeout(loop, interval);
    //   };

    loop();
  };

  const stop = () => {
    runningRef.current = false;
    setIsRunning(false);
    setAccuracy(null);
    setFeedback(null);
  };

  const tap = () => {
    const lastBeat = lastBeatTimeRef.current;
    if (!lastBeat) return;

    const now = performance.now();
    const beatMs = (60 / bpm) * 1000;

    let offset = now - lastBeat;
    if (offset > beatMs / 2) offset -= beatMs;

    setAccuracy(offset);

    const abs = Math.abs(offset);

    if (abs < 30) setFeedback("Perfect!");
    else if (abs < 75) setFeedback("Good");
    else if (abs < 140) setFeedback("Late / Early");
    else setFeedback("Off Beat");

    setTimeout(() => setFeedback(null), 600);
  };

  const setVol = (v: number) => {
    setVolume(v);
  };

  return {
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
  };
}
