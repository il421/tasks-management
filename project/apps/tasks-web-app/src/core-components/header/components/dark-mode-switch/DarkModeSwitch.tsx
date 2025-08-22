import { Toggle } from "@project/ui";
import { useCoreStore } from "../../../../stores/use-core-store";
import { FunctionComponent } from "react";
import styles from "./dark-mode-switch.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

export const DarkModeSwitch: FunctionComponent = () => {
  const { isDarkTheme, toggleDarkTheme } = useCoreStore();

  const icon = isDarkTheme ? faMoon : faSun;
  const iconClassName = isDarkTheme ? styles.darkIcon : styles.lightIcon;

  return (
    <div className={styles.darkSwitch}>
      <FontAwesomeIcon
        icon={icon}
        className={iconClassName}
        onClick={toggleDarkTheme}
      />
      <Toggle checked={isDarkTheme} onChange={toggleDarkTheme} />
    </div>
  );
};
