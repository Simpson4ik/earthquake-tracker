import { Card } from '../atoms/Card/Card';
import { Grid } from '../atoms/Grid/Grid';
import { Heading } from '../atoms/Heading/Heading';
import { Stack } from '../atoms/Stack/Stack';
import { Text } from '../atoms/Text/Text';
import { COLOR_GROUPS, FONT_SIZES, FONT_WEIGHTS, RADII, SHADOWS, SPACES } from './tokenCatalog';

/*
 * Інлайн-стилі тут — лише візуалізація значень токенів (зразки кольорів, ширина відступів),
 * а не стилізація компонентів. Усі значення беруться через var(--token).
 */
const SWATCH_STYLE = {
  width: 'var(--space-12)',
  height: 'var(--space-12)',
  borderRadius: 'var(--radius-md)',
  border: 'var(--border-width) solid var(--color-border-strong)',
  flexShrink: 0,
};

function TokenName({ children }) {
  return (
    <Text as="code" size="sm" tone="muted">
      {children}
    </Text>
  );
}

function Section({ title, children }) {
  return (
    <Stack gap={4}>
      <Heading level={2} size="md">
        {title}
      </Heading>
      {children}
    </Stack>
  );
}

export default {
  title: 'Foundations/Tokens',
  tags: ['!autodocs'],
  parameters: { layout: 'padded', a11y: { test: 'off' } },
};

/** Семантичні кольори. Перемкніть тему на панелі інструментів — значення зміняться. */
export const Colors = {
  render: () => (
    <Stack gap={8}>
      {COLOR_GROUPS.map((group) => (
        <Section key={group.title} title={group.title}>
          <Grid>
            {group.tokens.map((token) => (
              <Stack key={token} direction="row" gap={3} align="center">
                <span style={{ ...SWATCH_STYLE, background: `var(--color-${token})` }} />
                <TokenName>--color-{token}</TokenName>
              </Stack>
            ))}
          </Grid>
        </Section>
      ))}
    </Stack>
  ),
};

export const Typography = {
  render: () => (
    <Stack gap={8}>
      <Section title="Розміри шрифту">
        <Stack gap={3}>
          {FONT_SIZES.map((size) => (
            <Stack key={size} direction="row" gap={4} align="baseline">
              <TokenName>--font-size-{size}</TokenName>
              <span style={{ fontSize: `var(--font-size-${size})` }}>Сейсмічна активність 1 234</span>
            </Stack>
          ))}
        </Stack>
      </Section>
      <Section title="Насиченість">
        <Stack gap={2}>
          {FONT_WEIGHTS.map((weight) => (
            <Text key={weight} weight={weight}>
              --font-weight-{weight}
            </Text>
          ))}
        </Stack>
      </Section>
      <Section title="Гарнітури">
        <Text>--font-family-base: Inter, system-ui…</Text>
        <span style={{ fontFamily: 'var(--font-family-mono)' }}>--font-family-mono: ui-monospace…</span>
      </Section>
    </Stack>
  ),
};

/** Шкала відступів із кроком 4px — використовується в `Stack gap`, паддінгах компонентів тощо. */
export const Spacing = {
  render: () => (
    <Stack gap={3}>
      {SPACES.map((space) => (
        <Stack key={space} direction="row" gap={4} align="center">
          <TokenName>--space-{space}</TokenName>
          <span
            style={{
              width: `var(--space-${space})`,
              height: 'var(--space-4)',
              background: 'var(--color-primary)',
              borderRadius: 'var(--radius-sm)',
            }}
          />
        </Stack>
      ))}
    </Stack>
  ),
};

export const RadiiAndShadows = {
  render: () => (
    <Stack gap={8}>
      <Section title="Радіуси">
        <Stack direction="row" gap={6} wrap>
          {RADII.map((radius) => (
            <Stack key={radius} gap={2} align="center">
              <span style={{ ...SWATCH_STYLE, background: 'var(--color-surface)', borderRadius: `var(--radius-${radius})` }} />
              <TokenName>--radius-{radius}</TokenName>
            </Stack>
          ))}
        </Stack>
      </Section>
      <Section title="Тіні">
        <Stack direction="row" gap={6} wrap>
          {SHADOWS.map((shadow) => (
            <Card key={shadow}>
              <span style={{ ...SWATCH_STYLE, display: 'block', boxShadow: `var(--shadow-${shadow})` }} />
              <TokenName>--shadow-{shadow}</TokenName>
            </Card>
          ))}
        </Stack>
      </Section>
    </Stack>
  ),
};
