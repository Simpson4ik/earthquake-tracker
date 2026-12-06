import { Stack } from '../../atoms/Stack/Stack';
import './DashboardLayout.css';

/**
 * Шаблон дашборду: рядок зведення (`summary`, напр. KPI) над двоколонковою сіткою —
 * бічна панель (`sidebar`) і основна стрічка (`children`). На вузьких екранах колонки стають одна під одною.
 */
export function DashboardLayout({ summary, sidebar, children }) {
  return (
    <Stack gap={8}>
      {summary}
      <main className="ds-dashboard-layout">
        <Stack as="aside" gap={6}>
          {sidebar}
        </Stack>
        <Stack gap={6}>{children}</Stack>
      </main>
    </Stack>
  );
}
