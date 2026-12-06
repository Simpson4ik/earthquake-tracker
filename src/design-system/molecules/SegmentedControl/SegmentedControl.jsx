import { useId } from 'react';
import { Label } from '../../atoms/Label/Label';
import './SegmentedControl.css';

/**
 * Перемикач варіантів (група радіокнопок у `<fieldset>`), керується клавіатурою стрілками.
 * `options`: `{ value, label }[]`; `onValueChange` отримує вибране значення.
 */
export function SegmentedControl({ legend, options, value, onValueChange }) {
  const name = useId();

  return (
    <fieldset className="ds-segmented">
      <Label as="legend">{legend}</Label>
      <div className="ds-segmented__options">
        {options.map((option) => (
          <label key={option.value} className="ds-segmented__option">
            <input
              type="radio"
              className="ds-segmented__input"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onValueChange(option.value)}
            />
            <span className="ds-segmented__label">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
