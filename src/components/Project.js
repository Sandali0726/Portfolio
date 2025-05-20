import React from "react";
import { ExternalLink } from "lucide-react";
export default function Project() {
  const projects = [
    {
      id: 1,
      title: "React Fullstack App",
      description:
        " This project is a full-stack web application built with React for the frontend and Node.js with Express for the backend. It includes user authentication, post creation, comments, and likes functionality.",
      link: "https://github.com/Sandali0726/ReactFullstackApp",
      technologies: ["React", "Node.js"],
    },
    {
      id: 2,
      title: "E-commerce-App",
      description: "A simple E-commerce-App.",
      link: "https://github.com/Sandali0726/E-commerce-App",
      technologies: [
        "React JS",
        "MongoDB",
        "Express JS",
        "Node JS",
        "Stripe",
        "Razorpay",
      ],
    },
    {
      id: 3,
      title: "Food-Delivery-Website",
      description:
        "A modern portfolio website built with React and Tailwind CSS.",
      link: "https://github.com/Sandali0726/Food-Delivery-Website",
      technologies: ["React JS", "MongoDB", "Express", "Node JS", "Strip "],
    },
    {
      id: 4,
      title: "RPAL-Interpreter",
      description:
        " Developed a fully functional interpreter for the Right Reference Programming Language (RPAL) from scratch using Python. Implemented all key components of a compiler including Lexer, Parser, Abstract Syntax Tree (AST), and a Control Stack Environment (CSE) Machine.",
      link: "https://github.com/Gangadari11/RPAL-Interpreter",
      technologies: ["python"],
    },
    {
      id: 5,
      title: "SecureConnect",
      description:
        "This is a full-stack MERN application that demonstrates the implementation of login and registration functionality using JSON Web Tokens (JWT) for secure authentication. It provides an intuitive user experience with both frontend and backend components. The app is built using MongoDB, Express, React, and Node.js.",
      link: "https://github.com/Dulakshi-2002/SecureConnect",
      technologies: [
        "React.js",
        "React Router DOM",
        "Toastify",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
      ],
    },
    {
      id: 6,
      title: "Bank Management System",
      description:
        "This project is a Bank Management System (BMS) that allows users to manage their bank accounts, apply for loans, and make installment payments. The system is built using a combination of React for the frontend and Node.js with Express for the backend. The database is managed using MySQL.",
      link: "https://github.com/Kisara-k/bank-sys",
      technologies: ["React", "MySQL", "Node.js"],
    },
    {
      id: 7,
      title: "Telegram-Bot",
      description:
        "A fun and interactive Telegram bot that generates AI-powered jokes using Langchain,Hugging Face API, and is deployed on Railway. Built during the Dev Town Bootcamp to demonstrate Python automation, AI integration, and bot deployment.",
      link: "https://github.com/Sandali0726/Telegram-Bot",
      technologies: ["python"],
    },
    {
      id: 8,
      title: "Fantasy Cricket Team Builder",
      description:
        "A web application that allows users to build their fantasy cricket team by selecting players from various universities based on their statistics and performance.",
      link: "https://github.com/Dulakshi-2002/Spirit11",
      technologies: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Next.js",
        "API Routes",
        "CSV file",
        "Vercel",
      ],
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
            My Projects
          </h2>
          <p className="mt-4 text-xl text-center text-gray-600 font-semibold">
            A showcase of all projects that I have made
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-col-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl hover:border-2 hover:border-indigo-500 transition-all duration-200 p-5"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-5">
                {project.title}
              </h2>
              <p className="text-gray-600 mb-5">{project.description}</p>
              <div className="flex flex-wrap gap-4 mb-2">
                {project.technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="px-3 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </div>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-semibold transition-all duration-200"
              >
                View Project
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
