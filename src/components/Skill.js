import { useState } from "react";

export default function skill() {
  const [Skill, setSkill] = useState("technical");
  const Skills = {
    technical: [
      { name: "Javascript", prof: "90" },
      { name: "Node.js", prof: "75" },
      { name: "Tailwind CSS", prof: "60" },
      { name: "Bootstrap", prof: "55" },
      { name: "AWS", prof: "85" },
      { name: "Cloud", prof: "89" },
    ],
    soft: [
      { name: "Communication", prof: "90" },
      { name: "Leadership", prof: "75" },
      { name: "Team Play", prof: "60" },
      { name: "Time Managment", prof: "55" },
      { name: "Adaptability", prof: "85" },
      { name: "Creativity", prof: "89" },
    ],
  };
  const getproflabel = (prof) => {
    if (prof >= 90) return "Expert";
    if (prof > 75) return "Advanced";
    if (prof >= 60) return "Intermediate";
    return "Beginner";
  };
  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-white to-gray-60 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className=" text-4xl font-bold bg-gradient-to-r from-indigo-700 via-purple-600 to-teal-600 bg-clip-text text-transparent">
            My Skills
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            B.Sc Engineering (Hons) Computer Science & Engineering
            Undergraduate, University of Moratuwa, Sri Lanka
          </p>
        </div>
        {/* Toggle Button */}
        <div className="flexjustify-center mb-12 space-x-4">
          <button
            onClick={() => setSkill("technical")}
            className={`px-6 py-3 rounded-lg text-semibold text-lg transition-all duration-200 ${
              Skill == "technical"
                ? "bg-gradient-to-r from-indigo-700 to-purple-700 to-teal-700 text-white shadow-lg"
                : "text-gray-600 hover:text-indigo-800"
            }`}
          >
            {" "}
            Technical Skills{" "}
          </button>
          <button
            onClick={() => setSkill("soft")}
            className={`px-6 py-3 rounded-lg text-semibold text-lg transition-all duration-200 ${
              Skill == "soft"
                ? "bg-gradient-to-r from-indigo-700 to-purple-700 to-teal-700 text-white shadow-lg"
                : "text-gray-600 hover:text-indigo-800"
            }`}
          >
            {" "}
            Soft Skills{" "}
          </button>
        </div>
        {/* Map to show output */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Skills[Skill].map((Skill, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md transition-shadow duration-300"
            >
              <div className="flex items=center space-x-4 mb-4 ">
                <h3 className="text-xl font-semibold text-gray-600">
                  {Skill.name}
                </h3>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">
                    {getproflabel(Skill.prof)}
                  </span>
                  <span className="text-sm font-semibold text-indigo-600">
                    {Skill.prof}%
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-600 via-purple:600 to-teal-600 rounded-full transition-all duration-200"
                    style={{ width: `${Skill.prof}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
