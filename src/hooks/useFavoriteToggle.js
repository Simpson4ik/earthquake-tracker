import { useDispatch, useSelector } from 'react-redux';
import { favoriteToggled, selectIsFavorite } from '../store/slices/favoritesSlice';

export function useFavoriteToggle(earthquake) {
  const isFavorite = useSelector((state) => selectIsFavorite(state, earthquake.id));
  const dispatch = useDispatch();

  return { isFavorite, toggle: () => dispatch(favoriteToggled(earthquake)) };
}
