export const QuarterNote = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 60 100" fill="currentColor">
    <ellipse cx="20" cy="70" rx="16" ry="12" />
    <rect x="32" y="10" width="6" height="60" />
  </svg>
);

export const EighthNote = ({ className = "w-10 h-10" }) => (
  <svg
    className={className}
    viewBox="-10 0 140 110"
    fill="currentColor"
  >
    {/* Noteheads */}
    <ellipse cx="20" cy="70" rx="12" ry="8" />
    <ellipse cx="80" cy="70" rx="12" ry="8" />

    {/* Stems */}
    <rect x="30" y="20" width="6" height="50" />
    <rect x="90" y="20" width="6" height="50" />

    {/* Beam */}
    <rect x="30" y="20" width="60" height="8" />
  </svg>
);

export const TripletIcon = ({ className = "w-12 h-8" }) => (
  <svg className={className} viewBox="0 0 160 110" fill="currentColor">
    {/* Smaller noteheads */}
    <ellipse cx="20" cy="70" rx="12" ry="9" />
    <ellipse cx="70" cy="70" rx="12" ry="9" />
    <ellipse cx="120" cy="70" rx="12" ry="9" />

    {/* Shorter stems */}
    <rect x="30" y="25" width="5" height="40" />
    <rect x="80" y="25" width="5" height="40" />
    <rect x="130" y="25" width="5" height="40" />

    {/* Thinner beam */}
    <rect x="30" y="20" width="105" height="6" />
  </svg>
);

export const SixteenthGroup = ({ className = "w-14 h-8" }) => (
  <svg className={className} viewBox="0 0 210 130" fill="currentColor">
    {/* Smaller noteheads */}
    <ellipse cx="20" cy="90" rx="10" ry="9" />
    <ellipse cx="70" cy="90" rx="10" ry="9" />
    <ellipse cx="120" cy="90" rx="10" ry="9" />
    <ellipse cx="170" cy="90" rx="10" ry="9" />

    {/* Shorter stems */}
    <rect x="30" y="20" width="5" height="70" />
    <rect x="80" y="20" width="5" height="70" />
    <rect x="130" y="20" width="5" height="70" />
    <rect x="180" y="20" width="5" height="70" />

    {/* Beams */}
    <rect x="30" y="20" width="150" height="6" />
    <rect x="30" y="30" width="150" height="6" />
  </svg>
);



export default function SubdivisionSelector({
  subdivision,
  onChange,
}: {
  subdivision: number;
  onChange: (value: number) => void;
}) {
  const items = [
    { value: 1, icon: <QuarterNote /> },
    { value: 2, icon: <EighthNote /> },
    { value: 3, icon: <TripletIcon /> },
    { value: 4, icon: <SixteenthGroup /> },
  ];

  return (
    <div className="mt-10 text-center">
      <label className="block text-sm opacity-80 mb-3">Subdivision</label>

      <div className="flex justify-center gap-4">
        {items.map((item) => {
          const isSelected = subdivision === item.value;

          return (
            <button
              key={item.value}
              onClick={() => onChange(item.value)}
              className={`
                w-12 h-12
                flex items-center justify-center
                text-1xl font-bold
                rounded-xl
                transition-all duration-150
                border 
                ${
                  isSelected
                    ? "bg-emerald-500 text-black border-emerald-300"
                    : "bg-gray-800 border-gray-600 text-white"
                }
                hover:scale-110 hover:bg-emerald-400 hover:text-black
              `}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
}
