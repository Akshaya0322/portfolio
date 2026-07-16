import "./index.css";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaJava,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import { SiReact, SiMysql } from "react-icons/si";

function App() {
  const projects = [
    {
      title: "MindScope",
      desc: "AI-powered mental wellness assistant that provides supportive responses based on user input using NLP.",
    },
    {
      title: "AI Meeting Cost Calculator",
      desc: "Machine learning application that estimates meeting costs based on participant and meeting details.",
    },
    {
      title: "AI Study Planner",
      desc: "AI-powered application that generates personalized study schedules based on subjects, deadlines, and learning goals.",
    },
    {
      title: "Job Market Analyzer",
      desc: "AI-based system that analyzes job market trends, in-demand skills, and hiring patterns using data analytics.",
    },
    {
      title: "Smart Resume & Job Matching",
      desc: "NLP-based application that compares resumes with job descriptions and provides intelligent job match scores.",
    },
  ];

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2>AG.</h2>

        <div className="links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certificates</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}

      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h3>Hello 👋 I'm</h3>

          <h1>
            <span>Akshaya Gunasekaran</span>
          </h1>

          <h2>
            <Typewriter
              words={[
                "AI Developer",
                "Software Engineer",
                "Java Developer",
                "Data Analytics Enthusiast",
              ]}
              loop={0}
              cursor
            />
          </h2>

          <p>
            Passionate Information Technology student specializing in
            Artificial Intelligence, Machine Learning, Java, React and Data
            Analytics. I enjoy building intelligent software solutions that
            solve real-world problems.
          </p>

          <a href="#projects" className="btn">
            View Projects
          </a>
        </motion.div>
      </section>

      {/* About */}

      <section id="about">
        <h2 className="heading">About Me</h2>

        <motion.div className="card" whileHover={{ scale: 1.03 }}>
          <p>
            I'm <b>Akshaya Gunasekaran</b>, a B.Tech Information Technology
            student passionate about Artificial Intelligence, Software
            Development and Data Analytics. I enjoy building AI-powered
            applications that solve real-world problems and continuously learn
            new technologies.
          </p>
        </motion.div>
      </section>

      {/* Skills */}

      <section id="skills">
        <h2 className="heading">Skills</h2>

        <div className="grid">
          <div className="card">
            <FaJava size={45} />
            <h3>Java</h3>
          </div>

          <div className="card">
            <FaPython size={45} />
            <h3>Python</h3>
          </div>

          <div className="card">
            <FaDatabase size={45} />
            <h3>SQL</h3>
          </div>

          <div className="card">
            <SiReact size={45} />
            <h3>React</h3>
          </div>

          <div className="card">
            <SiMysql size={45} />
            <h3>MySQL</h3>
          </div>

          <div className="card">
            <h3>Machine Learning</h3>
          </div>
        </div>
      </section>

      {/* Projects */}

      <section id="projects">
        <h2 className="heading">Projects</h2>

        <div className="grid">
          {projects.map((p) => (
            <motion.div
              key={p.title}
              className="card"
              whileHover={{ y: -10 }}
            >
              <h3>{p.title}</h3>

              <p>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications */}

      <section id="certifications">
        <h2 className="heading">Certifications</h2>

        <div className="grid">
          <div className="card">
            <h3>Microsoft Azure AI Fundamentals (AI-900)</h3>
          </div>

          <div className="card">
            <h3>Python Foundation</h3>
          </div>

          <div className="card">
            <h3>AI Foundation</h3>
          </div>

          <div className="card">
            <h3>AI Primer</h3>
          </div>
        </div>
      </section>

      {/* Education */}

      <section id="education">
        <h2 className="heading">Education</h2>

        <div className="card">
          <h3>B.Tech Information Technology</h3>

          <p>Nandha Engineering College</p>

          <p>CGPA : 8.5</p>

          <p>2023 - 2027</p>
        </div>
      </section>

      {/* Contact */}

      <section id="contact">
        <h2 className="heading">Contact</h2>

        <div className="icons">
          <a
            href="https://github.com/Akshaya0322"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/akshayagunasekaran"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:akshayagunasekaran06@gmail.com">
            <FaEnvelope />
          </a>
        </div>

        <p>📧 akshayagunasekaran06@gmail.com</p>
        <p>📍 Tiruppur, Tamil Nadu</p>
      </section>

      {/* Footer */}

      <footer>
        <h2>Akshaya Gunasekaran</h2>

        <p>Built using React & Framer Motion</p>

        <p>© 2026 All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;