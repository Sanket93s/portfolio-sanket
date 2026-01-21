import { FaJava, FaReact, FaAws } from "react-icons/fa";
import {
  SiJavascript,
  SiTailwindcss,
  SiSpringboot,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "Java", icon: <FaJava /> },
    { name: "React", icon: <FaReact /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Spring Boot", icon: <SiSpringboot /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "AWS", icon: <FaAws /> },
  ];

  return (
    <section
      id="skills"
      className="py-36 bg-gradient-to-b from-gray-950 to-black"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-white">
          Skills & Technologies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group bg-white/5 backdrop-blur border border-white/10
              rounded-3xl p-10 text-center shadow-xl
              hover:shadow-indigo-500/30 hover:-translate-y-3
              transition-all duration-300"
            >
              {/* ICON */}
              <div className="text-5xl md:text-6xl mb-6 text-indigo-400
                group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>

              {/* TEXT */}
              <p className="text-lg md:text-xl font-semibold text-white/90
                group-hover:text-white transition-colors duration-300">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
