import { Button } from '../../design-system/atoms/Button/Button';
import { StatusMessage } from '../../design-system/molecules/StatusMessage/StatusMessage';

export function ErrorState({ error, onRetry }) {
  return (
    <StatusMessage
      tone="danger"
      role="alert"
      action={<Button onClick={onRetry}>Спробувати ще раз</Button>}
    >
      Не вдалося завантажити дані. {error.message}
    </StatusMessage>
  );
}
