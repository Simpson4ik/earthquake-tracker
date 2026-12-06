import { FormField } from '../FormField/FormField';
import { useFormFieldIds } from '../FormField/useFormFieldIds';
import { Select } from '../../atoms/Select/Select';

/**
 * Підписаний випадний список (Label + Select). `options`: `{ value, label }[]`;
 * `onValueChange` отримує вибране значення.
 */
export function SelectField({ label, hint, value, options, onValueChange, 'aria-describedby': describedBy, ...selectProps }) {
  const ids = useFormFieldIds({ hint, describedBy });

  return (
    <FormField label={label} htmlFor={ids.id} hint={hint} hintId={ids.hintId}>
      <Select
        {...selectProps}
        id={ids.id}
        value={value}
        options={options}
        aria-describedby={ids.describedBy}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </FormField>
  );
}
