'use client';
import { useState } from 'react';
import { Pot } from '@/lib/types';
import PotManager from './PotManager';

interface PotWeightInputProps {
  value: number;
  onChange: (value: number) => void;
  pots: Pot[];
  onAddPot: (name: string, weight: number) => void;
  onRemovePot: (id: string) => void;
}

export default function PotWeightInput({
  value,
  onChange,
  pots,
  onAddPot,
  onRemovePot,
}: PotWeightInputProps) {
  const [mode, setMode] = useState<'direct' | 'pot'>('direct');
  const [selectedPotId, setSelectedPotId] = useState<string>(pots[0]?.id ?? '');
  const [scaleReading, setScaleReading] = useState<number>(0);
  const [showManager, setShowManager] = useState(false);

  const selectedPot = pots.find((p) => p.id === selectedPotId);

  function handleModeChange(next: 'direct' | 'pot') {
    setMode(next);
    if (next === 'direct') {
      // keep current value as-is
    } else {
      // recompute from scaleReading if a pot is selected
      if (selectedPot && scaleReading > 0) {
        const net = Math.max(0, scaleReading - selectedPot.weight);
        onChange(net);
      }
    }
  }

  function handlePotSelect(id: string) {
    setSelectedPotId(id);
    const pot = pots.find((p) => p.id === id);
    if (pot && scaleReading > 0) {
      onChange(Math.max(0, scaleReading - pot.weight));
    }
  }

  function handleScaleReading(v: number) {
    setScaleReading(v);
    if (selectedPot) {
      onChange(Math.max(0, v - selectedPot.weight));
    }
  }

  return (
    <div className="mb-4">
      <label className="block text-sm font-bold text-wagashi-header mb-1">
        食材の総重量 (g)
      </label>
      <p className="text-xs text-gray-500 mb-2">
        肉・魚・野菜などの具材と、煮汁や水分の合計重量を入力してください。
      </p>

      {/* mode toggle */}
      <div className="flex gap-4 mb-3 text-sm">
        {(['direct', 'pot'] as const).map((m) => (
          <label key={m} className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="weight-mode"
              checked={mode === m}
              onChange={() => handleModeChange(m)}
              className="accent-wagashi-button"
            />
            <span className="text-wagashi-text">
              {m === 'direct' ? '直接入力' : '鍋ごと計量'}
            </span>
          </label>
        ))}
      </div>

      {mode === 'direct' ? (
        <input
          type="number"
          min={0}
          max={100000}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full border border-wagashi-border rounded px-3 py-2 bg-white text-wagashi-text text-base focus:outline-none focus:ring-2 focus:ring-wagashi-button"
        />
      ) : (
        <div className="space-y-2">
          {/* pot selector row */}
          <div className="flex gap-2 items-center">
            <select
              value={selectedPotId}
              onChange={(e) => handlePotSelect(e.target.value)}
              className="flex-1 border border-wagashi-border rounded px-3 py-2 bg-white text-wagashi-text text-sm focus:outline-none focus:ring-2 focus:ring-wagashi-button"
            >
              {pots.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}（{p.weight}g）
                </option>
              ))}
              {pots.length === 0 && (
                <option disabled>鍋が登録されていません</option>
              )}
            </select>
            <button
              onClick={() => setShowManager(true)}
              className="text-xs px-3 py-2 border border-wagashi-border rounded text-gray-600 hover:bg-gray-50 whitespace-nowrap"
            >
              ⚙ 編集
            </button>
          </div>

          {/* scale reading */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">はかりの表示 (g)</label>
            <input
              type="number"
              min={0}
              max={100000}
              value={scaleReading || ''}
              onChange={(e) => handleScaleReading(Number(e.target.value))}
              placeholder="はかりに鍋ごと乗せた値"
              className="w-full border border-wagashi-border rounded px-3 py-2 bg-white text-wagashi-text text-base focus:outline-none focus:ring-2 focus:ring-wagashi-button"
            />
          </div>

          {/* computed net weight */}
          {selectedPot && scaleReading > 0 && (
            <div className="bg-wagashi-bg border border-wagashi-border rounded px-3 py-2 text-sm text-wagashi-text flex justify-between">
              <span>食材の重量 (はかり − {selectedPot.weight}g)</span>
              <span className="font-bold">{Math.max(0, scaleReading - selectedPot.weight)}g</span>
            </div>
          )}
        </div>
      )}

      {showManager && (
        <PotManager
          pots={pots}
          onAdd={onAddPot}
          onRemove={onRemovePot}
          onClose={() => setShowManager(false)}
        />
      )}
    </div>
  );
}
