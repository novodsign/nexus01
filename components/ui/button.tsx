import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative group",
    {
        variants: {
            variant: {
                default: "bg-primary text-black hover:bg-primary/90",
                destructive: "bg-red-500 text-white hover:bg-red-500/90",
                outline: "border border-white/20 bg-transparent hover:bg-white/10 text-white",
                secondary: "bg-secondary text-white hover:bg-secondary/80",
                ghost: "hover:bg-white/10 text-white",
                link: "text-white hover:text-accent underline-offset-4 uppercase tracking-wider font-bold",
                nexus: "bg-accent-gradient text-black hover:opacity-90 uppercase tracking-wider font-bold rounded-none px-8",
            },
            size: {
                default: "h-12 px-8 py-2",
                sm: "h-9 px-3",
                lg: "h-14 px-10 text-base",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "nexus",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, children, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            >
                {variant === 'nexus' && (
                    <>
                        <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:w-3 group-hover:h-3" />
                        <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:w-3 group-hover:h-3" />
                        <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:w-3 group-hover:h-3" />
                        <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:w-3 group-hover:h-3" />
                    </>
                )}
                {children}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
