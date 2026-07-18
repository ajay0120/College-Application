import { forwardRef, InputHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}

        <div
          className={clsx(
            "flex items-center rounded-xl border bg-white/80 backdrop-blur-sm transition-all",
            error
              ? "border-red-500 focus-within:ring-2 focus-within:ring-red-300"
              : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200"
          )}
        >
          {leftIcon && (
            <div className="pl-4 text-slate-500">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            className={clsx(
              "w-full bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-400",
              className
            )}
            {...props}
          />

          {rightIcon && (
            <div className="pr-4 text-slate-500">
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p className="mt-1 text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;