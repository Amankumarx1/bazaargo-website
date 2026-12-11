import type { ReactNode } from "react";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MotionReveal({ children, className = "" }: MotionRevealProps) {
  return <div className={className}>{children}</div>;
}
