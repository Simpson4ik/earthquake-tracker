import { cx } from '../../utils/cx';
import { StatusDot } from '../../atoms/StatusDot/StatusDot';
import { Stack } from '../../atoms/Stack/Stack';
import { Text } from '../../atoms/Text/Text';
import './StatusCallout.css';

/**
 * Виділений блок стану: точка-індикатор, назва стану й пояснення.
 * `tone`: 'success' (норма) | 'warning' | 'danger' (тривога, точка світиться).
 */
export function StatusCallout({ tone = 'success', title, children }) {
  return (
    <Stack gap={2} className={cx('ds-status-callout', `ds-status-callout--${tone}`)}>
      <Stack direction="row" gap={2} align="center">
        <StatusDot tone={tone} glow={tone === 'danger'} />
        <Text as="span" size="base" weight="semibold">
          {title}
        </Text>
      </Stack>
      <Text size="md" tone="muted">
        {children}
      </Text>
    </Stack>
  );
}
