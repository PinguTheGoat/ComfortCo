import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";

export function ScrollProvider({ children }: { children: ReactNode }) {
  return <ReactLenis root>{children}</ReactLenis>;
}
