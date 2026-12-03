import { createContext, useContext, useEffect, useState } from 'react';

const PreferencesContext = createContext(null);
const STORAGE_KEY = 'rosishcast-temperature-unit';

export function PreferencesProvider({ children }) {
  const [unit, setUnit] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'fahrenheit' ? 'fahrenheit' : 'celsius';
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, unit);
  }, [unit]);

  return <PreferencesContext.Provider value={{ unit, setUnit }}>
    {children}
  </PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider');
  return context;
}
