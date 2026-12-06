import { useDispatch, useSelector } from 'react-redux';
import { Button } from '../../design-system/atoms/Button/Button';
import { selectTheme, themeToggled } from '../../store/slices/themeSlice';
import { THEMES } from '../../constants/theme';

export function ThemeToggle() {
  const isDark = useSelector(selectTheme) === THEMES.dark;
  const dispatch = useDispatch();

  return (
    <Button size="sm" iconStart={isDark ? '☀' : '☾'} onClick={() => dispatch(themeToggled())}>
      {isDark ? 'Світла тема' : 'Темна тема'}
    </Button>
  );
}
