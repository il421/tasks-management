import { FunctionComponent } from "react";
import { Spinner } from "@project/ui";
import styles from "./loader.module.css";

interface LoaderProps {
  title: string;
}
export const Loader: FunctionComponent<LoaderProps> = ({ title }) => {
  return (
    <div className={styles.wrapper}>
      <Spinner />
      <span className={styles.title}>{title}</span>
    </div>
  );
};
