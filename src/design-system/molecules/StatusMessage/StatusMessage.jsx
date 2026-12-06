import { Stack } from '../../atoms/Stack/Stack';
import { Text } from '../../atoms/Text/Text';
import './StatusMessage.css';

/**
 * Повідомлення про стан області (завантаження, порожньо, помилка).
 * `tone`: 'neutral' | 'danger'; `icon` — напр. `<Spinner />`; `action` — кнопка під текстом.
 * `role`: 'status' для завантаження, 'alert' для помилки.
 */
export function StatusMessage({ tone = 'neutral', icon, action, role, children }) {
  return (
    <Stack gap={4} align="center" className="ds-status-message" role={role}>
      <Stack direction="row" gap={2} align="center" justify="center">
        {icon}
        <Text tone={tone === 'danger' ? 'danger' : 'muted'} align="center">
          {children}
        </Text>
      </Stack>
      {action}
    </Stack>
  );
}
