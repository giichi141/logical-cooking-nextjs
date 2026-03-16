'use client';
import { useState } from 'react';
import { CONCENTRATION_OPTIONS } from '@/lib/constants';

interface ConcentrationPickerProps {
  value: number;
  onChange: (value: number) => void;
}

export default function ConcentrationPicker({ value, onChange }: ConcentrationPickerProps) {
  const [isCustom, setIsCustom] = useState(false);
  const [customValue, setCustomValue] = useState(value);

  const handleSelect = (opt: (typeof CONCENTRATION_OPTIONS)[number]) => {
    if (opt.value === 'custom') {
      setIsCustom(true);
      onChange(customValue);
    } else {
      setIsCustom(false);
      onChange(opt.value as number);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-bold text-wagashi-header mb-2">
        目標の塩分濃度 (%)
      </label>
      <div className="flex flex-wrap gap-2 mb-2">
        {CONCENTRATION_OPTIONS.map((opt) => {
          const isSelected =
            opt.value === 'custom'
              ? isCustom
              : !isCustom && value === opt.value;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleSelect(opt)}
              className={`px-3 py-1 rounded-full border text-sm transition-colors ${
                isSelected
                  ? 'bg-wagashi-button text-white border-wagashi-button'
                  : 'bg-white text-wagashi-text border-wagashi-border hover:bg-wagashi-card'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      {isCustom && (
        <input
          type="number"
          min={0}
          max={100}
          step={0.1}
          value={customValue}
          onChange={(e) => {
            const v = Number(e.target.value);
            setCustomValue(v);
            onChange(v);
          }}
          className="w-full border border-wagashi-border rounded px-3 py-2 bg-white text-wagashi-text text-base focus:outline-none focus:ring-2 focus:ring-wagashi-button"
          placeholder="塩分濃度(%)を入力"
        />
      )}
    </div>
  );
}
