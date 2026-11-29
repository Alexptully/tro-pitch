"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { useDeckSync, type PositionOrigin } from "./useDeckSync";

export type DeckPosition = { index: number; step: number; direction: 1 | -1; ready: boolean; origin: PositionOrigin };

const SWIPE_DISTANCE_PX = 60;
const INTERACTIVE_SELECTOR = "a, button, input, [data-interactive]";

function clampIndex(index: number, slideCount: number) {
  return Math.min(Math.max(index, 0), slideCount - 1);
}

function slideIndexFromHash(slideCount: number) {
  const slideNumber = Number.parseInt(window.location.hash.slice(1), 10);
  return Number.isFinite(slideNumber) ? clampIndex(slideNumber - 1, slideCount) : 0;
}

function moveTo(current: DeckPosition, requested: number, slideCount: number, step = 0): DeckPosition {
  const index = clampIndex(requested, slideCount);
  if (index === current.index) return current;
  return { ...current, index, step, direction: index > current.index ? 1 : -1 };
}

export function advance(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.step < stepCounts[current.index] - 1) return { ...current, step: current.step + 1, direction: 1 };
  return moveTo(current, current.index + 1, stepCounts.length);
}

function retreat(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.step > 0) return { ...current, step: current.step - 1, direction: -1 };
  const previous = clampIndex(current.index - 1, stepCounts.length);
  return moveTo(current, previous, stepCounts.length, stepCounts[previous] - 1);
}

/** Tags a move made in this tab so it gets shared with the other tabs. Returns the same object when nothing moved. */
function markLocal(current: DeckPosition, next: DeckPosition): DeckPosition {
  if (next === current) return current;
  return { ...next, origin: "local" };
}

function fromRemote(current: DeckPosition, index: number, step: number): DeckPosition {
  if (current.index === index && current.step === step) return current;
  return { ...current, index, step, direction: index > current.index || (index === current.index && step > current.step) ? 1 : -1, ready: true, origin: "remote" };
}

function startsOnControl(event: PointerEvent | MouseEvent) {
  return event.target instanceof Element && event.target.closest(INTERACTIVE_SELECTOR) !== null;
}

function hasModifier(event: KeyboardEvent) {
  return event.metaKey || event.ctrlKey || event.altKey;
}

export function useDeckNavigation(stepCounts: number[]) {
  const slideCount = stepCounts.length;
  const [position, setPosition] = useState<DeckPosition>({ index: 0, step: 0, direction: 1, ready: false, origin: "initial" });
  const pointerStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => setPosition((current) => markLocal(current, moveTo(current, index, slideCount))), [slideCount]);
  const step = useCallback(
    (offset: 1 | -1) => setPosition((current) => markLocal(current, offset === 1 ? advance(current, stepCounts) : retreat(current, stepCounts))),
    [stepCounts],
  );
  const applyRemote = useCallback((index: number, remoteStep: number) => setPosition((current) => fromRemote(current, index, remoteStep)), []);
  useDeckSync(position, applyRemote);

  useEffect(() => {
    const followHash = () => setPosition((current) => ({ ...moveTo(current, slideIndexFromHash(slideCount), slideCount), ready: true }));
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [slideCount]);

  useEffect(() => {
    if (!position.ready) return;
    window.history.replaceState(null, "", `#${position.index + 1}`);
  }, [position.ready, position.index]);

  useEffect(() => {
    const actions: Record<string, () => void> = {
      ArrowRight: () => step(1),
      ArrowDown: () => step(1),
      PageDown: () => step(1),
      " ": () => step(1),
      Enter: () => step(1),
      ArrowLeft: () => step(-1),
      ArrowUp: () => step(-1),
      PageUp: () => step(-1),
      Backspace: () => step(-1),
      Home: () => goTo(0),
      End: () => goTo(slideCount - 1),
    };

    function handleKeyDown(event: KeyboardEvent) {
      const action = actions[event.key];
      if (!action || hasModifier(event)) return;
      event.preventDefault();
      action();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, step, slideCount]);

  const handlePointerDown = useCallback((event: PointerEvent) => {
    pointerStart.current = event.button === 0 && !startsOnControl(event) ? event.clientX : null;
  }, []);

  const handlePointerUp = useCallback(
    (event: PointerEvent) => {
      const startX = pointerStart.current;
      pointerStart.current = null;
      if (startX === null) return;
      const travel = event.clientX - startX;
      const isSwipe = Math.abs(travel) >= SWIPE_DISTANCE_PX;
      step(isSwipe && travel > 0 ? -1 : 1);
    },
    [step],
  );

  const handleContextMenu = useCallback(
    (event: MouseEvent) => {
      if (startsOnControl(event)) return;
      event.preventDefault();
      step(-1);
    },
    [step],
  );

  return { ...position, goTo, move: step, handlePointerDown, handlePointerUp, handleContextMenu };
}
