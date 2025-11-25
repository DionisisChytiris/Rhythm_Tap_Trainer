export function playSubdivisionClick(
  ctx: AudioContext,
  gainNode: GainNode,
  subdivisionIndex: number,
  totalSubdivision: number
) {
  const duration = 0.10;
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(duration * sampleRate);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // 🎵 Subdivision pitch map (clean & musical)
  const freqBaseMap: Record<number, number[]> = {
    1: [2200],                        // quarter notes
    2: [2000, 2600],                  // 8th notes
    3: [1800, 2100, 2600],            // triplets
    4: [1500, 1800, 2100, 2600],      // 16th notes
  };

  const freqArr = freqBaseMap[totalSubdivision];

  // 🛡 Prevent undefined index
  const freq = freqArr[subdivisionIndex % freqArr.length];

  // Optional body frequency (adds a soft woodblock texture)
  const bodyFreq = 600;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;

    // 🎚 Soft exponential envelope (no clicks)
    const env = Math.exp(-t * 35);

    // Mix woodblock-like click + subdivision pitch
    const tone =
      Math.sin(2 * Math.PI * bodyFreq * t) * env * 0.5 +
      Math.sin(2 * Math.PI * freq * t) * env * 0.2;

    // 🔊 Final safe output level (prevents volume spikes)
    data[i] = tone * 0.15;
  }

  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.connect(gainNode);
  src.start();
}
