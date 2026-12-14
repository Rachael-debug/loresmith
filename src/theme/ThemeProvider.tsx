import { useEffect, useState, type ReactNode } from "react";
import {
  ThemeContext,
  applyThemeToDocument,
  themes,
  type ThemeId,
} from "./theme";

export function ThemeProvider({
  children,
  initialThemeId = "dark-fantasy",
}: {
  children: ReactNode;
  initialThemeId?: ThemeId;
}) {
  const [themeId, setThemeId] = useState<ThemeId>(initialThemeId);
  const theme = themes[themeId];

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeId, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
}
