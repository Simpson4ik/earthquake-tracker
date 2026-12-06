import { NO_VALUE } from '../constants/app';
import { ALERT_MAGNITUDE } from '../constants/categories';
import { formatMagnitude, formatMinMagnitude } from './formatMagnitude';

const EMPTY_VALUES = {
  total: NO_VALUE,
  peak: NO_VALUE,
  peakPlace: 'Немає даних',
  avgDepth: NO_VALUE,
  strongCount: NO_VALUE,
};

function formatKpis(kpis) {
  if (!kpis) return EMPTY_VALUES;
  return {
    total: String(kpis.total),
    peak: formatMagnitude(kpis.peak.magnitude),
    peakPlace: kpis.peak.place,
    avgDepth: `${kpis.avgDepth.toFixed(1)} км`,
    strongCount: String(kpis.strongCount),
  };
}

export function buildKpiCards(kpis, selectionLabel) {
  const values = formatKpis(kpis);
  return [
    { id: 'kpi-total', label: 'Подій у вибірці', value: values.total, caption: selectionLabel },
    { id: 'kpi-max-mag', label: 'Пікова магнітуда', value: values.peak, caption: values.peakPlace, captionTone: 'danger' },
    { id: 'kpi-avg-depth', label: 'Середня глибина', value: values.avgDepth, caption: 'Усереднено за вибіркою' },
    {
      id: 'kpi-strong',
      label: 'Сильні події',
      value: values.strongCount,
      caption: formatMinMagnitude(ALERT_MAGNITUDE),
    },
  ];
}
