import { cva, type VariantProps } from "class-variance-authority";

export const vayusetuButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Emergency/SOS variant
        emergency: "bg-emergency text-white hover:bg-emergency/90 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200",
        
        // Success/Safety variant  
        success: "bg-safety text-white hover:bg-safety/90 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200",
        
        // Odisha Cultural Primary
        odisha: "bg-gradient-to-r from-odisha-orange to-bay-blue text-white hover:from-odisha-orange-dark hover:to-bay-blue-dark shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200",
        
        // Role selection variants
        "role-user": "bg-bay-blue text-white hover:bg-bay-blue-dark border-2 border-transparent hover:border-bay-blue-light shadow-lg hover:shadow-xl transition-all duration-200",
        "role-government": "bg-odisha-orange text-white hover:bg-odisha-orange-dark border-2 border-transparent hover:border-odisha-orange-light shadow-lg hover:shadow-xl transition-all duration-200",
        "role-donor": "bg-safety text-white hover:bg-safety-light border-2 border-transparent hover:border-safety shadow-lg hover:shadow-xl transition-all duration-200",
        
        // Outline variants with cultural colors
        "outline-emergency": "border-2 border-emergency text-emergency hover:bg-emergency hover:text-white transition-all duration-200",
        "outline-odisha": "border-2 border-odisha-orange text-odisha-orange hover:bg-odisha-orange hover:text-white transition-all duration-200",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-lg px-8",
        xl: "h-12 rounded-lg px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "odisha",
      size: "default",
    },
  }
);

export type VayusetuButtonVariants = VariantProps<typeof vayusetuButtonVariants>;