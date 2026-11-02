import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Mail } from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-bgSecondary text-textPrimary px-6 md:px-12"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Get In <span className="text-accent">Touch</span>
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <form
          action="https://formspree.io/f/xovkbena"
          method="POST"
          className="flex flex-col space-y-4 bg-bgPrimary p-8 rounded-2xl shadow-lg"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            aria-label="Your Name"
            autoComplete="name"
            required
            className="p-3 rounded-lg bg-bgSecondary text-textPrimary outline-none focus:ring-2 focus:ring-accent"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            aria-label="Your Email"
            autoComplete="email"
            required
            className="p-3 rounded-lg bg-bgSecondary text-textPrimary outline-none focus:ring-2 focus:ring-accent"
          />

          <textarea
            name="message"
            rows={5}
            placeholder="Your Message"
            aria-label="Your Message"
            required
            className="p-3 rounded-lg bg-bgSecondary text-textPrimary outline-none focus:ring-2 focus:ring-accent resize-none"
          />

          <button
            type="submit"
            className="bg-accent text-black px-6 py-3 rounded-lg font-semibold hover:bg-bgPrimary hover:text-accent hover:border border-accent transition-all duration-300"
          >
            Send Message 🚀
          </button>
        </form>

        {/* Social Links */}
        <div className="flex flex-col justify-center space-y-6">
          <p className="text-textSecondary text-lg">
            Want to collaborate or just say hi? Feel free to reach
            out or connect on my social profiles below 👇
          </p>

          <div className="flex items-center gap-6 text-accent">
            <a
              href="mailto:maliknadeem34497@gmail.com"
              aria-label="Email"
              className="hover:text-red-600 hover:-translate-y-1 transition-all duration-300"
            >
              <Mail size={26} />
            </a>

            <a
              href="https://github.com/Malik-AK47"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-black hover:-translate-y-1 transition-all duration-300"
            >
              <FaGithub size={26} />
            </a>

            <a
              href="https://www.linkedin.com/in/malik-nadeem47"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-blue-700 hover:-translate-y-1 transition-all duration-300"
            >
              <FaLinkedin size={26} />
            </a>

            <a
              href="https://www.instagram.com/_malik.47_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-pink-600 hover:-translate-y-1 transition-all duration-300"
            >
              <FaInstagram size={26} />
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center mt-16 border-t border-gray-700 pt-8 text-sm text-textSecondary">
        <p>
          © {new Date().getFullYear()} Malik — All Rights Reserved.
        </p>
        <p>
          Built with ❤️ using <span className="text-accent">React</span> &{" "}
          <span className="text-accent">Tailwind CSS</span>
        </p>
      </footer>
    </section>
  );
}

export default Contact;