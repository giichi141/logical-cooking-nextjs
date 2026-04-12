'use client';
import { useState } from 'react';
import { Pot } from '@/lib/types';

interface PotManagerProps {
  pots: Pot[];
  onAdd: (name: string, weight: number) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}

export default function PotManager({ pots, onAdd, onRemove, onClose }: PotManagerProps) {
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    const trimmed = name.trim();
    const w = Number(weight);
    if (!trimmed) { setError('名前を入力してください'); return; }
    if (!w || w <= 0 || w > 10000) { setError('重さは1〜10000gで入力してください'); return; }
    onAdd(trimmed, w);
    setName('');
    setWeight('');
    setError('');
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-5">
        <h2 className="text-lg font-bold text-wagashi-header mb-4">鍋・フライパンの管理</h2>

        {/* existing pots */}
        <ul className="mb-4 space-y-2">
          {pots.map((pot) => (
            <li key={pot.id} className="flex items-center justify-between text-sm bg-gray-50 rounded px-3 py-2">
              <span className="text-wagashi-text">{pot.name}</span>
              <span className="flex items-center gap-3">
                <span className="text-gray-500">{pot.weight}g</span>
                <button
                  onClick={() => onRemove(pot.id)}
                  className="text-red-400 hover:text-red-600 text-xs"
                >
                  削除
                </button>
              </span>
            </li>
          ))}
          {pots.length === 0 && (
            <li className="text-sm text-gray-400 text-center py-2">登録なし</li>
          )}
        </ul>

        {/* add new pot */}
        <div className="border-t border-wagashi-border pt-4">
          <p className="text-xs font-semibold text-wagashi-header mb-2">新しく追加</p>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="名前"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 border border-wagashi-border rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-wagashi-button"
            />
            <input
              type="number"
              placeholder="重さ(g)"
              min={1}
              max={10000}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-24 border border-wagashi-border rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-wagashi-button"
            />
          </div>
          {error && <p className="text-xs text-red-500 mb-2">{error}</p>}
          <button
            onClick={handleAdd}
            className="w-full bg-wagashi-button text-white rounded py-1.5 text-sm font-semibold hover:opacity-90"
          >
            追加
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-3 w-full text-sm text-gray-500 hover:text-gray-700"
        >
          閉じる
        </button>
      </div>
    </div>
  );
}
