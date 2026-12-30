import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 ease-out enabled:active:scale-[0.96] disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
        action: "bg-action text-action-foreground hover:bg-action-hover",
        ink: "bg-foreground text-background hover:bg-foreground/90",
        outline:
          "border border-border-strong bg-transparent text-foreground hover:border-foreground hover:bg-surface",
        secondary: "bg-surface text-foreground hover:bg-border/60",
        ghost: "bg-transparent text-foreground hover:bg-surface",
        link: "bg-transparent text-foreground underline-offset-4 hover:underline",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        default: "h-10 px-5 text-sm",
        lg: "h-11 px-7 text-sm",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);
