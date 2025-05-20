import React from "react";
function About() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center space-y-8 mb-16 ">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">
            Hi, I am Sandali
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate and self-motivated Computer Science undergraduate with a
            strong foundation in programming and a growing interest in Machine
            Learning. Currently expanding ML knowledge through online courses
            and personal projects. Keen to apply theoretical knowledge in
            practical settings and contribute to real-world ML solutions at an
            industrial scale.
          </p>
        </div>
        {/* Profile Image */}
        <div className="relative flex items-center justify-center mb-16">
          <div className="absolute insert-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 rounded-full blur-lg opacity-20">
            <img
              src="/profile.jpg"
              alt="Profile image"
              className="rounded-full transform hover:scale-110 transition duration-300 shadow-lg relative z-10 border-4 border-white w-48 h-48 object-cover"
            />
          </div>
          {/* Professional background */}
          <div className="bg-white p-8 rounded-xl shadow-lg mb-16">
            <h2 className="text-3xl font-semibold mb-10">
              Professional Journey
            </h2>
            <div className="space-y-6 text-left max-w-4xl mx-auto">
              <p className="text-lg text-gray-600">
                B.Sc Engineering (Hons) Computer Science & Engineering
                Undergraduate, University of Moratuwa, Sri Lanka
              </p>
              <p className="text-lg text-gray-600">
                Focused on core areas like algorithms, data structures,
                operating systems, databases, and artificial intelligence, while
                actively engaging in group projects and open-source
                contributions.
              </p>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 bh-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-200">
            <h3 className="text-3xl font-semibold mb-10 text-indiago-600">
              Frontend Developer
            </h3>
            <p className="text-lg text-gray-600">
              Designed responsive, user-friendly interfaces using React.js,
              Tailwind CSS, and Bootstrap. Prioritized user experience and
              accessibility.
            </p>
          </div>
          <div className="p-6 bh-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-200">
            <h3 className="text-3xl font-semibold mb-10 text-teal-600">
              Backend Developer
            </h3>
            <p className="text-lg text-gray-600">
              Built robust backend services with Node.js, Express, and
              MySQL/MongoDB, ensuring secure, scalable, and well-documented
              APIs.
            </p>
          </div>
          <div className="p-6 bh-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-200">
            <h1 className="text-3xl font-semibold mb-10 text-purple-600">
              Api Developer
            </h1>
            <p className="text-lg text-gray-600">
              Integrated and developed RESTful APIs for full-stack applications,
              with an emphasis on authentication, data validation, and
              performance optimization.
            </p>
          </div>
        </div>

        {/* Personal Interests */}
        <div className="bg-white p-8 rounded-xl shadow-lg mb-16 ">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">
            Beyond Coding
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto">
            <div className="space-y-3 ">
              <h3 className="text-2xl text-indigo-700 font-semibold">
                Open sourse Contribution
              </h3>
              <p className="text-lg text-gray-800">
                Actively contribute to GitHub repositories to improve code
                quality, documentation, and add new features. Engaging in
                open-source has sharpened my collaboration and problem-solving
                skills.
              </p>
            </div>
            <div className="space-y-3 ">
              <h3 className="text-2xl text-teal-700 font-semibold">
                Tech Commiunity
              </h3>
              <p className="text-lg text-gray-800">
                Regular participant in university tech clubs, bootcamps, and
                hackathons. I believe in growing through community and
                knowledge-sharing.
              </p>
            </div>
            <div className="space-y-3 ">
              <h3 className="text-2xl text-purple-700 font-semibold">
                Mentorship
              </h3>
              <p className="text-lg text-gray-800">
                Support peers and juniors by sharing insights on programming
                fundamentals, project development, and academic success.
              </p>
            </div>
            <div className="space-y-3 ">
              <h3 className="text-2xl text-indigo-700 font-semibold">
                Continuous Learning
              </h3>
              <p className="text-lg text-gray-800">
                Enthusiastic about expanding my knowledge through online
                courses, certifications, blogs, and project-based
                learning—especially in AI and cloud computing.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 p-12 rounded-xl text-white text-center">
          <h2 className="text-4xl font-semibold mb-6">Let's Work Together</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
