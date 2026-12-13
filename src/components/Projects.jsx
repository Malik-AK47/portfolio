import { FiExternalLink, FiGithub } from "react-icons/fi";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A responsive personal portfolio built with React and Vite to present my Java backend profile, technical skills, education, resume, and project work. It uses component-based navigation, animated typewriter roles, accessible responsive layouts, and a Formspree contact workflow for collaboration.",
      tech: [
        "React",
        "Vite",
        "JavaScript",
        "Tailwind CSS",
        "Framer Motion",
        "React Icons",
        "React Tilt",
        "Typewriter Effect",
        "Formspree",
        "Netlify"
      ],
      link: "https://malik-nadeem.netlify.app/",
      github: "https://github.com/Malik-AK47/portfolio",
    },
    {
      title: "Learning Management System (LMS) - Backend",
      description:
        "A layered Spring Boot LMS with JWT authentication and role-based access for students, instructors, and admins. It supports course publishing, enrollment, lesson progress, server-side quizzes, certificate generation, public certificate verification, transactional business rules, and repository-level N+1 query optimization.",
      tech: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "JWT",
        "Spring Data JPA",
        "Hibernate",
        "PostgreSQL",
        "JUnit",
        "Mockito",
        "MockMvc",
        "JavaMail",
        "OpenPDF",
        "Maven"
      ],
      github: "https://github.com/Malik-AK47/LMS",
    },
    {
      title: "Concurrency-Safe Reservation Engine - Backend",
      description:
        "A Spring Boot reservation API that prevents double booking through PostgreSQL pessimistic locking and a database constraint. It includes JWT security, idempotent hold creation, reservation lifecycle management, scheduled expiry, and concurrent integration tests with Testcontainers.",
      tech: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "JWT",
        "Spring Data JPA",
        "PostgreSQL",
        "Flyway",
        "JUnit 5",
        "Mockito",
        "Testcontainers",
        "Springdoc OpenAPI",
        "Docker"
      ],
      github: "https://github.com/Malik-AK47/reservation_engine",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-bgSecondary text-textPrimary px-6 md:px-12"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        My <span className="text-accent">Projects</span>
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <div
            key={i}
            className="bg-bgPrimary rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col"
          >
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-2xl font-semibold mb-2 text-accent">
                {project.title}
              </h3>
              <p className="text-textSecondary mb-4 flex-1">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, j) => (
                  <span
                    key={j}
                    className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-auto">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold rounded-full px-6 py-2 shadow-md hover:bg-blue-500 hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300"
                  >
                    <FiExternalLink size={20} /> Live
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white font-semibold rounded-full px-6 py-2 shadow-md hover:bg-gray-700 hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300"
                >
                  <FiGithub size={20} /> Code
                </a>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
