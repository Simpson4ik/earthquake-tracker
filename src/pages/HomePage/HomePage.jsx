import { DashboardLayout } from '../../design-system/templates/DashboardLayout/DashboardLayout';
import { KpiSection } from '../../components/KpiSection/KpiSection';
import { EarthquakeFilters } from '../../components/EarthquakeFilters/EarthquakeFilters';
import { ModeToggle } from '../../components/ModeToggle/ModeToggle';
import { FavoritesPanel } from '../../components/FavoritesPanel/FavoritesPanel';
import { EarthquakeChartWidget } from '../../components/EarthquakeChartWidget/EarthquakeChartWidget';
import { EarthquakeList } from '../../components/EarthquakeList/EarthquakeList';
import { useFeedSubscription } from '../../hooks/useFeedSubscription';
import { APP_NAME } from '../../constants/app';

const SIDEBAR = (
  <>
    <EarthquakeFilters />
    <ModeToggle />
    <FavoritesPanel />
  </>
);

export function HomePage() {
  useFeedSubscription();

  return (
    <>
      <title>{APP_NAME}</title>
      <DashboardLayout summary={<KpiSection />} sidebar={SIDEBAR}>
        <EarthquakeChartWidget />
        <EarthquakeList />
      </DashboardLayout>
    </>
  );
}
