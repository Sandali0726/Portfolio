import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data";

function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">{profile.name}</h3>
            <p className="text-white/80">Software Engineer | CSE Undergraduate</p>
          </div>

          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Quick Links</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#about" className="text-white/80 hover:text-teal-100">About</a>
              <a href="#experience" className="text-white/80 hover:text-teal-100">Experience</a>
              <a href="#projects" className="text-white/80 hover:text-teal-100">Projects</a>
              <a href="#contact" className="text-white/80 hover:text-teal-100">Contact</a>
            </div>
          </div>

          <div className="text-center md:text-right">
            <h3 className="text-xl font-bold mb-2">Connect</h3>
            <div className="flex justify-center md:justify-end space-x-4">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-white/80 hover:text-teal-100">
                <span className="sr-only">GitHub</span>
                <Github className="h-6 w-6" />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-white/80 hover:text-teal-100">
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-6 w-6" />
              </a>
              <a href={`mailto:${profile.email}`} className="text-white/80 hover:text-teal-100">
                <span className="sr-only">Email</span>
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/20 text-center">
          <p className="text-white/80">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
