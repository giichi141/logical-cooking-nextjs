'use client';

interface WeightInputProps {
  value: number;
  onChange: (value: number) => void;
}

export default function WeightInput({ value, onChange }: WeightInputProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-bold text-wagashi-header mb-1">
        食材の総重量 (g)
      </label>
      <p className="text-xs text-gray-500 mb-2">
        肉・魚・野菜などの具材と、煮汁や水分の合計重量を入力してください。
      </p>
      <input
        type="number"
        min={0}
        max={100000}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full border border-wagashi-border rounded px-3 py-2 bg-white text-wagashi-text text-base focus:outline-none focus:ring-2 focus:ring-wagashi-button"
      />
    </div>
  );
}
