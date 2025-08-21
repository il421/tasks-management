import { FunctionComponent, PropsWithChildren } from "react";
import styles from "./card.module.css";

interface CardProps extends PropsWithChildren {
  heading: string;
  description?: string;
  className?: string;
}

export const Card: FunctionComponent<CardProps> = ({
  heading,
  children,
  description,
  className = "",
}) => {
  return (
    <article className={`${styles.card} ${className}`}>
      <h3 className={styles.heading}>{heading}</h3>
      <p className={styles.desc}>{description}</p>
      <div className={styles.content}>{children}</div>
    </article>
  );
};
