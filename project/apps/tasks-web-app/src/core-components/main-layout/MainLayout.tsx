import { FunctionComponent } from "react";
import { ThemeProvider } from "@project/ui";
import { useCoreStore } from "../../stores/use-core-store";
import { Header } from "../header/Header";
import styles from "./main-layout.module.css";
import { Outlet } from "react-router-dom";

export const MainLayout: FunctionComponent = () => {
  const { isDarkTheme } = useCoreStore();
  return (
    <ThemeProvider isDark={isDarkTheme}>
      <div className={styles.mainGrid}>
        <Header />
        <main className={styles.main}>
          <div className={styles.wrapper}>
            <Outlet />
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
};
