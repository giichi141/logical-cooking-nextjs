export type UnitKey = 'ml' | 'g' | '大さじ' | '小さじ';

export interface Pot {
  id: string;
  name: string;
  weight: number; // grams
}

export interface SeasoningItem {
  id: string;
  name: string;
  inputValue: number;
  unit: UnitKey;
  ratio: number; // inputValue * unitFactor
}

export interface CalculationResult {
  name: string;
  ratio: number;
  amountGrams: number;
}
