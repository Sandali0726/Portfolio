import { skills } from "../data";
import { SectionTitle, TagList } from "./ui";

export default function Skill() {
  return (
    <section id="skills" className="scroll-mt-16 w-full bg-white dark:bg-black py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="My Skills" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-indigo-500 transition-shadow duration-200"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {group.category}
              </h3>
              <TagList items={group.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
