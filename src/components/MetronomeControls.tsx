export default function MetronomeControls({
  isRunning,
  start,
  stop,
}: {
  isRunning: boolean;
  start: () => void;
  stop: () => void;
}) {
  return (
    <div className="mb-6 flex justify-center gap-4">
      {isRunning ? (
        <button
          onClick={stop}
          className="px-6 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition"
        >
          Stop
        </button>
      ) : (
        <button
          onClick={start}
          className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700 transition"
        >
          Start
        </button>
      )}
    </div>
  );
}
