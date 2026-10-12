import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readPref, writePref } from '../lib/prefs';

const ThemeContext = createContext({ pref: 'system', resolved: 'light', setPref: () => {} });

const systemDark = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;

export function ThemeProvider({ children }) {
  const [pref, setPrefState] = useState(() => readPref('theme', 'system'));
  const [sysDark, setSysDark] = useState(systemDark);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSysDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolved = pref === 'system' ? (sysDark ? 'dark' : 'light') : pref;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolved === 'dark');
    // Let charts re-read token colours.
    window.dispatchEvent(new Event('themechange'));
  }, [resolved]);

  const setPref = useCallback((next) => {
    setPrefState(next);
    writePref('theme', next);
  }, []);

  const value = useMemo(() => ({ pref, resolved, setPref }), [pref, resolved, setPref]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
