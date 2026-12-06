import { StatusMessage } from '../../design-system/molecules/StatusMessage/StatusMessage';

export function ChartLoadError() {
  return (
    <StatusMessage tone="danger" role="alert">
      Не вдалося завантажити графік. Оновіть сторінку.
    </StatusMessage>
  );
}
