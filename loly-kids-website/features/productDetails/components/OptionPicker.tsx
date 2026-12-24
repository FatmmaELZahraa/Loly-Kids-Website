interface Props {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export default function OptionPicker({ label, options, value, onChange }: Props) {
  if (!options.length) return null;

  return (
    <div className="space-y-4">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</p>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <button key={option} type="button" onClick={() => onChange(option)} aria-pressed={value === option}
            className={`px-6 py-2.5 rounded-2xl font-bold text-sm border-2 ${value === option ? 'border-loly-pink bg-loly-pink text-white' : 'border-gray-100 bg-gray-50 text-gray-600'}`}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}