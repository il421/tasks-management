import { Toggle } from "@project/ui";
import { useCoreStore } from "../../../../stores";
import { FunctionComponent } from "react";
import styles from "./dark-mode-switch.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

export const DarkModeSwitch: FunctionComponent = () => {
  const { isDarkTheme, toggleDarkTheme } = useCoreStore();

  const icon = isDarkTheme ? faMoon : faSun;
  const iconClassName = isDarkTheme ? styles.darkIcon : styles.lightIcon;

  const toggleMode = (event: any) => {
    event?.preventDefault();
    event?.stopPropagation();
    toggleDarkTheme();
  };

  return (
    <div className={styles.darkSwitch}>
      <FontAwesomeIcon
        icon={icon}
        className={iconClassName}
        onClick={toggleMode}
      />
      <Toggle
        checked={isDarkTheme}
        onChange={toggleDarkTheme}
        className={styles.toggle}
      />
    </div>
  );
};
