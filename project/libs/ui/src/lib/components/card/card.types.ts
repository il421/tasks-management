import { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  heading?: string;
  description?: string;
  variant?: "info" | "success" | "warning" | "danger";
  onClick?: () => void;
}
