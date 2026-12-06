import { useId, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { Card } from '../../design-system/atoms/Card/Card';
import { List } from '../../design-system/atoms/List/List';
import { Stack } from '../../design-system/atoms/Stack/Stack';
import { Tag } from '../../design-system/atoms/Tag/Tag';
import { Text } from '../../design-system/atoms/Text/Text';
import { TextLink } from '../../design-system/atoms/TextLink/TextLink';
import { CardHeader } from '../../design-system/molecules/CardHeader/CardHeader';
import { ConfirmButton } from '../../design-system/molecules/ConfirmButton/ConfirmButton';
import { ListItem } from '../../design-system/molecules/ListItem/ListItem';
import { MagnitudeBadge } from '../MagnitudeBadge/MagnitudeBadge';
import { FavoriteIconToggle } from '../FavoriteIconToggle/FavoriteIconToggle';
import { favoritesCleared, selectFavorites } from '../../store/slices/favoritesSlice';
import { getEarthquakePath } from '../../constants/routes';
import { formatTime } from '../../utils/formatTime';

export function FavoritesPanel() {
  const titleId = useId();
  const favorites = useSelector(selectFavorites);
  const dispatch = useDispatch();
  const panelRef = useRef(null);

  // Кнопка очищення зникає разом зі списком — переводимо фокус на панель, щоб він не загубився на <body>.
  const handleClear = () => {
    dispatch(favoritesCleared());
    panelRef.current?.focus();
  };

  return (
    <Card as="section" aria-labelledby={titleId} ref={panelRef} tabIndex={-1}>
      <CardHeader title="Обране" titleId={titleId}>
        <Tag>{favorites.length}</Tag>
      </CardHeader>

      {favorites.length === 0 ? (
        <Text size="md" tone="muted">
          Позначте подію зірочкою ☆ у списку або на сторінці деталей.
        </Text>
      ) : (
        <Stack gap={4}>
          <List scrollable>
            {favorites.map((favorite) => (
              <ListItem
                key={favorite.id}
                leading={favorite.magnitude !== null ? <MagnitudeBadge magnitude={favorite.magnitude} /> : null}
                meta={formatTime(favorite.time)}
                trailing={<FavoriteIconToggle earthquake={favorite} />}
              >
                <Text as="span" size="md">
                  <TextLink as={Link} to={getEarthquakePath(favorite.id)} variant="subtle">
                    {favorite.place}
                  </TextLink>
                </Text>
              </ListItem>
            ))}
          </List>
          <ConfirmButton
            label="Очистити обране"
            confirmLabel={`Так, видалити всі (${favorites.length})`}
            onConfirm={handleClear}
          />
        </Stack>
      )}
    </Card>
  );
}
