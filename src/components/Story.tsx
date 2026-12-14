import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { slides, type SlideId } from "../data/slides";
import { musicIsOn, setMusic } from "../lib/audio";
import { Deck } from "./Deck";

/**
 * Full-screen stories.
 * Right tap, swipe left, or ArrowRight / Space moves forward.
 * Left tap, swipe right, or ArrowLeft moves back.
 * A held press pauses the timer, the same way Instagram stories do.
 * Autoplay is on unless the URL has ?autoplay=0.
 */
export function Story() {
  const reduce = useReducedMotion();
  const autoplay = new URLSearchParams(window.location.search).get("autoplay") !== "0";
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [sound, setSound] = useState(false);
  const progressRef = useRef(0);
  const pointer = useRef({ x: 0, y: 0, holding: false });
  const holdTimer = useRef<number | null>(null);

  const slide = slides[index];
  const frozen = paused || holding;

  const go = useCallback((step: number) => {
    setIndex((current) => {
      const next = current + step;
      if (next < 0) return 0;
      if (next >= slides.length) return slides.length - 1;
      return next;
    });
  }, []);

  useEffect(() => {
    progressRef.current = 0;
    setProgress(0);
  }, [index]);

  useEffect(() => {
    if (!autoplay || frozen || index === slides.length - 1) return;
    let last = performance.now();
    let frame = 0;
    const duration = slides[index].duration;
    const loop = (now: number) => {
      progressRef.current = Math.min(1, progressRef.current + (now - last) / duration);
      last = now;
      setProgress(progressRef.current);
      if (progressRef.current >= 1) {
        setIndex((current) => Math.min(slides.length - 1, current + 1));
        return;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [autoplay, frozen, index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "BUTTON" || tag === "A" || tag === "INPUT") return;
      if (event.repeat) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") {
        event.preventDefault();
        go(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        go(-1);
      }
    };
    const onReplay = () => setIndex(0);
    window.addEventListener("keydown", onKey);
    window.addEventListener("messi-replay", onReplay);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("messi-replay", onReplay);
    };
  }, [go]);

  function clearHold() {
    if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
    holdTimer.current = null;
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button, a")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = { x: event.clientX, y: event.clientY, holding: false };
    clearHold();
    holdTimer.current = window.setTimeout(() => {
      pointer.current.holding = true;
      setHolding(true);
    }, 200);
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const dx = event.clientX - pointer.current.x;
    const dy = event.clientY - pointer.current.y;
    if (Math.hypot(dx, dy) > 12) clearHold();
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    clearHold();
    const start = pointer.current;
    const wasHold = start.holding;
    pointer.current.holding = false;
    setHolding(false);
    if (wasHold) return;
    if ((event.target as HTMLElement).closest("button, a")) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dy) > 36 && Math.abs(dy) > Math.abs(dx)) return;
    if (dx > 48) go(-1);
    else if (dx < -48) go(1);
    else if (event.clientX < window.innerWidth * 0.28) go(-1);
    else go(1);
  }

  async function onSound() {
    const next = !musicIsOn();
    const on = await setMusic(next);
    setSound(on);
  }

  return (
    <div className={`app ${frozen ? "is-paused" : ""}`}>
      <div className="progress" aria-hidden="true">
        {slides.map((item, itemIndex) => {
          const width = itemIndex < index ? 1 : itemIndex === index ? progress : 0;
          return (
            <span key={item.id}>
              <i style={{ transform: `scaleX(${width})` }} />
            </span>
          );
        })}
      </div>
      <div className="chrome">
        <button type="button" onClick={() => void onSound()}>
          {sound ? "Sound on" : "Sound"}
        </button>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {slides.length}: {slide.label}
      </p>
      {frozen && <p className="paused-flag">Paused</p>}
      <main
        className="stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          clearHold();
          pointer.current.holding = false;
          setHolding(false);
        }}
      >
        <motion.section
            key={slide.id}
            className={`slide ${slide.theme}`}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <Deck id={slide.id as SlideId} />
          </motion.section>
      </main>
    </div>
  );
}
