import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "./Button.css";

type ButtonProps = {
  to: string; // which page it goes to, e.g. "/studio"
  children: ReactNode; // the text inside the button
  variant?: "primary" | "secondary" | "ghost";
};

function Button({ to, children, variant = "primary" }: ButtonProps) {
  return (
    <Link to={to} className={`button button--${variant}`}>
      {children}
    </Link>
  );
}

export default Button;