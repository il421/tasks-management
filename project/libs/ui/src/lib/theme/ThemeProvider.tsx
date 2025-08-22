import { FunctionComponent, PropsWithChildren } from "react";
import styles from "../global-styles/variables.module.css";

interface ThemeProviderProps {
  isDark?: boolean;
}
export const ThemeProvider: FunctionComponent<
  PropsWithChildren<ThemeProviderProps>
> = ({ children, isDark }) => {
  return (
    <div
      className={`${styles.themeProvider} ${isDark ? styles.darkTheme : ""}`}
    >
      {children}
    </div>
  );
};
