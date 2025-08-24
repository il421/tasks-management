import { FunctionComponent, PropsWithChildren } from "react";

interface ThemeProviderProps {
  isDark?: boolean;
}
export const ThemeProvider: FunctionComponent<
  PropsWithChildren<ThemeProviderProps>
> = ({ children, isDark }) => {
  return (
    <div className={`themeProvider ${isDark ? "darkTheme" : ""}`}>
      {children}
    </div>
  );
};
