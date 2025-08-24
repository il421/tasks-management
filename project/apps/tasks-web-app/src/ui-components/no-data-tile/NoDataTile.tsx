import { FunctionComponent } from "react";
import styles from "./no-data-tile.module.css";
interface NoDataTileProps {
  text: string;
}

export const NoDataTile: FunctionComponent<NoDataTileProps> = ({ text }) => {
  return (
    <div className={styles.wrapper}>
      <span className={styles.title}>{text}</span>
    </div>
  );
};
