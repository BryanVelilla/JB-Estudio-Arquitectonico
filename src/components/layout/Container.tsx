import { createElement, ReactNode } from "react";
import { cn } from "@/lib/helpers";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export default function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return createElement(
    Tag,
    {
      className: cn(
        "w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20",
        className
      ),
    },
    children
  );
}
