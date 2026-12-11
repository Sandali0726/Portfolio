import React from "react";
import { Github, Linkedin, Mail, Code, Download } from "lucide-react";
import { profile } from "../data";

// Small "HR" mark for HackerRank (lucide has no brand icon for it).
function HackerRankIcon({ className }) {
  return (
    <span className={`${className} inline-flex items-center justify-center text-[11px] font-bold leading-none`}>
      HR
    </span>
  );
}

function About() {
  const { links } = profile;
  const socials = [
    { href: links.github, label: "GitHub", Icon: Github },
    { href: links.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
    { href: links.leetcode, label: "LeetCode", Icon: Code },
    { href: links.hackerrank, label: "HackerRank", Icon: HackerRankIcon },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-16 w-full bg-gradient-to-br from-indigo-50 via-white to-teal-50 dark:from-black dark:via-black dark:to-indigo-950/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Intro */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-indigo-600 dark:text-indigo-400">
              {profile.role}
            </p>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent pb-1">
              {profile.name}
            </h1>
            <p className="text-lg sm:text-xl font-medium text-gray-800 dark:text-gray-200">
              {profile.title}
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0">
              {profile.about}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <a
                href={`${process.env.PUBLIC_URL}/${profile.cv}`}
                download
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:opacity-90"
              >
                <Download className="h-5 w-5" /> Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 px-6 py-3 rounded-lg font-semibold hover:border-indigo-500"
              >
                <Mail className="h-5 w-5" /> Get in Touch
              </a>
            </div>

            {/* Round social buttons */}
            <div className="flex justify-center lg:justify-start gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  title={label}
                  aria-label={label}
                  className="h-11 w-11 rounded-full flex items-center justify-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 shadow-sm hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:border-transparent transition-colors duration-200"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Profile image */}
          <div className="relative flex-shrink-0">
            <div className="absolute -inset-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 rounded-full blur-2xl opacity-40" />
            <img
              src={`${process.env.PUBLIC_URL}/profile.jpg`}
              alt={profile.name}
              className="relative rounded-full border-4 border-white dark:border-gray-900 shadow-2xl w-64 h-64 sm:w-80 sm:h-80 object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
