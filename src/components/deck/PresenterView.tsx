"use client";

import { ArrowLeft, ArrowRight, ArrowsOut, Monitor, Timer } from "@phosphor-icons/react";
import { MotionConfig } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { speakerFor } from "@/content/config";
import { asset } from "@/lib/asset";
import { Button } from "./Button";
import { notesForStep } from "./NotesPanel";
import { slides, type SlideDefinition } from "./slides";
import { StagePreview } from "./StagePreview";
import { advance, useDeckNavigation } from "./useDeckNavigation";
import { toggleFullscreen } from "./usePresenterKeys";

/** The talk has to land between 5 and 7 minutes. */
const TALK = { minSeconds: 5 * 60, maxSeconds: 7 * 60 };

function useTalkTimer() {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (startedAt === null) return;
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [startedAt]);

  const start = () => {
    setSeconds(0);
    setStartedAt(Date.now());
  };
  return { seconds, running: startedAt !== null, start };
}

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function timerTone(seconds: number) {
  if (seconds >= TALK.maxSeconds) return "bg-ember text-ink";
  if (seconds >= TALK.minSeconds) return "text-accent";
  return "text-ink";
}

function stepLabel(slide: SlideDefinition, step: number) {
  return slide.steps > 1 ? `, step ${step + 1} of ${slide.steps}` : "";
}

function NotesColumn({ slide, index, step }: { slide: SlideDefinition; index: number; step: number }) {
  const speaker = speakerFor(index + 1);
  return (
    <section aria-label="Speaker notes" className="flex min-h-0 flex-col">
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1 className="text-3xl font-bold text-ink">
          {index + 1}. {slide.name}
        </h1>
        {slide.steps > 1 && (
          <p className="text-lg font-semibold text-ink-muted figures-tabular">
            Step {step + 1} of {slide.steps}
          </p>
        )}
        {speaker && <p className="text-lg font-semibold text-accent">{speaker} presents</p>}
      </header>
      <div className="mt-6 min-h-0 flex-1 space-y-6 overflow-y-auto pr-4 text-3xl leading-snug text-ink select-text">
        {notesForStep(slide, step).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

function TalkTimer() {
  const { seconds, running, start } = useTalkTimer();
  return (
    <div className="flex items-center gap-3">
      <p className={`rounded-full px-3 py-1 text-3xl font-semibold figures-tabular ${timerTone(seconds)}`} aria-live="off">
        {clock(seconds)}
      </p>
      <Button onClick={start}>
        <Timer size={18} weight="bold" aria-hidden />
        {running ? "Restart the timer" : "Start the timer"}
      </Button>
    </div>
  );
}

export function PresenterView() {
  const stepCounts = useMemo(() => slides.map((slide) => slide.steps), []);
  const position = useDeckNavigation(stepCounts);
  const { index, step, move, ready } = position;
  const slide = slides[index];
  const next = advance(position, stepCounts);
  const atEnd = next.index === index && next.step === step;
  const nextSlide = slides[next.index];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "f" || event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      toggleFullscreen();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!ready) return <main className="fixed inset-0 bg-paper-sunken" />;

  return (
    <MotionConfig reducedMotion="user">
      <main className="fixed inset-0 grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-10 bg-paper-sunken p-10 text-ink">
        <NotesColumn slide={slide} index={index} step={step} />
        <section aria-label="Slides" className="flex min-h-0 flex-col gap-6">
          <StagePreview slide={slide} step={step} className="shadow-float ring-2 ring-accent" />
          <div className="grid grid-cols-2 gap-6">
            <figure>
              {atEnd ? (
                <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-paper text-lg text-ink-muted">End of the deck</div>
              ) : (
                <StagePreview slide={nextSlide} step={next.step} className="opacity-80" />
              )}
              <figcaption className="mt-2 text-base text-ink-muted">
                {atEnd ? "This is the last slide." : `Up next: ${next.index + 1}. ${nextSlide.name}${stepLabel(nextSlide, next.step)}`}
              </figcaption>
            </figure>
            <div className="flex flex-col gap-4">
              <TalkTimer />
              <p className="text-base text-ink-muted">Aim for 5 to 7 minutes. The clock turns gold at 5:00 and red at 7:00.</p>
              <div className="mt-auto flex flex-wrap gap-2">
                <Button variant="solid" onClick={() => move(-1)} disabled={index === 0 && step === 0}>
                  <ArrowLeft size={18} weight="bold" aria-hidden />
                  Back
                </Button>
                <Button variant="solid" onClick={() => move(1)} disabled={atEnd}>
                  Next
                  <ArrowRight size={18} weight="bold" aria-hidden />
                </Button>
                <Button href={asset(`/#${index + 1}`)}>
                  <Monitor size={18} weight="bold" aria-hidden />
                  Open the slides for the audience
                </Button>
                <Button onClick={toggleFullscreen}>
                  <ArrowsOut size={18} weight="bold" aria-hidden />
                  Full screen
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
