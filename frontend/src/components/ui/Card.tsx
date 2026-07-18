import { HTMLAttributes } from "react";
import clsx from "clsx";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export default function Card({
  children,
  glass = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-3xl border p-6 transition-all duration-300",
        glass
          ? "border-white/30 bg-white/60 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,98,254,0.12)]"
          : "border-slate-200 bg-white shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}