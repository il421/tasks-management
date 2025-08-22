import { PropsWithChildren } from "react";

export interface CardProps extends PropsWithChildren {
  heading?: string;
  description?: string;
  className?: string;
  variant?: "info" | "success" | "warning" | "danger";
  onClick?: () => void;
}
