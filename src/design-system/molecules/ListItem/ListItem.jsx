import { Stack } from '../../atoms/Stack/Stack';
import { Text } from '../../atoms/Text/Text';
import './ListItem.css';

/**
 * Рядок списку: `leading` (значок ліворуч), основний вміст (`children`), `meta` під ним
 * і `trailing` (дія праворуч). Використовується всередині `List`.
 */
export function ListItem({ leading, meta, trailing, children }) {
  return (
    <Stack as="li" direction="row" align="center" gap={3} className="ds-list-item">
      {leading}
      <Stack gap={0} grow>
        {children}
        {meta ? (
          <Text as="span" size="xs" tone="muted">
            {meta}
          </Text>
        ) : null}
      </Stack>
      {trailing}
    </Stack>
  );
}
