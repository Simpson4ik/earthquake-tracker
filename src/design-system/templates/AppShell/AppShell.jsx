import './AppShell.css';

/**
 * Каркас застосунку: центрований контейнер, шапка (`header`) і область вмісту.
 * `contentRef` дає змогу переводити фокус на вміст після навігації (вміст має `tabIndex={-1}`).
 */
export function AppShell({ header, contentRef, children }) {
  return (
    <div className="ds-app-shell">
      {header}
      <div ref={contentRef} className="ds-app-shell__content" tabIndex={-1}>
        {children}
      </div>
    </div>
  );
}
