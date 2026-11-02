import {
  SiReact,
  SiOpenjdk,
  SiSpringboot,
  SiSpring,
  SiHibernate,
  SiPostgresql,
  SiGit,
  SiApachemaven,
  SiDocker,
  SiJsonwebtokens,
} from "react-icons/si";
import profilePic from "../assets/profile.png";
import { FaShieldHalved, FaVial } from "react-icons/fa6";

function About() {
  const skillIcons = [
    // Frameworks & Libraries
    { icon: <SiReact size={40} />, name: "React" },
    { icon: <SiOpenjdk size={40} />, name: "Java (Java 21)" },
    { icon: <SiSpringboot size={40} />, name: "Spring Boot" },
    { icon: <FaShieldHalved size={40} />, name: "Spring Security" },
    { icon: <SiJsonwebtokens size={40} />, name: "JWT Authentication" },
    { icon: <SiSpring size={40} />, name: "Spring Data JPA" },
    { icon: <SiHibernate size={40} />, name: "Hibernate" },
    { icon: <SiSpring size={40} />, name: "Lombok" },

    // Database
    { icon: <SiPostgresql size={40} />, name: "PostgreSQL" },

    // Testing
    { icon: <FaVial size={40} />, name: "JUnit" },
    { icon: <FaVial size={40} />, name: "Mockito" },
    { icon: <FaVial size={40} />, name: "Spring Boot Test" },
    { icon: <FaVial size={40} />, name: "MockMvc" },

    // Tools & Build
    { icon: <SiApachemaven size={40} />, name: "Maven" },
    { icon: <SiGit size={40} />, name: "Git" },
    { icon: <SiDocker size={40} />, name: "Docker" },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-bgPrimary text-textPrimary px-6 md:px-12"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        About <span className="text-accent">Me</span>
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Profile + Intro */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src={profilePic}
            alt="Malik"
            className="w-48 h-48 rounded-full object-cover border-4 border-accent mb-6 shadow-lg items-center"
          />
          <p className="text-lg text-textSecondary leading-relaxed">
            Hi, I’m{" "}
            <span className="text-accent font-semibold">Malik Nadeem</span>, a
            Java Spring Boot Developer experienced in building REST APIs with
            Spring Security, JWT, and PostgreSQL. Skilled in JPA/Hibernate,
            RBAC, and testing with JUnit and Mockito. Pursuing B.Tech in
            Computer Engineering and eager to contribute to backend teams.
          </p>

          <p className="mt-4 text-textSecondary">
            Currently, I’m focusing on mastering the{" "}
            <span className="text-accent font-semibold">Java Spring boot</span>{" "}
            with <span className="text-accent font-semibold">React</span> based
            Front-end to create user-friendly and scalable API's and applications.
          </p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap justify-center md:justify-start mt-4">
          {skillIcons.map((skill, i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-bgPrimary p-4 rounded-lg shadow hover:shadow-2xl transition-shadow duration-300 w-24"
            >
              <div className="text-accent mb-2">{skill.icon}</div>
              <span className="text-textSecondary text-sm text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
