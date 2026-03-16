'use client';
import { SeasoningItem } from '@/lib/types';
import { MAX_LIST_ITEMS } from '@/lib/constants';
import SeasoningCard from './SeasoningCard';

interface SeasoningListProps {
  items: SeasoningItem[];
  onUpdate: (id: string, updates: Partial<SeasoningItem>) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
}

export default function SeasoningList({
  items,
  onUpdate,
  onRemove,
  onAdd,
}: SeasoningListProps) {
  const canAdd = items.length < MAX_LIST_ITEMS;

  return (
    <div className="mb-4">
      <h2 className="text-wagashi-header font-bold border-b border-wagashi-muted pb-2 mb-3">
        使用する調味料とレシピ比率
      </h2>
      {items.map((item, i) => (
        <SeasoningCard
          key={item.id}
          item={item}
          index={i}
          onUpdate={onUpdate}
          onRemove={onRemove}
        />
      ))}
      <button
        type="button"
        onClick={onAdd}
        disabled={!canAdd}
        className="w-full border border-wagashi-button text-wagashi-button rounded py-2 hover:bg-wagashi-card transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ＋ 調味料を追加
      </button>
      {!canAdd && (
        <p className="text-xs text-orange-600 mt-1">
          最大{MAX_LIST_ITEMS}個まで追加できます
        </p>
      )}
    </div>
  );
}
