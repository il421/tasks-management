import { FunctionComponent } from "react";
import styles from "./home-screen.module.css";

export const HomeScreen: FunctionComponent = () => {
  return (
    <section className={styles.wrapper}>
      <h2 className={`${styles.title} animate__animated animate__bounceInLeft`}>
        Welcome to tasks management system
      </h2>
      <span
        className={`${styles.subtitle} animate__animated animate__bounceInRight`}
      >
        Design by Ilya Suglobov
      </span>
    </section>
  );
};
