import { FormField } from '../FormField/FormField';
import { useFormFieldIds } from '../FormField/useFormFieldIds';
import { Input } from '../../atoms/Input/Input';

/**
 * Підписане текстове поле (Label + Input). `onValueChange` отримує рядок значення;
 * решта пропсів (type, placeholder, min, step…) передається в `Input`.
 */
export function TextField({ label, hint, value, onValueChange, 'aria-describedby': describedBy, ...inputProps }) {
  const ids = useFormFieldIds({ hint, describedBy });

  return (
    <FormField label={label} htmlFor={ids.id} hint={hint} hintId={ids.hintId}>
      <Input
        autoComplete="off"
        {...inputProps}
        id={ids.id}
        value={value}
        aria-describedby={ids.describedBy}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </FormField>
  );
}
