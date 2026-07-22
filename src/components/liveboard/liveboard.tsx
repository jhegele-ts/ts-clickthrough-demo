"use client";

import { useCallback, useMemo, useRef } from "react";
import { env } from "@/env";
import {
  HostEvent,
  LiveboardEmbed,
  useEmbedRef,
  type MessageCallback,
} from "@thoughtspot/visual-embed-sdk/react";

export interface LiveboardProps {
  lb: "home" | "detailed";
  filters?: TsUpdateFilterEventPayload;
  onStateClicked?: (state: string) => void;
}

export const Liveboard = ({ lb, filters, onStateClicked }: LiveboardProps) => {
  const embedRef = useEmbedRef<typeof LiveboardEmbed>();

  const liveboardId = useMemo(() => {
    if (lb === "home") return env.NEXT_PUBLIC_LB_HOME;
    if (lb === "detailed") return env.NEXT_PUBLIC_LB_DETAILED;
    throw new Error("Unknown liveboard type");
  }, [lb]);

  const filterApplied = useRef(false);

  const handleData = useCallback<MessageCallback>(() => {
    // Using this approach, we have to wait for the liveboard to render
    // and THEN we apply the filters. This means that the liveboard
    // renders twice (we also send queries to the data warehouse two
    // times). If you want to avoid this, you could use runtime filters
    // but the tradeoff there is that the user cannot change/update
    // runtime filters.
    if (filters && !filterApplied.current) {
      filterApplied.current = true;
      embedRef.current.trigger(HostEvent.UpdateFilters, filters);
    }
  }, [filters, embedRef]);

  const handleVizPointClick = useCallback<MessageCallback>(
    (payload) => {
      const data = payload.data as TsVizPointClickPayloadData;
      if (data.vizId === env.NEXT_PUBLIC_CLICK_ANSWER) {
        if (onStateClicked) {
          onStateClicked(data.clickedPoint.selectedAttributes[0].value);
        }
      }
    },
    [onStateClicked],
  );

  return (
    <LiveboardEmbed
      liveboardId={liveboardId}
      onData={handleData}
      ref={embedRef}
      isLiveboardMasterpiecesEnabled={true}
      onVizPointClick={handleVizPointClick}
      // If you want to use runtime filters, the LiveboardEmbed
      // component does have a runtimeFilters property
    />
  );
};
