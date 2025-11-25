export default function BpmSlider({
  bpm,
  onChange,
}: {
  bpm: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="mt-8 text-left">
      <label className="block text-sm opacity-80 mb-1">
        BPM: <span className="font-mono">{bpm}</span>
      </label>

      <input
        type="range"
        min={40}
        max={200}
        step={1}
        value={bpm}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}
