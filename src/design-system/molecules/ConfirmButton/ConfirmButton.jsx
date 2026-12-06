import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Stack } from '../../atoms/Stack/Stack';

/**
 * Кнопка з двокроковим підтвердженням небезпечної дії: перший клік показує кнопку підтвердження,
 * повторний — скасовує. `onConfirm` викликається лише після підтвердження.
 */
export function ConfirmButton({ label, confirmLabel, cancelLabel = 'Скасувати', size = 'md', onConfirm }) {
  const [isConfirming, setIsConfirming] = useState(false);

  const handleConfirm = () => {
    setIsConfirming(false);
    onConfirm();
  };

  return (
    <Stack gap={2}>
      <Button size={size} fullWidth aria-expanded={isConfirming} onClick={() => setIsConfirming((prev) => !prev)}>
        {isConfirming ? cancelLabel : label}
      </Button>
      {isConfirming ? (
        <Button size={size} variant="danger-outline" fullWidth onClick={handleConfirm}>
          {confirmLabel}
        </Button>
      ) : null}
    </Stack>
  );
}
