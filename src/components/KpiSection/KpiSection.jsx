import { useSelector } from 'react-redux';
import { Grid } from '../../design-system/atoms/Grid/Grid';
import { StatCard } from '../../design-system/molecules/StatCard/StatCard';
import { selectFeedStatus, selectKpis, selectSelectionLabel } from '../../store/selectors/earthquakesSelectors';
import { buildKpiCards } from '../../utils/buildKpiCards';

export function KpiSection() {
  const { loading, error } = useSelector(selectFeedStatus);
  const kpis = useSelector(selectKpis);
  const selectionLabel = useSelector(selectSelectionLabel);

  const kpiCards = buildKpiCards(loading || error ? null : kpis, selectionLabel);

  return (
    <Grid as="section" aria-label="Ключові показники">
      {kpiCards.map(({ id, ...card }) => (
        <StatCard key={id} {...card} />
      ))}
    </Grid>
  );
}
