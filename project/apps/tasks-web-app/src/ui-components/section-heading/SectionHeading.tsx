import { FunctionComponent, PropsWithChildren } from "react";
import styles from "./section-heading.module.css";

export interface SectionHeadingProps extends PropsWithChildren {}
export const SectionHeading: FunctionComponent<SectionHeadingProps> = (
  props
) => {
  return <h2 className={styles.title}>{props.children}</h2>;
};
