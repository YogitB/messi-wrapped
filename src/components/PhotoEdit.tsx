import { useReducedMotion } from "framer-motion";
import { useState, type PointerEvent } from "react";
import { photoById, photoUrl, type PhotoCredit } from "../data/images";

export type Treatment = "duotone" | "halftone" | "glitch" | "grain" | "cutout";

/**
 * The "edits" are CSS and a little pointer parallax.
 * The file on disk stays the photograph. The treatment is the frame.
 */
export function PhotoEdit({
  id,
  treatment,
  className = "",
}: {
  id: string;
  treatment: Treatment;
  className?: string;
}) {
  const photo = photoById(id);
  const reduce = useReducedMotion();
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const src = photoUrl(photo);

  function onMove(event: PointerEvent<HTMLElement>) {
    if (reduce) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    setShift({ x: x * 14, y: y * 10 });
  }

  return (
    <figure
      className={`photo photo-${treatment} ${className}`}
      onPointerMove={onMove}
      onPointerLeave={() => setShift({ x: 0, y: 0 })}
      style={{ transform: `translate(${shift.x}px, ${shift.y}px)` }}
    >
      <img src={src} alt={photo.alt} draggable={false} />
      {treatment === "glitch" && (
        <>
          <img className="split split-r" src={src} alt="" />
          <img className="split split-b" src={src} alt="" />
        </>
      )}
      <figcaption className="sr-only">{caption(photo)}</figcaption>
    </figure>
  );
}

function caption(photo: PhotoCredit): string {
  const editor = photo.editor ? ` Derivative: ${photo.editor}.` : "";
  return `${photo.author}, ${photo.taken}. ${photo.license}.${editor}`;
}
