import { useParams } from 'react-router';
import { Stack } from '../../design-system/atoms/Stack/Stack';
import { BackLink } from '../../components/BackLink/BackLink';
import { LoadingState } from '../../components/LoadingState/LoadingState';
import { ErrorState } from '../../components/ErrorState/ErrorState';
import { EarthquakeDetails } from '../../components/EarthquakeDetails/EarthquakeDetails';
import { MessagePage } from '../MessagePage/MessagePage';
import { useEarthquakeDetails } from '../../hooks/useEarthquakeDetails';
import { isEventMissingError } from '../../api/earthquakesApi';
import { getPageTitle } from '../../constants/app';

export function EarthquakeDetailsPage() {
  const { id } = useParams();
  const { data: earthquake, loading, error, refetch } = useEarthquakeDetails(id);

  if (isEventMissingError(error)) {
    return <MessagePage title="Подію не знайдено" message={`USGS не має події з ідентифікатором «${id}».`} />;
  }

  return (
    <Stack as="main" gap={5}>
      <title>{getPageTitle(earthquake?.place ?? 'Деталі події')}</title>
      <Stack direction="row">
        <BackLink />
      </Stack>
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState error={error} onRetry={refetch} /> : null}
      {earthquake ? <EarthquakeDetails earthquake={earthquake} /> : null}
    </Stack>
  );
}
