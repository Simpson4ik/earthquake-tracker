import { Heading } from '../../atoms/Heading/Heading';
import { Stack } from '../../atoms/Stack/Stack';
import { Tag } from '../../atoms/Tag/Tag';
import { Text } from '../../atoms/Text/Text';
import './PageHeader.css';

/**
 * Шапка застосунку/сторінки: мітка-«eyebrow», заголовок `h1`, підзаголовок і слот дій (`actions`).
 * `title` може бути вузлом (напр. посиланням на головну).
 */
export function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <Stack as="header" gap={3} className="ds-page-header">
      <Stack direction="row" justify="between" align="center" gap={4} wrap>
        {eyebrow ? (
          <Tag tone="primary" variant="caps">
            {eyebrow}
          </Tag>
        ) : null}
        {actions}
      </Stack>
      <Stack gap={2}>
        <Heading level={1} size="xl">
          {title}
        </Heading>
        {subtitle ? (
          <Text size="base" tone="muted">
            {subtitle}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  );
}
