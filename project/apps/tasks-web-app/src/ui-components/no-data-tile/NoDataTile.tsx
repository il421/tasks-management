import { FunctionComponent } from "react";
import styles from "./no-data-tile.module.css";
interface NoDataTileProps {
  text: string;
  className?: string;
}

export const NoDataTile: FunctionComponent<NoDataTileProps> = ({
  text,
  className = "",
}) => {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      <span className={styles.title}>{text}</span>
    </div>
  );
};
