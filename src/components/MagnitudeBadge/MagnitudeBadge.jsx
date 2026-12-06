import { Badge } from '../../design-system/atoms/Badge/Badge';
import { getCategory } from '../../constants/categories';
import { formatMagnitude } from '../../utils/formatMagnitude';

export function MagnitudeBadge({ magnitude, size }) {
  return (
    <Badge tone={getCategory(magnitude).tone} size={size}>
      {formatMagnitude(magnitude)}
    </Badge>
  );
}
