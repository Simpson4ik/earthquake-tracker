# Earthquake Monitoring Dashboard

Дашборд сейсмічної активності на даних [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php):
KPI, фільтри, режим тривоги, обране, графік (Recharts) і таблиця подій із дрілдауном на сторінку деталей.

Стек: React 19, Vite 8, Redux Toolkit + RTK Query, React Router 7, Recharts, Storybook 11.

## Запуск

```bash
npm install
npm run dev              # застосунок — http://localhost:5173
npm run storybook        # документація дизайн-системи — http://localhost:6006
npm run lint
npm run build            # збірка застосунку
npm run build-storybook  # статична збірка Storybook у storybook-static/
```

## Дизайн-система (`src/design-system/`)

Дашборд зібрано з власної бібліотеки UI-компонентів. Вона не залежить від даних застосунку, Redux чи роутера.

- `tokens/tokens.css` — дизайн-токени, єдине джерело візуальних значень: палітра, семантичні кольори
  (`--color-primary`, `--color-danger`, `--color-surface`…) для темної й світлої теми, типографіка, відступи,
  радіуси, тіні, прозорість, анімації. `tokens/chartTokens.js` — числова геометрія графіків.
- `atoms/` — Button, IconButton, Badge, Tag, Spinner, Input, Select, Label, Heading, Text, TextLink, StatusDot,
  Stack, Grid, Card, List, TableCell, VisuallyHidden.
- `molecules/` — FormField, TextField, SelectField, CardHeader, StatCard, DescriptionList, SegmentedControl,
  StatusMessage, StatusCallout, ConfirmButton, ListItem, TableHeaderCell, TableRow, Figure.
- `organisms/` — DataTable, FilterPanel, PageHeader, DataChart, ChartDataTable.
- `templates/` — AppShell, DashboardLayout.
- `styles/global.css` — базові стилі (reset, фокус, `prefers-reduced-motion`); підключається в застосунку й у Storybook.

Варіанти задаються через `props` (`variant`, `size`, `tone`, `disabled`), семантика й роутер — через `as`
(`<TextLink as={Link} to="/">`). Тема перемикається атрибутом `data-theme` на `<html>`.

Кожен компонент має story з варіантами й станами (`*.stories.jsx` поруч із компонентом); сторінки
**Foundations → Introduction / Tokens** описують принципи й токени.

## Структура застосунку

- `src/components/` — контейнери й доменні компоненти (читають стан через селектори, рендерять компоненти дизайн-системи).
- `src/pages/` — сторінки: головна, деталі події, повідомлення (не знайдено / помилка).
- `src/store/` — Redux Toolkit: slices, селектори, listener middleware.
- `src/api/` — запити до USGS (RTK Query).
