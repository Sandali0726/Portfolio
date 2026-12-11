import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export const imgUrl = (path) => `${process.env.PUBLIC_URL}/${path}`;

// Full-size image viewer. Esc closes it; arrow keys move between images.
export default function Lightbox({ images, index, title, subtitle, onClose, onMove }) {
  const count = images.length;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && count > 1) onMove(1);
      if (e.key === "ArrowLeft" && count > 1) onMove(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [count, onClose, onMove]);

  const roundButton =
    "h-11 w-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center";
  const stop = (e) => e.stopPropagation();

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/90 flex flex-col items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button onClick={onClose} className={`${roundButton} absolute top-4 right-4`} aria-label="Close">
        <X className="h-6 w-6" />
      </button>

      <img
        src={imgUrl(images[index])}
        alt={subtitle ? `${title} – ${subtitle}` : title}
        onClick={stop}
        className="max-h-[80vh] max-w-full rounded-lg shadow-2xl object-contain"
      />
      <p className="mt-4 text-center text-white" onClick={stop}>
        <span className="font-semibold">{title}</span>
        {subtitle && <span className="text-white/70"> · {subtitle}</span>}
        {count > 1 && (
          <span className="text-white/70">
            {" "}
            · {index + 1} / {count}
          </span>
        )}
      </p>

      {count > 1 && (
        <>
          <button
            onClick={(e) => {
              stop(e);
              onMove(-1);
            }}
            className={`${roundButton} absolute top-1/2 -translate-y-1/2 left-4`}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              stop(e);
              onMove(1);
            }}
            className={`${roundButton} absolute top-1/2 -translate-y-1/2 right-4`}
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </div>
  );
}
