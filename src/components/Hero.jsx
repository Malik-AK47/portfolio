import Typewriter from "typewriter-effect";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-5xl md:text-6xl font-bold mb-4">
        Hi, I’m <span className="text-accent">Malik Nadeem</span> 👋
      </h1>

      <h2 className="text-2xl md:text-3xl text-textSecondary mb-6">
        <Typewriter
          options={{
            strings: [
              "Full Stack Developer 🌐",
              "Java Developer ☕",
              "Computer Engineer 💻"
            ],
            autoStart: true,
            loop: true,
            pauseFor: 2000,
          }}
        />
      </h2>
      <div className="flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-accent text-black font-semibold rounded-lg hover:bg-bgPrimary hover:text-accent hover:border border-accent transition-all duration-300"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-black transition-all duration-300"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;
