import { Outlet, ScrollRestoration } from 'react-router';
import { AppShell } from '../../design-system/templates/AppShell/AppShell';
import { Header } from '../Header/Header';
import { useFocusOnRouteChange } from '../../hooks/useFocusOnRouteChange';
import { APP_NAME, APP_SUBTITLE } from '../../constants/app';

export function AppLayout() {
  const contentRef = useFocusOnRouteChange();

  return (
    <AppShell header={<Header appName={APP_NAME} subtitle={APP_SUBTITLE} />} contentRef={contentRef}>
      <Outlet />
      <ScrollRestoration />
    </AppShell>
  );
}
