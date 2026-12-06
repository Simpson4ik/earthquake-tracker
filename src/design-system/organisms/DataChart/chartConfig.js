import { Area, Bar, Line } from 'recharts';
import { CHART_TOKENS } from '../../tokens/chartTokens';

/*
 * Кольори, шрифти й рамки графіка — дизайн-токени через CSS-змінні, тож графік
 * перефарбовується разом із темою. Числова геометрія SVG — з CHART_TOKENS.
 */
const SERIES_COLOR = 'var(--color-primary)';

const { barRadius, barMaxSize, strokeWidth, dotRadius, areaFillOpacity } = CHART_TOKENS;

const SINGLE_POINT_DOT = { dot: { r: dotRadius, fill: SERIES_COLOR, stroke: SERIES_COLOR } };

export const SERIES_BY_TYPE = {
  bar: {
    Component: Bar,
    props: { fill: SERIES_COLOR, radius: [barRadius, barRadius, 0, 0], maxBarSize: barMaxSize },
  },
  line: {
    Component: Line,
    props: { type: 'monotone', stroke: SERIES_COLOR, strokeWidth, dot: false },
    singlePointProps: SINGLE_POINT_DOT,
  },
  area: {
    Component: Area,
    props: { type: 'monotone', stroke: SERIES_COLOR, strokeWidth, fill: SERIES_COLOR, fillOpacity: areaFillOpacity },
    singlePointProps: SINGLE_POINT_DOT,
  },
};

export const GRID_STROKE = 'var(--color-border)';

export const AXIS_STROKE = 'var(--color-border-strong)';

export const AXIS_TICK = { fill: 'var(--color-text-muted)', fontSize: 'var(--font-size-xs)' };

export const TOOLTIP_PROPS = {
  contentStyle: {
    backgroundColor: 'var(--color-surface)',
    border: 'var(--border-width) solid var(--color-border-strong)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-md)',
    color: 'var(--color-text)',
    fontSize: 'var(--font-size-md)',
  },
  labelStyle: { color: 'var(--color-text-muted)' },
  itemStyle: { color: 'var(--color-text)' },
  cursor: { fill: 'var(--color-overlay-hover)', stroke: 'var(--color-border-strong)' },
};
