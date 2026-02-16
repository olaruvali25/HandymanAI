import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type PrimaryFlowButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
};

const PrimaryFlowButton = React.forwardRef<
  HTMLButtonElement,
  PrimaryFlowButtonProps
>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      className={cn(
        "group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-xl border border-[#e8dfd3] bg-white px-5 text-sm font-semibold text-[var(--text)] shadow-[0_10px_24px_-18px_rgba(17,24,39,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-18px_rgba(17,24,39,0.55)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]/35 focus-visible:outline-none active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(120deg,rgba(255,122,26,0.16),rgba(255,122,26,0)_45%)] before:opacity-90",
        className,
      )}
      {...props}
    />
  );
});

PrimaryFlowButton.displayName = "PrimaryFlowButton";

export { PrimaryFlowButton };
