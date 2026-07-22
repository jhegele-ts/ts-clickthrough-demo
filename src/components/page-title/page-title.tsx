"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";

export const PageTitle = () => {
  const pathname = usePathname();

  console.log(pathname);

  const pageTitle = useMemo(() => {
    const titleBase = "ThoughtSpot Click Through Demo";
    if (pathname === "/") return `${titleBase} - Home`;
    if (pathname === "/detailed") return `${titleBase} - Detailed View`;
  }, [pathname]);

  return pageTitle;
};
