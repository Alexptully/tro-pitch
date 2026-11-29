"use client";

import { useEffect, useRef } from "react";

/**
 * Keeps every open deck tab (the audience screen and the presenter view) on the same slide and step.
 * Tabs talk over a BroadcastChannel, which only reaches tabs of the same site in the same browser.
 */
const CHANNEL_NAME = "tro-deck-position";

export type PositionOrigin = "initial" | "local" | "remote";
type SyncedPosition = { index: number; step: number; origin: PositionOrigin; ready: boolean };
type DeckMessage = { type: "position"; index: number; step: number } | { type: "hello" };

function sendPosition(channel: BroadcastChannel, position: SyncedPosition) {
  channel.postMessage({ type: "position", index: position.index, step: position.step } satisfies DeckMessage);
}

export function useDeckSync(position: SyncedPosition, applyRemote: (index: number, step: number) => void) {
  const channelRef = useRef<BroadcastChannel | null>(null);
  const latest = useRef(position);

  useEffect(() => {
    latest.current = position;
  }, [position]);

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channelRef.current = channel;

    channel.onmessage = (event: MessageEvent<DeckMessage>) => {
      const message = event.data;
      if (message.type === "position") {
        applyRemote(message.index, message.step);
        return;
      }
      if (latest.current.ready) sendPosition(channel, latest.current);
    };
    // A tab that just opened asks the others where the deck is, instead of pulling them back to slide 1.
    channel.postMessage({ type: "hello" } satisfies DeckMessage);

    return () => {
      channel.close();
      channelRef.current = null;
    };
  }, [applyRemote]);

  // Only moves made in this tab go out, so a position received from another tab is never echoed back.
  useEffect(() => {
    if (position.origin !== "local" || !channelRef.current) return;
    sendPosition(channelRef.current, position);
  }, [position]);
}
