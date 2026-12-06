import { cx } from '../../utils/cx';
import './TableRow.css';

function isActivationClick(event) {
  const isControlClick = event.target.closest('a, button, input, select, label');
  const isSelectingText = !window.getSelection().isCollapsed;
  return !isControlClick && !isSelectingText;
}

/**
 * Рядок таблиці. З `onActivate` увесь рядок клікабельний (дрілдаун мишею), але кліки по
 * вкладених посиланнях/кнопках і виділення тексту ігноруються. Доступ із клавіатури має
 * забезпечувати посилання всередині рядка.
 */
export function TableRow({ onActivate, children }) {
  const handleClick = onActivate
    ? (event) => {
        if (isActivationClick(event)) onActivate();
      }
    : undefined;

  return (
    <tr className={cx('ds-tr', onActivate && 'ds-tr--interactive')} onClick={handleClick}>
      {children}
    </tr>
  );
}
