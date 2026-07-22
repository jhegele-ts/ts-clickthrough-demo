"use client";

import { useEffect, useState } from "react";
import { AuthType, init } from "@thoughtspot/visual-embed-sdk/react";
import { env } from "@/env";

export const TsInit = ({ children }: { children: React.ReactNode }) => {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      init({
        thoughtSpotHost: env.NEXT_PUBLIC_TS_HOST,
        // We skip auth altogether for convenience. This demo will only work
        // if you are actively logged into ThoughtSpot in another tab.
        authType: AuthType.None,
      });
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Show nothing before we initialize ThoughtSpot. This prevents trying to
  // render a ThoughtSpot object prior to initializing the SDK.
  if (!isInitialized) return null;

  // If we're initialized, show the children
  return children;
};
