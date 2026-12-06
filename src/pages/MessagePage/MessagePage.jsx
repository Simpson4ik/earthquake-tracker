import { Card } from '../../design-system/atoms/Card/Card';
import { Heading } from '../../design-system/atoms/Heading/Heading';
import { Stack } from '../../design-system/atoms/Stack/Stack';
import { Text } from '../../design-system/atoms/Text/Text';
import { BackLink } from '../../components/BackLink/BackLink';
import { getPageTitle } from '../../constants/app';

export function MessagePage({ title, message }) {
  return (
    <Card as="main" padding="lg">
      <title>{getPageTitle(title)}</title>
      <Stack gap={6} align="center">
        <Stack gap={2} align="center">
          <Heading level={2} size="lg">
            {title}
          </Heading>
          <Text tone="muted" align="center">
            {message}
          </Text>
        </Stack>
        <BackLink />
      </Stack>
    </Card>
  );
}
