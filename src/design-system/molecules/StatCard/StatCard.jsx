import { Card } from '../../atoms/Card/Card';
import { Stack } from '../../atoms/Stack/Stack';
import { Text } from '../../atoms/Text/Text';

/**
 * KPI-картка: назва показника, значення і підпис. `captionTone` — тон підпису
 * (тони `Text`: 'soft' | 'danger' | 'success' | 'warning' …).
 */
export function StatCard({ label, value, caption, captionTone = 'soft' }) {
  return (
    <Card>
      <Stack gap={2}>
        <Text as="span" size="md" tone="muted" weight="medium">
          {label}
        </Text>
        <Text as="span" size="stat" numeric>
          {value}
        </Text>
        <Text as="span" size="sm" weight="medium" tone={captionTone}>
          {caption}
        </Text>
      </Stack>
    </Card>
  );
}
