import { cn } from "@/lib/utils";

interface AppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
}

const AppButton = ({
  variant = "primary",
  fullWidth = true,
  className,
  children,
  ...props
}: AppButtonProps) => {
  return (
    <button
      className={cn(
        "rounded-2xl py-4 text-base font-semibold transition-all active:scale-[0.98]",
        fullWidth && "w-full",
        variant === "primary" &&
          "bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90",
        variant === "secondary" &&
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        variant === "ghost" &&
          "bg-transparent text-primary hover:bg-accent",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default AppButton;
