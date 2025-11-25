// export default function playWoodblockClick(
//   ctx: AudioContext,
//   outputGain: GainNode
// ) {
//   const duration = 0.14;
//   const sampleRate = ctx.sampleRate;
//   const length = Math.floor(duration * sampleRate);
//   const buffer = ctx.createBuffer(1, length, sampleRate);
//   const data = buffer.getChannelData(0);

//   const bodyFreq = 800;
//   const transientFreq = 3000;

//   for (let i = 0; i < length; i++) {
//     const t = i / sampleRate;
//     const env = Math.exp(-t * 25);

//     const tone =
//       Math.sin(2 * Math.PI * bodyFreq * t) * env * 0.7 +
//       Math.sin(2 * Math.PI * transientFreq * t) * env * 0.5;

//     data[i] = tone;
//   }

//   const src = ctx.createBufferSource();
//   src.buffer = buffer;

//   const gain = ctx.createGain();
//   gain.gain.value = 0.2;

//   src.connect(gain);
//   gain.connect(outputGain);

//   src.start();
// }
export default function playWoodblockClick(
  ctx: AudioContext,
  gainNode: GainNode,
  beatIndex: number
) {
  const duration = 0.14;
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(duration * sampleRate);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // 🎯 ACCENT logic
  const isAccent = beatIndex === 0;

  // Accent = louder + brighter tone
  const accentMultiplier = isAccent ? 1.4 : 1.0;

  // Slightly higher pitch for accented beat
  const bodyFreq = isAccent ? 1100 : 800;
  const transientFreq = isAccent ? 3600 : 3000;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t * 25);

    const tone =
      Math.sin(2 * Math.PI * bodyFreq * t) * env * 0.6 +
      Math.sin(2 * Math.PI * transientFreq * t) * env * 0.4;

    // 🔊 apply accent boost
    data[i] = tone * 0.5 * accentMultiplier;
  }

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  src.connect(gainNode);
  src.start();
}
