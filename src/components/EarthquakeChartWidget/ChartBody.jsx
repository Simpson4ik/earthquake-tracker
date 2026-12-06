import { lazy, Suspense } from 'react';
import { VisuallyHidden } from '../../design-system/atoms/VisuallyHidden/VisuallyHidden';
import { StatusMessage } from '../../design-system/molecules/StatusMessage/StatusMessage';
import { ChartDataTable } from '../../design-system/organisms/DataChart/ChartDataTable';
import { ChartLoadError } from './ChartLoadError';
import { LoadingState } from '../LoadingState/LoadingState';

const dataChartModule = import('../../design-system/organisms/DataChart/DataChart')
  .then((module) => ({ default: module.DataChart }))
  .catch((error) => {
    console.error(error);
    return { default: ChartLoadError };
  });

const DataChart = lazy(() => dataChartModule);

export function ChartBody({ loading, error, data, type, description, labelHeader }) {
  if (loading) {
    return <LoadingState />;
  }
  if (error) {
    return <StatusMessage>Графік недоступний: дані не завантажено.</StatusMessage>;
  }
  if (data.length === 0) {
    return <StatusMessage>Немає подій для побудови графіка</StatusMessage>;
  }
  return (
    <>
      <Suspense fallback={<LoadingState />}>
        <DataChart
          data={data}
          type={type}
          xKey="label"
          yKey="count"
          tooltipLabelKey="tooltipLabel"
          seriesName="Подій"
        />
      </Suspense>
      <VisuallyHidden as="div">
        <ChartDataTable
          caption={description}
          data={data}
          rowKey="key"
          labelKey="tooltipLabel"
          valueKey="count"
          labelHeader={labelHeader}
          valueHeader="Подій"
        />
      </VisuallyHidden>
    </>
  );
}
