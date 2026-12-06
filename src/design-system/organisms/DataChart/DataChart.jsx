import { CartesianGrid, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CHART_TOKENS } from '../../tokens/chartTokens';
import { AXIS_STROKE, AXIS_TICK, GRID_STROKE, SERIES_BY_TYPE, TOOLTIP_PROPS } from './chartConfig';

const { margin, gridDash, xTickMinGap, yAxisWidth } = CHART_TOKENS;

/**
 * Графік одного ряду даних (Recharts). `type`: 'bar' | 'line' | 'area'; `xKey` / `yKey` — поля осей,
 * `tooltipLabelKey` — поле з повним підписом для підказки; `height` типово `CHART_TOKENS.height`. Кольори й шрифти — з дизайн-токенів.
 */
export function DataChart({ data, type, xKey, yKey, tooltipLabelKey = xKey, seriesName, height = CHART_TOKENS.height }) {
  const { Component: Series, props: seriesProps, singlePointProps } = SERIES_BY_TYPE[type];
  const extraProps = data.length === 1 ? singlePointProps : undefined;
  const formatTooltipLabel = (label, payload) => payload?.[0]?.payload[tooltipLabelKey] ?? label;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={margin}>
        <CartesianGrid stroke={GRID_STROKE} strokeDasharray={gridDash} vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS_TICK} stroke={AXIS_STROKE} interval="preserveStartEnd" minTickGap={xTickMinGap} />
        <YAxis allowDecimals={false} tick={AXIS_TICK} stroke={AXIS_STROKE} width={yAxisWidth} />
        <Tooltip {...TOOLTIP_PROPS} labelFormatter={formatTooltipLabel} />
        <Series key={type} dataKey={yKey} name={seriesName} {...seriesProps} {...extraProps} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
