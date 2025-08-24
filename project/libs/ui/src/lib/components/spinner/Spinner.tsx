import React from "react";
import styles from "./spinner.module.css";

interface SpinnerProps {
  size?: number; // px
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 32 }) => {
  return (
    <div
      className={styles.spinner}
      style={{ width: size, height: size, borderWidth: size / 8 }}
    />
  );
};
