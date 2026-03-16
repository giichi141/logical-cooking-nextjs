'use client';

interface ResetDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetDialog({ onConfirm, onCancel }: ResetDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-wagashi-bg border border-wagashi-border rounded shadow-lg p-6 max-w-sm w-full">
        <h3 className="text-wagashi-header font-bold text-lg mb-2">
          設定をリセット
        </h3>
        <p className="text-wagashi-text text-sm mb-6">
          現在の入力内容をすべて消去して、初期状態に戻します。
          <br />
          よろしいですか？
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 border border-wagashi-border rounded hover:bg-wagashi-card transition-colors"
          >
            キャンセル
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-2 bg-wagashi-button text-white rounded hover:bg-wagashi-hover transition-colors"
          >
            リセット
          </button>
        </div>
      </div>
    </div>
  );
}
