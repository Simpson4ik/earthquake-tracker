import { StatusDot } from './StatusDot';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

const TONES = ['neutral', 'success', 'warning', 'danger'];

export default {
  title: 'Atoms/StatusDot',
  component: StatusDot,
  args: { tone: 'success', glow: false },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES },
    glow: { control: 'boolean', description: 'Світіння для активної тривоги' },
  },
};

export const Playground = {};

export const Tones = {
  render: () => (
    <Stack gap={2}>
      {TONES.map((tone) => (
        <Stack key={tone} direction="row" gap={2} align="center">
          <StatusDot tone={tone} glow={tone === 'danger'} />
          <Text as="span" size="md">
            {tone}
          </Text>
        </Stack>
      ))}
    </Stack>
  ),
};
