import React from "react";
import { Award, Trophy, Users, ExternalLink } from "lucide-react";
import { certifications, achievements, activities } from "../data";
import { SectionTitle } from "./ui";

function Card({ icon: Icon, title, children }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md dark:shadow-black/50 border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow duration-200">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-indigo-600 to-teal-500 text-white flex items-center justify-center">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      </div>
      <ul className="space-y-4">{children}</ul>
    </div>
  );
}

function MaybeLink({ href, label }) {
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

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-16 w-full bg-gray-50 dark:bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Achievements & Activities" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card icon={Trophy} title="Competitions">
            {achievements.map((item) => (
              <li key={item.name}>
                <p className="font-semibold text-gray-900 dark:text-gray-100">{item.name}</p>
                <p className="text-gray-600 dark:text-gray-400">{item.result}</p>
                <MaybeLink href={item.link} label="View post" />
              </li>
            ))}
          </Card>

          <Card icon={Award} title="Certifications">
            {certifications.map((cert) => (
              <li key={cert.name}>
                <p className="font-semibold text-gray-900 dark:text-gray-100">{cert.name}</p>
                <p className="text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                <MaybeLink href={cert.link} label="View certificate" />
              </li>
            ))}
          </Card>

          <Card icon={Users} title="Extracurricular">
            {activities.map((activity) => (
              <li key={activity} className="text-gray-700 dark:text-gray-300">
                {activity}
              </li>
            ))}
          </Card>
        </div>
      </div>
    </section>
  );
}
