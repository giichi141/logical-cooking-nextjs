'use client';
import { SeasoningItem, UnitKey } from '@/lib/types';
import { ALL_SEASONING_OPTIONS, UNIT_OPTIONS, MAX_RATIO_VALUE } from '@/lib/constants';
import { getNormalizedRatio } from '@/lib/calculations';

interface SeasoningCardProps {
  item: SeasoningItem;
  index: number;
  onUpdate: (id: string, updates: Partial<SeasoningItem>) => void;
  onRemove: (id: string) => void;
}

export default function SeasoningCard({
  item,
  index,
  onUpdate,
  onRemove,
}: SeasoningCardProps) {
  const handleNameChange = (name: string) => {
    const ratio = getNormalizedRatio(item.inputValue, item.unit);
    onUpdate(item.id, { name, ratio });
  };

  const handleValueChange = (inputValue: number) => {
    const ratio = getNormalizedRatio(inputValue, item.unit);
    onUpdate(item.id, { inputValue, ratio });
  };

  const handleUnitChange = (unit: UnitKey) => {
    const ratio = getNormalizedRatio(item.inputValue, unit);
    onUpdate(item.id, { unit, ratio });
  };

  return (
    <div className="border border-wagashi-border rounded bg-wagashi-card p-3 mb-3">
      {/* Row 1: 調味料名 + 削除ボタン */}
      <div className="flex gap-2 mb-2">
        <select
          value={item.name}
          onChange={(e) => handleNameChange(e.target.value)}
          className="flex-1 border border-wagashi-border rounded px-2 py-1 bg-white text-wagashi-text text-base focus:outline-none focus:ring-1 focus:ring-wagashi-button"
          aria-label={`調味料 ${index + 1}`}
        >
          {ALL_SEASONING_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="px-2 py-1 text-red-500 border border-red-300 rounded hover:bg-red-50 transition-colors"
          aria-label="削除"
        >
          ✕
        </button>
      </div>
      {/* Row 2: 比率 + 単位 */}
      <div className="flex gap-2">
        <div className="flex-1">
          <label className="text-xs text-gray-500">比率</label>
          <input
            type="number"
            min={0}
            max={MAX_RATIO_VALUE}
            step={0.5}
            value={item.inputValue}
            onChange={(e) => handleValueChange(Number(e.target.value))}
            className="w-full border border-wagashi-border rounded px-2 py-1 bg-white text-wagashi-text text-base focus:outline-none focus:ring-1 focus:ring-wagashi-button"
          />
        </div>
        <div className="flex-1">
          <label className="text-xs text-gray-500">単位</label>
          <select
            value={item.unit}
            onChange={(e) => handleUnitChange(e.target.value as UnitKey)}
            className="w-full border border-wagashi-border rounded px-2 py-1 bg-white text-wagashi-text text-base focus:outline-none focus:ring-1 focus:ring-wagashi-button"
          >
            {UNIT_OPTIONS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
