import { Text } from '../../atoms/Text/Text';
import './Figure.css';

/**
 * Ілюстрація з підписом (`<figure>` + `<figcaption>`). `minHeight` (px) резервує місце під вміст,
 * що завантажується (графік), щоб сторінка не «стрибала».
 */
export function Figure({ caption, minHeight, children }) {
  const style = minHeight ? { '--ds-figure-min-height': `${minHeight}px` } : undefined;

  return (
    <figure className="ds-figure" style={style}>
      {children}
      {caption ? (
        <Text as="figcaption" size="sm" tone="muted">
          {caption}
        </Text>
      ) : null}
    </figure>
  );
}
