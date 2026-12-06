import { Link } from 'react-router';
import { TextLink } from '../../design-system/atoms/TextLink/TextLink';
import { ROUTES } from '../../constants/routes';

export function BackLink() {
  return (
    <TextLink as={Link} to={ROUTES.home} iconStart="←">
      Назад до списку
    </TextLink>
  );
}
