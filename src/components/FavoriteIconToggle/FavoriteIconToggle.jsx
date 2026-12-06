import { IconButton } from '../../design-system/atoms/IconButton/IconButton';
import { FavoriteStar } from '../FavoriteStar/FavoriteStar';
import { useFavoriteToggle } from '../../hooks/useFavoriteToggle';

export function FavoriteIconToggle({ earthquake }) {
  const { isFavorite, toggle } = useFavoriteToggle(earthquake);
  const label = isFavorite
    ? `Прибрати «${earthquake.place}» з обраного`
    : `Додати «${earthquake.place}» в обране`;

  return <IconButton icon={<FavoriteStar isActive={isFavorite} />} label={label} onClick={toggle} />;
}
