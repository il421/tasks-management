import logo from "../../../../assets/fb-logo.svg";
import { FunctionComponent } from "react";
import styles from "./logo.module.css";
import { useNavigate } from "react-router-dom";

export const Logo: FunctionComponent = () => {
  const navigate = useNavigate();
  return (
    <a
      className={styles.link}
      onClick={() => {
        navigate("..");
      }}
    >
      <img src={logo} alt="Company logo" />
      <h1 className={styles.title}>tasks management</h1>
    </a>
  );
};
