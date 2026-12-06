/*
 * Числові токени графіків. Recharts задає геометрію SVG лише числами (не CSS-значеннями),
 * тому ці значення живуть у JS. Вони узгоджені зі шкалами в tokens.css
 * (radius-sm = 4px, stroke-sm = 2px, space-2 = 8px, space-4 = 16px).
 * Кольори, шрифти й рамки графіків беруться з tokens.css через var().
 */
export const CHART_TOKENS = {
  height: 280,
  barRadius: 4,
  barMaxSize: 40,
  strokeWidth: 2,
  dotRadius: 5,
  areaFillOpacity: 0.25,
  margin: { top: 8, right: 8, bottom: 0, left: 0 },
  yAxisWidth: 36,
  xTickMinGap: 16,
  gridDash: '3 3',
};
