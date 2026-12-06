import { Card } from '../../design-system/atoms/Card/Card';
import { Grid } from '../../design-system/atoms/Grid/Grid';
import { Heading } from '../../design-system/atoms/Heading/Heading';
import { Stack } from '../../design-system/atoms/Stack/Stack';
import { Text } from '../../design-system/atoms/Text/Text';
import { TextLink } from '../../design-system/atoms/TextLink/TextLink';
import { DetailsSection } from './DetailsSection';
import { MagnitudeBadge } from '../MagnitudeBadge/MagnitudeBadge';
import { FavoriteToggle } from '../FavoriteToggle/FavoriteToggle';
import { getCategory } from '../../constants/categories';
import { buildDetailSections } from '../../utils/buildDetailSections';
import { formatDateTime } from '../../utils/formatTime';

export function EarthquakeDetails({ earthquake }) {
  const { magnitude, place, time, url } = earthquake;
  const hasMagnitude = magnitude !== null;

  return (
    <Stack as="article" gap={6}>
      <Card as="header">
        <Stack direction="row" align="center" gap={4} wrap>
          {hasMagnitude ? <MagnitudeBadge magnitude={magnitude} size="lg" /> : null}
          <Stack gap={1} grow>
            <Heading level={2} size="md">
              {place}
            </Heading>
            <Text size="md" tone="muted">
              {hasMagnitude ? `${getCategory(magnitude).label} · ` : null}
              {formatDateTime(time)}
            </Text>
          </Stack>
          <Stack direction="row" align="center" gap={4} wrap>
            <FavoriteToggle earthquake={earthquake} />
            <Text as="span" size="md">
              <TextLink href={url} target="_blank" rel="noreferrer">
                Сторінка події на USGS
              </TextLink>
            </Text>
          </Stack>
        </Stack>
      </Card>

      <Grid min="panel" gap={6}>
        {buildDetailSections(earthquake).map((section) => (
          <DetailsSection key={section.id} title={section.title} items={section.items} />
        ))}
      </Grid>
    </Stack>
  );
}
