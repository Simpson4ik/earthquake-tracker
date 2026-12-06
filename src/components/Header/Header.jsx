import { Link } from 'react-router';
import { PageHeader } from '../../design-system/organisms/PageHeader/PageHeader';
import { TextLink } from '../../design-system/atoms/TextLink/TextLink';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { ROUTES } from '../../constants/routes';

export function Header({ appName, subtitle }) {
  return (
    <PageHeader
      eyebrow="USGS Seismic Monitor"
      title={
        <TextLink as={Link} to={ROUTES.home} variant="subtle">
          {appName}
        </TextLink>
      }
      subtitle={subtitle}
      actions={<ThemeToggle />}
    />
  );
}
