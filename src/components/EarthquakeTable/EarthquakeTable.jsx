import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router';
import { TextLink } from '../../design-system/atoms/TextLink/TextLink';
import { DataTable } from '../../design-system/organisms/DataTable/DataTable';
import { MagnitudeBadge } from '../MagnitudeBadge/MagnitudeBadge';
import { FavoriteIconToggle } from '../FavoriteIconToggle/FavoriteIconToggle';
import { selectSort, sortToggled } from '../../store/slices/filtersSlice';
import { selectVisibleEarthquakes } from '../../store/selectors/earthquakesSelectors';
import { COLUMNS } from '../../constants/columns';
import { getCategory } from '../../constants/categories';
import { getEarthquakePath } from '../../constants/routes';
import { formatTime } from '../../utils/formatTime';

const CELL_RENDERERS = {
  place: (eq) => (
    <TextLink as={Link} to={getEarthquakePath(eq.id)} variant="subtle">
      {eq.place}
    </TextLink>
  ),
  magnitude: (eq) => <MagnitudeBadge magnitude={eq.magnitude} />,
  depth: (eq) => eq.depth.toFixed(1),
  time: (eq) => formatTime(eq.time),
  category: (eq) => getCategory(eq.magnitude).label,
  favorite: (eq) => <FavoriteIconToggle earthquake={eq} />,
};

const TABLE_COLUMNS = COLUMNS.map(({ key, label, compare, layout }) => ({
  key,
  header: label,
  sortable: Boolean(compare),
  render: CELL_RENDERERS[key],
  ...layout,
}));

const getRowKey = (eq) => eq.id;

export function EarthquakeTable() {
  const earthquakes = useSelector(selectVisibleEarthquakes);
  const sort = useSelector(selectSort);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <DataTable
      caption="Сейсмічні події"
      columns={TABLE_COLUMNS}
      rows={earthquakes}
      getRowKey={getRowKey}
      sort={sort}
      onSortChange={(key) => dispatch(sortToggled(key))}
      onRowActivate={(eq) => navigate(getEarthquakePath(eq.id))}
    />
  );
}
