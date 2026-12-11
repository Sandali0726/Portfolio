import React, { useState } from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { profile } from "../data";
import { SectionTitle } from "./ui";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Opens the visitor's email app with the message filled in.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact: ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormData({ name: "", email: "", message: "" });
  };

  const inputClass =
    "mt-1 block w-full border border-gray-300 dark:border-gray-700 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <section
      id="contact"
      className="scroll-mt-16 w-full bg-gray-50 dark:bg-black py-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Contact Me"
          subtitle="Open to internships, full-time software engineering roles and collaborations. Let's connect!"
        />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 via-purple-600 to-teal-500 text-white p-8 rounded-xl shadow-lg space-y-6">
            <h3 className="text-2xl font-semibold">Get in touch</h3>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 hover:text-teal-100 break-all"
            >
              <Mail className="h-5 w-5 flex-shrink-0" /> {profile.email}
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-teal-100"
            >
              <Linkedin className="h-5 w-5" /> Sandali Jayawardhana
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-teal-100"
            >
              <Github className="h-5 w-5" /> Sandali0726
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg dark:shadow-black/50 border border-gray-200 dark:border-gray-800 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Your message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:opacity-90"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
