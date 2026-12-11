import React from "react";
import { Github, Linkedin, Mail, Code } from "lucide-react";
import { profile } from "../data";

function About() {
  const { links } = profile;
  return (
    <section
      id="about"
      className="scroll-mt-16 w-full bg-black"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Profile image */}
          <div className="relative flex-shrink-0">
            <div className="absolute -inset-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 rounded-full blur-lg opacity-40" />
            <img
              src={`${process.env.PUBLIC_URL}/profile.jpg`}
              alt={profile.name}
              className="relative rounded-full border-4 border-gray-900 shadow-lg w-52 h-52 object-cover object-top"
            />
          </div>

          {/* Intro */}
          <div className="text-center md:text-left space-y-5">
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent pb-1">
              Hi, I am Sandali
            </h1>
            <p className="text-xl font-semibold text-gray-300">{profile.title}</p>
            <p className="text-lg text-gray-400 max-w-2xl">{profile.about}</p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:opacity-90"
              >
                <Mail className="h-5 w-5" /> Get in Touch
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-gray-700 bg-gray-900 text-gray-100 px-5 py-3 rounded-lg font-semibold hover:border-indigo-500"
              >
                <Github className="h-5 w-5" /> GitHub
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-gray-700 bg-gray-900 text-gray-100 px-5 py-3 rounded-lg font-semibold hover:border-indigo-500"
              >
                <Linkedin className="h-5 w-5" /> LinkedIn
              </a>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-5 text-sm">
              <a
                href={links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium"
              >
                <Code className="h-4 w-4" /> LeetCode
              </a>
              <a
                href={links.hackerrank}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium"
              >
                <Code className="h-4 w-4" /> HackerRank
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
