'use client';
import { useState, useCallback } from 'react';
import { SeasoningItem, CalculationResult } from '@/lib/types';
import { getNormalizedRatio, calculateRecipeRatio } from '@/lib/calculations';
import PotWeightInput from '@/components/PotWeightInput';
import { usePots } from '@/hooks/usePots';
import ConcentrationPicker from '@/components/ConcentrationPicker';
import SeasoningList from '@/components/SeasoningList';
import ResultTable from '@/components/ResultTable';
import ResetDialog from '@/components/ResetDialog';
import StickyFooter from '@/components/StickyFooter';

function makeDefaultItem(): SeasoningItem {
  return {
    id: crypto.randomUUID(),
    name: '醤油',
    inputValue: 1.0,
    unit: '大さじ',
    ratio: getNormalizedRatio(1.0, '大さじ'), // 15.0
  };
}

export default function Home() {
  const { pots, addPot, removePot } = usePots();
  const [items, setItems] = useState<SeasoningItem[]>([makeDefaultItem()]);
  const [totalWeight, setTotalWeight] = useState(500);
  const [concentration, setConcentration] = useState(0.7);
  const [calcResult, setCalcResult] = useState<{
    results: CalculationResult[];
    unitBase: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showResetDialog, setShowResetDialog] = useState(false);

  const handleUpdate = useCallback(
    (id: string, updates: Partial<SeasoningItem>) => {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
      );
    },
    []
  );

  const handleRemove = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      return next.length === 0 ? [makeDefaultItem()] : next;
    });
  }, []);

  const handleAdd = useCallback(() => {
    setItems((prev) => [...prev, makeDefaultItem()]);
  }, []);

  const handleCalculate = useCallback(() => {
    const result = calculateRecipeRatio(totalWeight, concentration, items);
    if (result) {
      setCalcResult(result);
      setError(null);
    } else {
      setCalcResult(null);
      setError(
        '計算するには、食材の総重量と目標の塩分濃度を入力し、少なくとも1つの塩分を含む調味料を指定してください。'
      );
    }
  }, [totalWeight, concentration, items]);

  const handleReset = useCallback(() => {
    setItems([makeDefaultItem()]);
    setTotalWeight(500);
    setConcentration(0.7);
    setCalcResult(null);
    setError(null);
    setShowResetDialog(false);
  }, []);

  return (
    <main className="max-w-lg mx-auto px-4 pt-6">
      <h1 className="text-2xl font-bold text-wagashi-header border-b-2 border-wagashi-muted pb-3 mb-1">
        塩分計算機
      </h1>
      <p className="text-xs text-gray-500 mb-6">
        料理研究家・水島弘史さんの提唱するロジカルクッキングの考え方に基づいています。
      </p>
      <p className="text-sm text-wagashi-text mb-4">
        調味料の「レシピ比率」で味付けします。(例: 醤油:砂糖:みりん = 1:1:1)
      </p>

      <PotWeightInput
        value={totalWeight}
        onChange={setTotalWeight}
        pots={pots}
        onAddPot={addPot}
        onRemovePot={removePot}
      />
      <ConcentrationPicker value={concentration} onChange={setConcentration} />

      <div className="border-t border-wagashi-border my-4" />

      <SeasoningList
        items={items}
        onUpdate={handleUpdate}
        onRemove={handleRemove}
        onAdd={handleAdd}
      />

      {error && (
        <div className="bg-orange-50 border border-orange-300 rounded p-3 text-sm text-orange-800 mb-4">
          {error}
        </div>
      )}

      {calcResult && (
        <ResultTable results={calcResult.results} unitBase={calcResult.unitBase} />
      )}

      {showResetDialog && (
        <ResetDialog
          onConfirm={handleReset}
          onCancel={() => setShowResetDialog(false)}
        />
      )}

      <StickyFooter
        onCalculate={handleCalculate}
        onReset={() => setShowResetDialog(true)}
      />
    </main>
  );
}
