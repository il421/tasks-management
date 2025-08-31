import { FunctionComponent, PropsWithChildren, useEffect } from "react";

interface ThemeProviderProps {
  isDark?: boolean;
}
export const ThemeProvider: FunctionComponent<
  PropsWithChildren<ThemeProviderProps>
> = ({ children, isDark }) => {
  useEffect(() => {
    document.documentElement.style.setProperty(
      "color-scheme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);
  return <div className="themeProvider">{children}</div>;
};
