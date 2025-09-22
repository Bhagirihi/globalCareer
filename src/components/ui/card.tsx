// // components/ui/card.tsx
// "use client";

// import { ReactNode } from "react";
// import { cn } from "@/lib/utils"; // Utility to merge Tailwind classes (optional)

// interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
//   children: ReactNode;
//   className?: string;
// }

// export function Card({ children, className = "", ...props }: CardProps) {
//   return (
//     <div
//       {...props}
//       data-aos="fade-up"
//       data-aos-delay="100"
//       data-aos-duration="600"
//       className={cn(
//         "rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out",
//         className
//       )}
//     >
//       {children}
//     </div>
//   );
// }

// export default Card;
import * as React from "react";
import { cn } from "@/lib/utils";

export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-md",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6", className)} {...props} />
));
CardContent.displayName = "CardContent";
