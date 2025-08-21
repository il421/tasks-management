import { FunctionComponent } from "react";
import { Button } from "@project/ui";
import { useNavigate } from "react-router-dom";
import styles from "./not-found.module.css";

export const NotFound: FunctionComponent = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.notFound}>
      <h2 className={styles.title}>Oops! Page Not Found ;(</h2>
      <p className={styles.text}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button onClick={() => navigate("../agenda")} asLink>
        Go back to your agenda
      </Button>
    </div>
  );
};
