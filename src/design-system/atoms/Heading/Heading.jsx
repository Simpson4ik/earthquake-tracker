import { cx } from '../../utils/cx';
import './Heading.css';

/**
 * Заголовок. Семантичний рівень (`level` 1–6) і візуальний розмір (`size`) незалежні,
 * щоб ієрархія документа не диктувала вигляд. `size`: 'sm' | 'md' | 'lg' | 'xl'.
 */
export function Heading({ level = 2, size = 'md', className, children, ...headingProps }) {
  const Tag = `h${level}`;
  return (
    <Tag {...headingProps} className={cx('ds-heading', `ds-heading--${size}`, className)}>
      {children}
    </Tag>
  );
}
