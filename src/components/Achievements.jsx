import React, { useState } from "react";
import { Award, Trophy, ExternalLink, Maximize2 } from "lucide-react";
import { certifications, achievements } from "../data";
import { SectionTitle } from "./ui";
import Lightbox, { imgUrl } from "./Lightbox";

function ExternalTextLink({ href, label }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
    >
      {label} <ExternalLink className="h-3 w-3" />
    </a>
  );
}

function CompetitionCard({ item, onOpen }) {
  return (
    <div className="flex flex-col overflow-hidden bg-white dark:bg-gray-900 rounded-xl shadow-md dark:shadow-black/50 border border-gray-200 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors duration-200">
      <button
        onClick={onOpen}
        className="group relative block h-56 w-full overflow-hidden bg-gray-100 dark:bg-gray-800"
        aria-label={`View photo for ${item.name}`}
      >
        <img
          src={imgUrl(item.image)}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
          <Maximize2 className="h-7 w-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </span>
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-1 text-xs font-semibold text-white shadow">
          <Trophy className="h-3.5 w-3.5" /> {item.result}
        </span>
      </button>
      <div className="flex flex-col flex-grow p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{item.name}</h3>
        <p className="text-indigo-600 dark:text-indigo-400 font-medium">{item.detail}</p>
        <p className="mt-1 text-sm text-gray-500">{item.date}</p>
        {item.link && (
          <div className="mt-3">
            <ExternalTextLink href={item.link} label="View post" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Achievements() {
  const [open, setOpen] = useState(null);

  return (
    <section id="achievements" className="scroll-mt-16 w-full bg-gray-50 dark:bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Competitions" subtitle="Hackathons and ideathons where my teams reached the finals" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item) => (
            <CompetitionCard key={item.name} item={item} onOpen={() => setOpen(item)} />
          ))}
        </div>

        <h3 className="mt-16 mb-8 text-center text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Certifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="flex items-start gap-4 bg-white dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-800"
            >
              <div className="flex-shrink-0 h-11 w-11 rounded-lg bg-gradient-to-r from-indigo-600 to-teal-500 text-white flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100">{cert.name}</p>
                <p className="text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                <ExternalTextLink href={cert.link} label="View certificate" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {open && (
        <Lightbox
          images={[open.image]}
          index={0}
          title={open.name}
          subtitle={`${open.result} · ${open.detail}`}
          onClose={() => setOpen(null)}
          onMove={() => {}}
        />
      )}
    </section>
  );
}
