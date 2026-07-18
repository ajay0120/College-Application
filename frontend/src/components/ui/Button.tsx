import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

  const styles = {
    primary:
      "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg hover:-translate-y-0.5 hover:shadow-xl",

    secondary:
      "bg-white/70 backdrop-blur border border-white/30 text-slate-800 hover:bg-white",

    outline:
      "border border-slate-300 bg-transparent text-slate-800 hover:bg-slate-100",

    ghost:
      "bg-transparent text-slate-700 hover:bg-slate-100",
  };

  return (
    <button
      className={clsx(
        base,
        styles[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}