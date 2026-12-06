import "./App.css";
import profileImg from "./assets/Qasim-image.jpg";
const skills = [
  "React.js",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "MySQL",
  "REST APIs",
  "Git & GitHub",
  "Responsive Design",
];

const projects = [
  {
    title: "Point of Sale (POS) Management System",
    description:
      "A full-stack shop management system with product, customer, user, and sales modules. Includes authentication, CRUD operations, search, filtering, reporting, and MySQL database integration.",
    technologies: "React · Tailwind CSS · Node.js · Express · MySQL",
  },
  {
    title: "Student Management System",
    description:
      "A web application for managing student enrollment, departments, and courses, with authentication, CRUD operations, search, and database integration.",
    technologies: "React · Node.js · Express · MySQL · Sequelize",
  },
  {
    title: "Dice Game",
    description:
      "An interactive React game featuring random dice rolls, score updates, reusable components, and a responsive user interface.",
    technologies: "React · JavaScript · CSS",
  },
];

const experiences = [
  {
    company: "SafeX Solutions",
    role: "Remote Intern",
    description:
      "Gained practical experience in a professional software development environment and improved technical and problem-solving skills.",
  },
  {
    company: "Alkhidmat Foundation",
    role: "Volunteer Management Intern",
    description:
      "Worked with the Volunteer Management Department and gained experience in coordination, communication, and organizational tasks.",
  },
  {
    company: "NAVTTC",
    role: "Web Development Trainee",
    description:
      "Completed practical training in HTML, CSS, JavaScript, Bootstrap, responsive web design, and web development projects.",
  },
];

function App() {
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand">
          MQ<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">SOFTWARE ENGINEER & FULL STACK DEVELOPER</p>

          <h1>
            Hi, I'm <span>Muhammad Qasim</span>
          </h1>

          <h2>I build modern and responsive web applications.</h2>

          <p className="hero-description">
            A Software Engineering graduate passionate about web development,
            building practical applications, and learning new technologies. I
            enjoy turning ideas into useful digital solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/MuhammadQasim2004"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-qasim-961b2140b"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-card">
          <img
            src={profileImg}
            alt="Muhammad Qasim"
            className="profile-image"
          />

          <h3>Muhammad Qasim</h3>
          <p>Software Engineer</p>

          <div className="availability">Open to opportunities</div>
        </div>
      </section>

      <section id="about" className="section">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2 className="section-title">About Me</h2>

        <p className="section-description">
          I am a recently graduated Software Engineer from Islamia College
          University Peshawar, with a CGPA of 3.10. I have practical experience
          in full-stack web development and working with modern technologies
          such as React, Node.js, Express.js, and MySQL.
          <br />
          <br />
          I have developed academic and personal projects, including a Point of
          Sale Management System and a Student Management System. Through my
          internships and training, I have also developed communication,
          teamwork, and problem-solving skills.
          <br />
          <br />I am continuously improving my development skills and exploring
          DevOps technologies.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <strong>Education</strong>
            <span>BS Software Engineering</span>
          </div>
          <div className="info-card">
            <strong>University</strong>
            <span>Islamia College University Peshawar</span>
          </div>
          <div className="info-card">
            <strong>CGPA</strong>
            <span>3.10 / 4.00</span>
          </div>
          <div className="info-card">
            <strong>Location</strong>
            <span>Peshawar, Pakistan</span>
          </div>
        </div>
      </section>

      <section id="skills" className="section section-alt">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-description">
          Technologies and tools I use to develop web applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>

        <div className="additional-skills">
          <h3>Other Skills</h3>
          <p>
            Microsoft Office · MS Word · MS Excel · PowerPoint · Documentation ·
            Data Entry · Communication · Teamwork
          </p>
        </div>
      </section>

      <section id="projects" className="section">
        <p className="eyebrow">MY RECENT WORK</p>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-description">
          Some applications I have developed during my learning and academic
          journey.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-icon">&lt;/&gt;</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technology-list">{project.technologies}</div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section section-alt">
        <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
        <h2 className="section-title">Experience & Training</h2>

        <div className="experience-list">
          {experiences.map((item) => (
            <article className="experience-card" key={item.company}>
              <div className="experience-dot"></div>
              <div>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">ACADEMIC BACKGROUND</p>
        <h2 className="section-title">Education</h2>

        <div className="education-card">
          <h3>BS Software Engineering</h3>
          <p>Islamia College University Peshawar</p>
          <p>CGPA: 3.10 / 4.00</p>
          <span>Graduated: 2026</span>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <p className="eyebrow">LET'S CONNECT</p>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
          I am open to professional opportunities, internships, and
          collaborations. Feel free to contact me.
        </p>

        <div className="contact-details">
          <a href="mailto:muhammad.qasim.dev.2004@gmail.com">
            muhammad.qasim.dev.2004@gmail.com
          </a>
          <a href="tel:+3330710732">+333-071-0732</a>
          <a
            href="https://www.linkedin.com/in/muhammad-qasim-961b2140b"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn Profile
          </a>
          <a
            href="https://github.com/MuhammadQasim2004"
            target="_blank"
            rel="noreferrer"
          >
            GitHub Profile
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Muhammad Qasim. Built with React.</p>
      </footer>
    </main>
  );
}

export default App;
