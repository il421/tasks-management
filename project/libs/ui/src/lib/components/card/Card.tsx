import { FunctionComponent, useMemo } from "react";
import styles from "./card.module.css";
import { CardProps } from "./card.types";

export const Card: FunctionComponent<CardProps> = ({
  heading,
  children,
  description,
  className = "",
  variant,
  onClick,
  ...rest
}) => {
  const cardStyles = useMemo(() => {
    switch (variant) {
      case "info":
        return styles.cardInfo;
      case "success":
        return styles.cardSuccess;
      case "warning":
        return styles.cardWarning;
      case "danger":
        return styles.cardDanger;
      default:
        return undefined;
    }
  }, [variant]);

  return (
    <article
      className={`${cardStyles} ${className}`}
      onClick={onClick}
      {...rest}
      role="listitem"
    >
      {heading && <h3 className={styles.heading}>{heading}</h3>}
      {description && <p className={styles.desc}>{description}</p>}
      <div className={styles.content}>{children}</div>
    </article>
  );
};
