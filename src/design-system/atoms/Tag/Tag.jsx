import { cx } from '../../utils/cx';
import './Tag.css';

/**
 * Мітка-підпис (технологія, категорія, «eyebrow» над заголовком).
 * `tone`: 'secondary' | 'primary' | 'neutral'; `variant`: 'mono' (моноширинний) | 'caps' (великі літери).
 */
export function Tag({ tone = 'secondary', variant = 'mono', className, children, ...spanProps }) {
  return (
    <span {...spanProps} className={cx('ds-tag', `ds-tag--${tone}`, `ds-tag--${variant}`, className)}>
      {children}
    </span>
  );
}
