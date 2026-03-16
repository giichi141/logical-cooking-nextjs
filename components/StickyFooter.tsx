'use client';

interface StickyFooterProps {
  onCalculate: () => void;
  onReset: () => void;
}

export default function StickyFooter({ onCalculate, onReset }: StickyFooterProps) {
  return (
    <>
      {/* フッターの高さ分のスペーサー */}
      <div className="h-24" aria-hidden="true" />
      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-wagashi-bg border-t border-wagashi-border px-4 py-3 z-40 shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
        <div className="max-w-lg mx-auto flex gap-3">
          <button
            type="button"
            onClick={onCalculate}
            className="flex-1 py-2 bg-wagashi-button text-white font-bold rounded hover:bg-wagashi-hover active:bg-wagashi-header transition-colors shadow"
          >
            計算する
          </button>
          <button
            type="button"
            onClick={onReset}
            className="flex-1 py-2 border border-wagashi-border rounded hover:bg-wagashi-card transition-colors"
          >
            初期設定に戻す
          </button>
        </div>
      </div>
    </>
  );
}
