import { FunctionComponent } from "react";
import styles from "./header.module.css";
import { Nav } from "./components/nav/Nav";
import { DarkModeSwitch } from "./components/dark-mode-switch/DarkModeSwitch";
import { Logo } from "./components/logo/Logo";

export const Header: FunctionComponent = () => {
  return (
    <header className={styles.header}>
      <Logo />
      <Nav />
      <DarkModeSwitch />
      <h1 className={styles.title}>TASKS MANAGEMENT</h1>
    </header>
  );
};
