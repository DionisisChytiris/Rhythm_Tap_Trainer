export default function TimeSignatureSelector({
  timeSignature,
  onChange,
}: {
  timeSignature: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="">
      <label className="block text-sm opacity-80 mb-1">
        Time Signature
      </label>

      <select
        value={timeSignature}
        onChange={(e) => onChange(Number(e.target.value))}
        className="bg-gray-800 text-white p-2 rounded-md"
      >
        <option value={4}>4/4</option>
        <option value={3}>3/4</option>
        <option value={2}>2/4</option>
      </select>
    </div>
  );
}
