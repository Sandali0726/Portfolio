import React, { useState } from "react";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";
import { projects, otherProjects, githubProfile } from "../data";
import { SectionTitle, TagList, BulletList } from "./ui";

// Real screenshot if the project has one, otherwise themed placeholder art.
function ProjectImage({ project }) {
  if (project.image) {
    return (
      <img
        src={`${process.env.PUBLIC_URL}/${project.image}`}
        alt={project.title}
        loading="lazy"
        className={`h-52 w-full ${project.imageClass || "object-cover"}`}
      />
    );
  }
  const { icon: Icon, gradient } = project.visual;
  return (
    <div
      className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${gradient} flex items-center justify-center`}
    >
      <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-16 -right-8 h-56 w-56 rounded-full bg-white/10" />
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="relative h-24 w-24 rounded-2xl bg-white/15 backdrop-blur border border-white/30 flex items-center justify-center shadow-xl">
        <Icon className="h-12 w-12 text-white" />
      </div>
    </div>
  );
}

// Collapsed: picture, title and GitHub link. "Show more" reveals the details and tech stack.
function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col overflow-hidden bg-white dark:bg-gray-900 rounded-xl shadow-lg dark:shadow-black/50 border border-gray-200 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors duration-200">
      <ProjectImage project={project} />
      <div className="flex flex-col flex-grow p-6">
        {/* Fixed minimum height so collapsed cards line up even with long titles */}
        <div className="lg:min-h-[8rem]">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {project.title}
          </h3>
          <div className="flex flex-wrap justify-between gap-x-4 text-sm mt-1">
            {project.subtitle && (
              <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                {project.subtitle}
              </span>
            )}
            {project.period && (
              <span className="text-gray-500">{project.period}</span>
            )}
          </div>
        </div>

        {expanded && (
          <div className="mt-5 space-y-5">
            <BulletList items={project.points} />
            <TagList items={project.tech} />
          </div>
        )}

        <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-semibold"
            >
              <Github className="w-4 h-4 mr-2" />
              View on GitHub
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          ) : (
            <span />
          )}
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {expanded ? (
              <>
                Show less <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show more <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Project() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 w-full bg-white dark:bg-black py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Featured Projects"
          subtitle="Selected projects in full-stack development, microservices and research"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 text-center mt-16 mb-8">
          More Projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherProjects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="block bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors duration-200 p-5"
            >
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 flex items-center justify-between">
                {project.title}
                <ExternalLink className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={githubProfile}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-colors duration-200"
          >
            <Github className="h-5 w-5" /> Explore more on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
