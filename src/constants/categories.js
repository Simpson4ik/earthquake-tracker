export const CATEGORIES = [
  { id: 'minor', label: 'Слабкі', tone: 'success', min: -Infinity, max: 4.0 },
  { id: 'moderate', label: 'Помірні', tone: 'warning', min: 4.0, max: 6.0 },
  { id: 'strong', label: 'Сильні', tone: 'danger', min: 6.0, max: Infinity },
];

export const ALL_CATEGORIES = 'all';

export const ALERT_MAGNITUDE = CATEGORIES.find(({ id }) => id === 'strong').min;

export function getCategory(magnitude) {
  return CATEGORIES.find(({ min, max }) => magnitude >= min && magnitude < max);
}
