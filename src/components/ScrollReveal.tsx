import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}

// Always keep sections visible at opacity 1 on first paint and SSR pre-rendering
// so content never loads blank while scrolling or for search crawlers.
const ScrollReveal = ({ children, className = "", as = "div" }: ScrollRevealProps) => {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
};

export default ScrollReveal;
