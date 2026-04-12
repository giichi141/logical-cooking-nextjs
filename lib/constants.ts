export const SALT_CONVERSION_FACTOR: Record<string, number> = {
  '塩': 1,
  '醤油': 6,
  'バター': 67,
  'コンソメ': 2.5,
  '鶏がらスープの素': 2.9,
  'ケチャップ': 30,
  'オイスターソース': 8.5,
  '味噌': 8.3,
};

export const UNIT_FACTORS: Record<string, number> = {
  ml: 1.0,
  g: 1.0,
  '大さじ': 15.0,
  '小さじ': 5.0,
};

export const ALL_SEASONING_OPTIONS = [
  '塩', '醤油', 'バター', 'コンソメ', '鶏がらスープの素',
  'ケチャップ', 'オイスターソース', '味噌', '砂糖', '酒', 'その他',
];

export const UNIT_OPTIONS: string[] = ['ml', 'g', '大さじ', '小さじ'];

export const CONCENTRATION_OPTIONS = [
  { label: '0.6% (薄味・スープ)', value: 0.6 },
  { label: '0.7% (標準・煮物)', value: 0.7 },
  { label: '0.8% (濃い味・炒め物)', value: 0.8 },
  { label: 'その他', value: 'custom' as const },
];

export const MAX_TOTAL_WEIGHT = 100000;
export const MAX_RATIO_VALUE = 1000.0;
export const MAX_LIST_ITEMS = 20;

export const DEFAULT_POTS = [
  { id: 'pot-1', name: '平たいフライパン', weight: 800 },
  { id: 'pot-2', name: '大きいフライパン', weight: 807 },
  { id: 'pot-3', name: '小さい鍋', weight: 548 },
  { id: 'pot-4', name: 'ホットクック', weight: 690 },
];
