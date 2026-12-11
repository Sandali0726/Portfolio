import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { experience, education } from "../data";
import { SectionTitle, TagList, BulletList } from "./ui";

function TimelineCard({ icon: Icon, logo, logoFill, title, subtitle, period, children }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-xl shadow-md dark:shadow-black/50 border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow duration-200">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
        <div className="flex gap-4">
          {logo ? (
            <img
              src={`${process.env.PUBLIC_URL}/${logo}`}
              alt={`${title} logo`}
              className={`flex-shrink-0 h-14 w-14 rounded-lg ${
                logoFill
                  ? "object-cover"
                  : "bg-white object-contain p-1 border border-gray-200 dark:border-gray-700"
              }`}
            />
          ) : (
            <div className="flex-shrink-0 h-14 w-14 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-center">
              <Icon className="h-7 w-7" />
            </div>
          )}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            <p className="text-indigo-600 dark:text-indigo-400 font-medium">{subtitle}</p>
          </div>
        </div>
        {period && (
          <span className="text-sm text-gray-500 whitespace-nowrap sm:pt-1">
            {period}
          </span>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 w-full bg-gray-50 dark:bg-black py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Work Experience" />
        <div className="space-y-8 mb-20">
          {experience.map((job) => (
            <TimelineCard
              key={job.company + job.role}
              icon={Briefcase}
              logo={job.logo}
              logoFill={job.logoFill}
              title={job.company}
              subtitle={job.role}
              period={job.period}
            >
              <BulletList items={job.points} />
              <TagList items={job.tech} />
            </TimelineCard>
          ))}
        </div>

        <SectionTitle title="Education" />
        <div className="space-y-8">
          {education.map((edu) => (
            <TimelineCard
              key={edu.school}
              icon={GraduationCap}
              logo={edu.logo}
              title={edu.school}
              subtitle={edu.degree}
              period={edu.period}
            >
              <BulletList items={edu.details} />
            </TimelineCard>
          ))}
        </div>
      </div>
    </section>
  );
}
