import { useId } from 'react';
import { Card } from '../../design-system/atoms/Card/Card';
import { CardHeader } from '../../design-system/molecules/CardHeader/CardHeader';
import { DescriptionList } from '../../design-system/molecules/DescriptionList/DescriptionList';

export function DetailsSection({ title, items }) {
  const titleId = useId();

  return (
    <Card as="section" aria-labelledby={titleId}>
      <CardHeader title={title} titleId={titleId} />
      <DescriptionList items={items} />
    </Card>
  );
}
