import React, { useEffect, useState } from "react";
import { HeartHandshake, Images, X, ChevronLeft, ChevronRight } from "lucide-react";
import { volunteering } from "../data";
import { SectionTitle } from "./ui";

const imgUrl = (path) => `${process.env.PUBLIC_URL}/${path}`;

// Full-size image viewer. Esc closes it; arrow keys move between images.
function Lightbox({ item, index, onClose, onMove }) {
  const count = item.images.length;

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

  const navButton =
    "absolute top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center";

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/90 flex flex-col items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.event} images`}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center"
        aria-label="Close"
      >
        <X className="h-6 w-6" />
      </button>

      <img
        src={imgUrl(item.images[index])}
        alt={`${item.role} – ${item.event}`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] max-w-full rounded-lg shadow-2xl object-contain"
      />
      <p className="mt-4 text-center text-white" onClick={(e) => e.stopPropagation()}>
        <span className="font-semibold">{item.event}</span>
        <span className="text-white/70"> · {item.role}</span>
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
              e.stopPropagation();
              onMove(-1);
            }}
            className={`${navButton} left-4`}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMove(1);
            }}
            className={`${navButton} right-4`}
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </div>
  );
}

function Thumbnail({ item, onOpen }) {
  if (item.images.length === 0) {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-teal-500 flex items-center justify-center">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="relative h-20 w-20 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center">
          <HeartHandshake className="h-10 w-10 text-white" />
        </div>
      </div>
    );
  }
  return (
    <button
      onClick={onOpen}
      className="group relative block h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800"
      aria-label={`View images for ${item.event}`}
    >
      <img
        src={imgUrl(item.images[0])}
        alt={`${item.role} – ${item.event}`}
        loading="lazy"
        style={{ objectPosition: item.thumbPosition || "center" }}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-2 text-white font-semibold">
          <Images className="h-5 w-5" /> View
        </span>
      </span>
      {item.images.length > 1 && (
        <span className="absolute top-2 right-2 rounded-full bg-black/60 text-white text-xs px-2 py-1">
          {item.images.length} images
        </span>
      )}
    </button>
  );
}

export default function Volunteering() {
  const [open, setOpen] = useState(null); // { item, index }

  const move = (step) =>
    setOpen((o) => ({
      ...o,
      index: (o.index + step + o.item.images.length) % o.item.images.length,
    }));

  return (
    <section id="volunteering" className="scroll-mt-16 w-full bg-white dark:bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Volunteering"
          subtitle="Committees and events I have contributed to at the University of Moratuwa"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {volunteering.map((item) => (
            <div
              key={item.role + item.event}
              className="flex flex-col overflow-hidden bg-white dark:bg-gray-900 rounded-xl shadow-md dark:shadow-black/50 border border-gray-200 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors duration-200"
            >
              <Thumbnail item={item} onOpen={() => setOpen({ item, index: 0 })} />
              <div className="p-5">
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {item.event}
                </p>
                <h3 className="mt-1 font-semibold text-gray-900 dark:text-gray-100">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.org}</p>
                {item.period && (
                  <p className="mt-2 text-xs text-gray-500">{item.period}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {open && (
        <Lightbox
          item={open.item}
          index={open.index}
          onClose={() => setOpen(null)}
          onMove={move}
        />
      )}
    </section>
  );
}
