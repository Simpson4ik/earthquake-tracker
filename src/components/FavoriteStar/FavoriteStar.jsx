import { Text } from '../../design-system/atoms/Text/Text';

export function FavoriteStar({ isActive }) {
  return (
    <Text as="span" tone={isActive ? 'warning' : 'inherit'}>
      {isActive ? '★' : '☆'}
    </Text>
  );
}
