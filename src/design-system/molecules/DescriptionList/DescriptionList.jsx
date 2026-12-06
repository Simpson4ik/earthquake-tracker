import { Text } from '../../atoms/Text/Text';
import './DescriptionList.css';

/**
 * Список «назва — значення» (`<dl>`). `items`: `{ label, value }[]`; `label` має бути унікальним.
 */
export function DescriptionList({ items }) {
  return (
    <dl className="ds-description-list">
      {items.map(({ label, value }) => (
        <div key={label} className="ds-description-list__row">
          <Text as="dt" tone="muted">
            {label}
          </Text>
          <Text as="dd" weight="semibold" align="end" numeric>
            {value}
          </Text>
        </div>
      ))}
    </dl>
  );
}
