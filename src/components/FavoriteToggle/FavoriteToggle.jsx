import { Button } from '../../design-system/atoms/Button/Button';
import { FavoriteStar } from '../FavoriteStar/FavoriteStar';
import { useFavoriteToggle } from '../../hooks/useFavoriteToggle';

export function FavoriteToggle({ earthquake }) {
  const { isFavorite, toggle } = useFavoriteToggle(earthquake);

  return (
    <Button iconStart={<FavoriteStar isActive={isFavorite} />} onClick={toggle}>
      {isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
    </Button>
  );
}
