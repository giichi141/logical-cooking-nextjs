'use client';
import { CalculationResult } from '@/lib/types';

interface ResultTableProps {
  results: CalculationResult[];
  unitBase: number;
}

export default function ResultTable({ results, unitBase }: ResultTableProps) {
  return (
    <div className="mt-6">
      <h2 className="text-wagashi-header font-bold text-lg border-b border-wagashi-muted pb-2 mb-3">
        計算結果
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-wagashi-card">
              <th className="border border-wagashi-border px-3 py-2 text-left text-wagashi-header">
                調味料
              </th>
              <th className="border border-wagashi-border px-3 py-2 text-right text-wagashi-header">
                比率
              </th>
              <th className="border border-wagashi-border px-3 py-2 text-right text-wagashi-header">
                必要な量 (g)
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i} className="hover:bg-wagashi-card/50">
                <td className="border border-wagashi-border px-3 py-2">{r.name}</td>
                <td className="border border-wagashi-border px-3 py-2 text-right">
                  {r.ratio}
                </td>
                <td className="border border-wagashi-border px-3 py-2 text-right font-bold">
                  {r.amountGrams.toFixed(1)}g
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="mt-3 bg-wagashi-card border border-wagashi-border rounded p-3">
        <summary className="cursor-pointer text-sm text-wagashi-header font-bold">
          計算の基準を見る
        </summary>
        <p className="text-sm mt-2 text-wagashi-text">
          <strong>比率「1」あたりの重量:</strong> {unitBase.toFixed(1)}g
          <br />
          すべての調味料の「塩分パワー（比率/換算係数）」の合計から算出されました。
          複数の塩分源がある場合でも、目標の塩分濃度になるように調整されています。
        </p>
      </details>
    </div>
  );
}
