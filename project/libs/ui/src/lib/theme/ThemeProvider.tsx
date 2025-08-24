import { FunctionComponent, PropsWithChildren } from "react";
import "../global-styles/variables.css";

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
