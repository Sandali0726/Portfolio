import React, { useState } from "react";
import { HeartHandshake, Images } from "lucide-react";
import { volunteering } from "../data";
import { SectionTitle } from "./ui";
import Lightbox, { imgUrl } from "./Lightbox";

// Round picture; clicking it opens the full image.
function Thumbnail({ item, onOpen }) {
  const circle =
    "relative flex-shrink-0 h-24 w-24 sm:h-28 sm:w-28 rounded-full overflow-hidden ring-2 ring-indigo-500/40";
  if (item.images.length === 0) {
    return (
      <div
        className={`${circle} bg-gradient-to-br from-indigo-600 via-purple-600 to-teal-500 flex items-center justify-center`}
      >
        <HeartHandshake className="h-10 w-10 text-white" />
      </div>
    );
  }
  return (
    <button
      onClick={onOpen}
      className={`${circle} group bg-gray-100 dark:bg-gray-800 hover:ring-indigo-500 transition`}
      aria-label={`View image for ${item.event}`}
    >
      <img
        src={imgUrl(item.images[0])}
        alt={`${item.role} – ${item.event}`}
        loading="lazy"
        style={{ objectPosition: item.thumbPosition || "center" }}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
        <Images className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </span>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 max-w-6xl mx-auto">
          {volunteering.map((item) => (
            <div key={item.role + item.event} className="flex items-center gap-5">
              <Thumbnail item={item} onOpen={() => setOpen({ item, index: 0 })} />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  {item.role}
                </h3>
                <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                  {item.event}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.org}</p>
                {item.period && (
                  <p className="mt-1 text-sm text-gray-500">{item.period}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {open && (
        <Lightbox
          images={open.item.images}
          index={open.index}
          title={open.item.event}
          subtitle={open.item.role}
          onClose={() => setOpen(null)}
          onMove={move}
        />
      )}
    </section>
  );
}
