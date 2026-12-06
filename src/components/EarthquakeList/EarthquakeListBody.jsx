import { useDispatch, useSelector } from 'react-redux';
import { StatusMessage } from '../../design-system/molecules/StatusMessage/StatusMessage';
import { EarthquakeTable } from '../EarthquakeTable/EarthquakeTable';
import { LoadingState } from '../LoadingState/LoadingState';
import { ErrorState } from '../ErrorState/ErrorState';
import { selectFeedStatus, selectVisibleCount } from '../../store/selectors/earthquakesSelectors';
import { feedRefetchRequested } from '../../store/feedThunks';

export function EarthquakeListBody() {
  const { loading, error } = useSelector(selectFeedStatus);
  const isEmpty = useSelector(selectVisibleCount) === 0;
  const dispatch = useDispatch();

  if (loading) {
    return <LoadingState />;
  }
  if (error) {
    return <ErrorState error={error} onRetry={() => dispatch(feedRefetchRequested())} />;
  }
  if (isEmpty) {
    return <StatusMessage>Подій за вибраними умовами не знайдено</StatusMessage>;
  }
  return <EarthquakeTable />;
}
