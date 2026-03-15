import { useState } from "react";
import { cn } from "@/lib/utils";

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const FloatingInput = ({ label, className, ...props }: FloatingInputProps) => {
  const [focused, setFocused] = useState(false);
  const hasValue = Boolean(props.value);
  const isActive = focused || hasValue;

  return (
    <div className="relative">
      <input
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={cn(
          "peer w-full rounded-xl border bg-background px-4 pb-3 pt-6 text-base text-foreground outline-none transition-colors",
          focused ? "border-primary ring-1 ring-primary/30" : "border-border",
          className
        )}
        placeholder=""
      />
      <label
        className={cn(
          "pointer-events-none absolute left-4 transition-all",
          isActive
            ? "top-2 text-xs text-primary font-medium"
            : "top-1/2 -translate-y-1/2 text-base text-muted-foreground"
        )}
      >
        {label}
      </label>
    </div>
  );
};

export default FloatingInput;
