import { FunctionComponent } from "react";
import { Button } from "@project/ui";
import styles from "./nav.module.css";
import { useNavigate } from "react-router-dom";
import { NavItem } from "./nav.types";

export const Nav: FunctionComponent = () => {
  const navigate = useNavigate();
  const navItems: NavItem[] = [
    { path: "agenda", title: "agenda" },
    { path: "tasks", title: "tasks" },
    { path: "tasks/add", title: "new task" },
  ];

  return (
    <nav className={styles.nav}>
      <ul className={styles.navWrapper}>
        {navItems.map((i) => {
          return (
            <li key={i.path}>
              <Button
                asLink
                className={styles.navItem}
                onClick={() => navigate(i.path)}
              >
                {i.title.toUpperCase()}
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
