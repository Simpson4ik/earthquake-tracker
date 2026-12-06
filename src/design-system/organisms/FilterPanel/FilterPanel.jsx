import { Button } from '../../atoms/Button/Button';
import { Card } from '../../atoms/Card/Card';
import { Stack } from '../../atoms/Stack/Stack';
import { Tag } from '../../atoms/Tag/Tag';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';
import { CardHeader } from '../../molecules/CardHeader/CardHeader';

/**
 * Панель фільтрів: картка-форма пошуку з полями (`children`), міткою стану і кнопкою скидання.
 * Не знає, які саме фільтри всередині, — поля передає контейнер.
 *
 * - `status` — коротка мітка в шапці (напр. «оновлення…»), `statusAnnouncement` — те саме для екранних читачів;
 * - `onReset` / `canReset` / `resetLabel` — кнопка скидання.
 */
export function FilterPanel({
  title = 'Фільтри',
  status,
  statusAnnouncement = '',
  resetLabel = 'Скинути фільтри',
  canReset = true,
  onReset,
  children,
}) {
  return (
    <Card as="form" role="search" onSubmit={(event) => event.preventDefault()}>
      <CardHeader title={title}>
        {status ? <Tag aria-hidden="true">{status}</Tag> : null}
      </CardHeader>
      <VisuallyHidden as="p" aria-live="polite">
        {statusAnnouncement}
      </VisuallyHidden>

      <Stack gap={5}>
        <Stack gap={4}>{children}</Stack>
        {onReset ? (
          <Button fullWidth onClick={onReset} disabled={!canReset}>
            {resetLabel}
          </Button>
        ) : null}
      </Stack>
    </Card>
  );
}
