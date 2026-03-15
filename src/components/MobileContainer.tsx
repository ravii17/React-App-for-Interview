import { cn } from "@/lib/utils";

interface MobileContainerProps {
  children: React.ReactNode;
  className?: string;
}

const MobileContainer = ({ children, className }: MobileContainerProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50">
      <div
        className={cn(
          "relative mx-auto flex h-[812px] w-[390px] flex-col overflow-hidden rounded-[2.5rem] border border-border bg-background shadow-2xl",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
};

export default MobileContainer;
