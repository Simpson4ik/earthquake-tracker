import { AppShell } from './AppShell';
import { Card } from '../../atoms/Card/Card';
import { Text } from '../../atoms/Text/Text';
import { PageHeader } from '../../organisms/PageHeader/PageHeader';

export default {
  title: 'Templates/AppShell',
  component: AppShell,
  args: {
    header: <PageHeader eyebrow="USGS Seismic Monitor" title="Earthquake Monitoring Dashboard" subtitle="Підзаголовок" />,
    children: (
      <Card>
        <Text>Вміст поточного маршруту</Text>
      </Card>
    ),
  },
  argTypes: {
    header: { control: false },
    children: { control: false },
    contentRef: { control: false, description: 'Ref області вмісту для фокусу після навігації' },
  },
  parameters: { layout: 'fullscreen' },
};

export const Default = {};
