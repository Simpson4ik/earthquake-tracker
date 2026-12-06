import { useId } from 'react';
import { cx } from '../../utils/cx';

/**
 * Ідентифікатори для звʼязки підпису, контрола й підказки в `FormField`.
 * `describedBy` поєднує переданий споживачем `aria-describedby` з id підказки.
 */
export function useFormFieldIds({ hint, describedBy }) {
  const id = useId();
  const hintId = `${id}-hint`;
  return { id, hintId, describedBy: cx(describedBy, hint && hintId) || undefined };
}
