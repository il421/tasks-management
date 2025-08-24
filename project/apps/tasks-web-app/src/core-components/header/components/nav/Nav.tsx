import { FunctionComponent } from "react";
import { Button } from "@project/ui";
import styles from "./nav.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { NavItem } from "./nav.types";

export const Nav: FunctionComponent = () => {
  const { pathname } = useLocation();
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
          const isActive = pathname.replace("/", "") === i.path;
          return (
            <li key={i.path}>
              <Button
                asLink
                className={styles.navItem}
                onClick={() => navigate(i.path)}
                type="button"
              >
                {i.title.toUpperCase()}
                {isActive && (
                  <span
                    className={`${styles.navItemActive} animate__animated animate__fadeIn`}
                  />
                )}
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
