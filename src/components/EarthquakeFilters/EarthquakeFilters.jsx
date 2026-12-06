import { useDispatch, useSelector } from 'react-redux';
import { FilterPanel } from '../../design-system/organisms/FilterPanel/FilterPanel';
import { TextField } from '../../design-system/molecules/TextField/TextField';
import { SelectField } from '../../design-system/molecules/SelectField/SelectField';
import {
  filterChanged,
  filtersReset,
  selectCanResetFilters,
  selectFilterValues,
  selectIsFilterPending,
} from '../../store/slices/filtersSlice';
import { MIN_MAGNITUDE_INPUT, SELECT_FIELDS } from '../../constants/filters';

export function EarthquakeFilters() {
  const values = useSelector(selectFilterValues);
  const isPending = useSelector(selectIsFilterPending);
  const canReset = useSelector(selectCanResetFilters);
  const dispatch = useDispatch();
  const setField = (name, value) => dispatch(filterChanged(name, value));

  return (
    <FilterPanel
      status={isPending ? 'оновлення…' : 'Redux Toolkit'}
      statusAnnouncement={isPending ? 'Оновлення результатів…' : ''}
      canReset={canReset}
      onReset={() => dispatch(filtersReset())}
    >
      <TextField
        name="search"
        type="search"
        label="Пошук за місцем"
        placeholder="Напр. Alaska…"
        value={values.search}
        onValueChange={(value) => setField('search', value)}
      />
      <TextField
        name="minMagnitude"
        type="number"
        inputMode="decimal"
        label="Мінімальна магнітуда, M ≥"
        placeholder="Без порогу"
        {...MIN_MAGNITUDE_INPUT}
        value={values.minMagnitude}
        onValueChange={(value) => setField('minMagnitude', value)}
      />
      {SELECT_FIELDS.map(({ name, label, options }) => (
        <SelectField
          key={name}
          name={name}
          label={label}
          options={options}
          value={values[name]}
          onValueChange={(value) => setField(name, value)}
        />
      ))}
    </FilterPanel>
  );
}
