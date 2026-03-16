import { SALT_CONVERSION_FACTOR, UNIT_FACTORS } from './constants';
import { SeasoningItem, CalculationResult } from './types';

export function getNormalizedRatio(value: number, unit: string): number {
  const factor = UNIT_FACTORS[unit] ?? 1.0;
  return value * factor;
}

export function calculateRecipeRatio(
  totalWeight: number,
  targetConcentration: number,
  items: SeasoningItem[]
): { results: CalculationResult[]; unitBase: number } | null {
  if (totalWeight <= 0 || targetConcentration <= 0 || items.length === 0) {
    return null;
  }

  const targetSaltMass = totalWeight * (targetConcentration / 100);

  const totalSaltPower = items.reduce((sum, item) => {
    const factor = SALT_CONVERSION_FACTOR[item.name];
    if (factor && factor > 0) {
      return sum + item.ratio / factor;
    }
    return sum;
  }, 0);

  if (totalSaltPower <= 0) {
    return null;
  }

  const unitBase = targetSaltMass / totalSaltPower;

  const results: CalculationResult[] = items.map((item) => ({
    name: item.name,
    ratio: item.ratio,
    amountGrams: unitBase * item.ratio,
  }));

  return { results, unitBase };
}
