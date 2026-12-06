import { useId } from 'react';
import { useSelector } from 'react-redux';
import { Card } from '../../design-system/atoms/Card/Card';
import { CardHeader } from '../../design-system/molecules/CardHeader/CardHeader';
import { EarthquakeListBody } from './EarthquakeListBody';
import {
  selectFeedStatus,
  selectFilteredCount,
  selectVisibleCount,
} from '../../store/selectors/earthquakesSelectors';

function formatCount(totalCount, visibleCount) {
  const shown = visibleCount < totalCount ? ` · показано ${visibleCount}` : '';
  return `Знайдено: ${totalCount}${shown}`;
}

export function EarthquakeList() {
  const titleId = useId();
  const { loading, error } = useSelector(selectFeedStatus);
  const totalCount = useSelector(selectFilteredCount);
  const visibleCount = useSelector(selectVisibleCount);
  const isReady = !loading && !error;

  return (
    <Card as="section" aria-labelledby={titleId}>
      <CardHeader
        title="Останні сейсмічні події"
        titleId={titleId}
        description={isReady ? formatCount(totalCount, visibleCount) : ''}
        descriptionLive="polite"
      />
      <EarthquakeListBody />
    </Card>
  );
}
