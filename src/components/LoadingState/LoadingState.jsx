import { Spinner } from '../../design-system/atoms/Spinner/Spinner';
import { StatusMessage } from '../../design-system/molecules/StatusMessage/StatusMessage';

export function LoadingState() {
  return (
    <StatusMessage role="status" icon={<Spinner size="sm" />}>
      Завантаження даних USGS…
    </StatusMessage>
  );
}
