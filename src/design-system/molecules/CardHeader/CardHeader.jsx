import { Heading } from '../../atoms/Heading/Heading';
import { Stack } from '../../atoms/Stack/Stack';
import { Text } from '../../atoms/Text/Text';
import './CardHeader.css';

/**
 * Шапка картки: заголовок, необовʼязковий опис під ним і слот праворуч (`children`, напр. `Tag`).
 * `titleId` — для `aria-labelledby` батьківської секції.
 */
export function CardHeader({ title, titleId, level = 3, description, descriptionLive, children }) {
  return (
    <Stack direction="row" justify="between" align="center" gap={3} wrap className="ds-card-header">
      <Stack gap={1}>
        <Heading level={level} size="sm" id={titleId}>
          {title}
        </Heading>
        {description !== undefined ? (
          <Text size="sm" tone="muted" aria-live={descriptionLive}>
            {description}
          </Text>
        ) : null}
      </Stack>
      {children}
    </Stack>
  );
}
