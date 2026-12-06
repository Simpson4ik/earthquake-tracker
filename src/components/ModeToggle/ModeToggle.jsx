import { useId } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '../../design-system/atoms/Button/Button';
import { Card } from '../../design-system/atoms/Card/Card';
import { Stack } from '../../design-system/atoms/Stack/Stack';
import { Tag } from '../../design-system/atoms/Tag/Tag';
import { CardHeader } from '../../design-system/molecules/CardHeader/CardHeader';
import { StatusCallout } from '../../design-system/molecules/StatusCallout/StatusCallout';
import { alertModeToggled, selectIsAlertMode } from '../../store/slices/filtersSlice';
import { ALERT_MAGNITUDE } from '../../constants/categories';
import { formatMinMagnitude } from '../../utils/formatMagnitude';

export function ModeToggle() {
  const titleId = useId();
  const isAlertMode = useSelector(selectIsAlertMode);
  const dispatch = useDispatch();

  return (
    <Card as="section" tone={isAlertMode ? 'danger' : 'default'} aria-labelledby={titleId}>
      <CardHeader title="Режим моніторингу" titleId={titleId}>
        <Tag>Conditional</Tag>
      </CardHeader>

      <Stack gap={5}>
        <StatusCallout
          tone={isAlertMode ? 'danger' : 'success'}
          title={isAlertMode ? 'Критичний моніторинг' : 'Стандартний моніторинг'}
        >
          {isAlertMode
            ? `У списку лише сильні події (${formatMinMagnitude(ALERT_MAGNITUDE)}).`
            : 'Поточний збір загальної телеметрії з усіх підключених сейсмостанцій.'}
        </StatusCallout>

        <Button
          variant={isAlertMode ? 'danger' : 'secondary'}
          size="lg"
          fullWidth
          onClick={() => dispatch(alertModeToggled())}
        >
          {isAlertMode ? 'Вимкнути режим тривоги' : 'Увімкнути режим тривоги'}
        </Button>
      </Stack>
    </Card>
  );
}
