import { FunctionComponent } from "react";
import styles from "./header.module.css";
import { Nav } from "./components/nav/Nav";
import { DarkModeSwitch } from "./components/dark-mode-switch/DarkModeSwitch";
import { Logo } from "./components/logo/Logo";
import { Notifications } from "./components/notifications/Notifications";

export const Header: FunctionComponent = () => {
  return (
    <header className={styles.header}>
      <Logo />
      <DarkModeSwitch />
      <Nav />
      <Notifications />
    </header>
  );
};
