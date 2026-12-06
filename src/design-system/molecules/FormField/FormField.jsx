import { Label } from '../../atoms/Label/Label';
import { Stack } from '../../atoms/Stack/Stack';
import { Text } from '../../atoms/Text/Text';

/**
 * Обгортка поля форми: підпис + контрол + необовʼязкова підказка.
 * `htmlFor` має збігатися з `id` контрола; `hintId` — з його `aria-describedby`.
 */
export function FormField({ label, htmlFor, hint, hintId, children }) {
  return (
    <Stack gap={1}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint ? (
        <Text id={hintId} size="xs" tone="muted">
          {hint}
        </Text>
      ) : null}
    </Stack>
  );
}
