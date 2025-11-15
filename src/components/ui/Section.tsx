import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id?: string;
}

export const Section = ({
  id,
  className,
  children,
  ...props
}: SectionProps) => (
  <section
    id={id}
    className={cn("py-20 px-6 md:px-12 lg:px-24", className)}
    {...props}
  >
    <div className="mx-auto max-w-7xl">{children}</div>
  </section>
);