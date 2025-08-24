import logo from "../../../../assets/fb-logo.svg";
import { FunctionComponent } from "react";
import styles from "./logo.module.css";

export const Logo: FunctionComponent = () => {
  return (
    <div>
      <img src={logo} alt="Company logo" />
      <h1 className={styles.title}>tasks management</h1>
    </div>
  );
};
