export default function VolumeSlider({
  volume,
  onChange,
}: {
  volume: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mt-8 text-left">
      <label className="block text-sm opacity-80 mb-1">
        Volume: <span className="font-mono">{Math.round(volume)}</span>
      </label>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={volume}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}
