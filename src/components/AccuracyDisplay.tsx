export default function AccuracyDisplay({ accuracy }: { accuracy: number }) {
  return (
    <div className="text-2xl mb-4">
      Offset:{" "}
      <span
        className={
          Math.abs(accuracy) < 30
            ? "text-green-400"
            : Math.abs(accuracy) < 75
            ? "text-yellow-300"
            : "text-red-400"
        }
      >
        {accuracy.toFixed(0)} ms
      </span>
    </div>
  );
}
