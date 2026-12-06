import { useId } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card } from '../../design-system/atoms/Card/Card';
import { Stack } from '../../design-system/atoms/Stack/Stack';
import { Tag } from '../../design-system/atoms/Tag/Tag';
import { CardHeader } from '../../design-system/molecules/CardHeader/CardHeader';
import { Figure } from '../../design-system/molecules/Figure/Figure';
import { SegmentedControl } from '../../design-system/molecules/SegmentedControl/SegmentedControl';
import { ChartBody } from './ChartBody';
import { selectChartData, selectFeedStatus } from '../../store/selectors/earthquakesSelectors';
import {
  chartGroupingChanged,
  chartTypeChanged,
  selectChartGroupBy,
  selectChartType,
} from '../../store/slices/chartSlice';
import {
  CHART_DESCRIPTIONS,
  CHART_GROUPING_OPTIONS,
  CHART_HEIGHT,
  CHART_LABEL_HEADERS,
  CHART_TYPE_OPTIONS,
} from '../../constants/chart';

export function EarthquakeChartWidget() {
  const titleId = useId();
  const { loading, error } = useSelector(selectFeedStatus);
  const data = useSelector(selectChartData);
  const type = useSelector(selectChartType);
  const groupBy = useSelector(selectChartGroupBy);
  const dispatch = useDispatch();

  return (
    <Card as="section" aria-labelledby={titleId}>
      <CardHeader title="Графік подій" titleId={titleId}>
        <Tag>Recharts</Tag>
      </CardHeader>

      <Stack gap={4}>
        <Stack direction="row" gap={6} wrap>
          <SegmentedControl
            legend="Групування"
            options={CHART_GROUPING_OPTIONS}
            value={groupBy}
            onValueChange={(value) => dispatch(chartGroupingChanged(value))}
          />
          <SegmentedControl
            legend="Тип графіка"
            options={CHART_TYPE_OPTIONS}
            value={type}
            onValueChange={(value) => dispatch(chartTypeChanged(value))}
          />
        </Stack>

        <Figure
          minHeight={CHART_HEIGHT}
          caption={`${CHART_DESCRIPTIONS[groupBy]} (з урахуванням активних фільтрів)`}
        >
          <ChartBody
            loading={loading}
            error={error}
            data={data}
            type={type}
            description={CHART_DESCRIPTIONS[groupBy]}
            labelHeader={CHART_LABEL_HEADERS[groupBy]}
          />
        </Figure>
      </Stack>
    </Card>
  );
}
