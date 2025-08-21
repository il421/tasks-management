import styles from "./logo.module.css";
import logo from "../../../../assets/fb-logo.svg";
import { FunctionComponent } from "react";

export const Logo: FunctionComponent = () => {
  return (
    <div className={styles.logoWrapper}>
      <img src={logo} alt="Company logo" />
      <h1 className={styles.title}>TASKS MANAGEMENT</h1>
    </div>
  );
};
