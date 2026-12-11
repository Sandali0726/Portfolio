import React from "react";
import { ExternalLink, Github } from "lucide-react";
import { projects, otherProjects } from "../data";
import { SectionTitle, TagList, BulletList } from "./ui";

export default function Project() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 w-full bg-black py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="My Projects"
          subtitle="Selected projects in full-stack development, microservices and research"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col bg-gray-900 rounded-xl border-2 border-gray-800 hover:border-indigo-500 transition-all duration-200 p-6"
            >
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-100">
                  {project.title}
                </h3>
                <div className="flex flex-wrap justify-between gap-x-4 text-sm mt-1">
                  {project.subtitle && (
                    <span className="text-indigo-400 font-medium">
                      {project.subtitle}
                    </span>
                  )}
                  {project.period && (
                    <span className="text-gray-500">{project.period}</span>
                  )}
                </div>
              </div>
              <div className="mb-5 flex-grow">
                <BulletList items={project.points} />
              </div>
              <div className="mb-5">
                <TagList items={project.tech} />
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-indigo-400 hover:text-indigo-300 font-semibold"
                >
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              )}
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-semibold text-gray-100 text-center mt-16 mb-8">
          More Projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherProjects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="block bg-gray-900 rounded-xl shadow-md shadow-black/50 border border-gray-800 hover:shadow-xl transition-shadow duration-200 p-5"
            >
              <h4 className="font-semibold text-gray-100 mb-2 flex items-center justify-between">
                {project.title}
                <ExternalLink className="w-4 h-4 text-indigo-400" />
              </h4>
              <p className="text-sm text-gray-400">{project.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
