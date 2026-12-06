import { useEffect, useState } from "react";
import "./App.css";
import profileImg from "./assets/Qasim-image.jpg";

/* ---------------- DATA ---------------- */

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
  "DevOps Fundamentals",
  "Docker (Learning)",
  "CI/CD Basics",
  "Linux & Shell",
];

const projects = [
  {
    title: "Point of Sale (POS) Management System",
    description:
      "A full-stack shop management platform with product, customer, user, and sales modules. Features secure authentication, full CRUD operations, advanced search and filtering, reporting, and a normalized MySQL database — designed for real-world retail workflows.",
    technologies: "React · Tailwind CSS · Node.js · Express · MySQL",
  },
  {
    title: "Student Management System",
    description:
      "A robust web application for managing student enrollment, departments, and courses, with role-based authentication, CRUD operations, search, and reliable database integration using modern full-stack tooling.",
    technologies: "React · Node.js · Express · MySQL · Sequelize",
  },
  {
    title: "Dice Game",
    description:
      "An interactive React game featuring random dice rolls, dynamic score tracking, reusable components, and a fully responsive UI — built to sharpen component design and state management skills.",
    technologies: "React · JavaScript · CSS",
  },
];

const experiences = [
  {
    company: "SafeX Solutions",
    role: "Remote Software Intern",
    description:
      "Worked within a professional software development environment, contributing to real tasks and sharpening technical, collaboration, and problem-solving skills.",
  },
  {
    company: "Alkhidmat Foundation",
    role: "Volunteer Management Intern",
    description:
      "Collaborated with the Volunteer Management Department, gaining hands-on experience in coordination, communication, and organizational operations.",
  },
  {
    company: "NAVTTC",
    role: "Web Development Trainee",
    description:
      "Completed intensive practical training in HTML, CSS, JavaScript, Bootstrap, and responsive web design, and delivered multiple web development projects.",
  },
];

const stats = [
  { number: 15, suffix: "+", label: "Technologies Used" },
  { number: 3, suffix: "+", label: "Featured Projects" },
  { number: 3, suffix: "+", label: "Internships & Training" },
  { number: 2026, suffix: "", label: "Graduation Year" },
];

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const LINKEDIN = "https://www.linkedin.com/in/muhammad-qasim-961b2140b";
const GITHUB = "https://github.com/MuhammadQasim2004";

/* ---------------- HOOKS ---------------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useActiveNav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter(Boolean);

    const onScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = "";
      sections.forEach((s) => {
        if (scrollY >= s.offsetTop) current = s.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

function useCountUp(target, duration = 1500, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

function StatCard({ stat, started }) {
  const value = useCountUp(stat.number, 1600, started);
  return (
    <div className="stat-card">
      <div className="stat-number">
        {value}
        {stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

/* ---------------- ONE-PAGE CV ---------------- */

function CVPage() {
  return (
    <div className="cv-page">
      {/* HEADER */}
      <div className="cv-header">
        <h1>Muhammad Qasim</h1>
        <div className="cv-role">
          Software Engineer · Full Stack Developer · DevOps Enthusiast
        </div>
        <div className="cv-contact">
          <span>Peshawar, Pakistan</span>
          <span>muhammad.qasim.dev.2004@gmail.com</span>
          <span>+92 333 071 0732</span>
          <a href={LINKEDIN}>{LINKEDIN}</a>
          <a href={GITHUB}>{GITHUB}</a>
        </div>
      </div>

      <div className="cv-body">
        {/* LEFT COLUMN */}
        <div className="cv-main">
          <div className="cv-section">
            <h2>Professional Summary</h2>
            <p>
              Software Engineering graduate with hands-on experience in
              full-stack web development using React, Node.js, Express, and
              MySQL. Skilled in building responsive, user-focused applications,
              designing REST APIs, and managing relational databases. Actively
              expanding into DevOps and operations engineering, with an
              interest in automation, CI/CD, and reliable deployment practices.
            </p>
          </div>

          <div className="cv-section">
            <h2>Experience &amp; Training</h2>
            {experiences.map((e) => (
              <div className="cv-role-item" key={e.company}>
                <div className="cv-role-title">{e.role}</div>
                <div className="cv-role-meta">{e.company}</div>
                <p>{e.description}</p>
              </div>
            ))}
          </div>

          <div className="cv-section">
            <h2>Selected Projects</h2>
            {projects.map((p) => (
              <div className="cv-role-item" key={p.title}>
                <div className="cv-role-title">{p.title}</div>
                <div className="cv-role-meta">{p.technologies}</div>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="cv-side">
          <div className="cv-section">
            <h2>Technical Skills</h2>
            <div className="cv-skill-list">
              {skills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div className="cv-section">
            <h2>Education</h2>
            <div className="cv-role-item">
              <div className="cv-role-title">BS Software Engineering</div>
              <div className="cv-role-meta">
                Islamia College University Peshawar
              </div>
              <p>Graduated: 2026</p>
            </div>
          </div>

          <div className="cv-section">
            <h2>Focus Areas</h2>
            <ul className="cv-list">
              <li>Full Stack Web Development</li>
              <li>REST API Design</li>
              <li>Database Design &amp; MySQL</li>
              <li>DevOps Fundamentals</li>
              <li>CI/CD &amp; Automation (learning)</li>
              <li>Responsive UI Engineering</li>
            </ul>
          </div>

          <div className="cv-section">
            <h2>Soft Skills</h2>
            <ul className="cv-list">
              <li>Communication &amp; Teamwork</li>
              <li>Problem Solving</li>
              <li>Time Management</li>
              <li>Continuous Learning</li>
              <li>Documentation</li>
            </ul>
          </div>

          <div className="cv-section">
            <h2>Languages</h2>
            <ul className="cv-list">
              <li>English — Professional</li>
              <li>Urdu — Native</li>
              <li>Pashto — Native</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- APP ---------------- */

function App() {
  useReveal();
  const active = useActiveNav();
  const [showTop, setShowTop] = useState(false);
  const [statsStarted, setStatsStarted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 500);
      const strip = document.getElementById("stats-strip");
      if (strip && !statsStarted) {
        if (strip.getBoundingClientRect().top < window.innerHeight - 80) {
          setStatsStarted(true);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [statsStarted]);

  const handleDownloadCV = () => {
    // The CVPage element is always in the DOM but hidden on screen.
    // Printing triggers @media print, which hides the portfolio
    // and shows only the one-page CV.
    window.print();
  };

  return (
    <main>
      {/* The hidden one-page CV — visible only when printing */}
      <CVPage />

      {/* ================= NAV ================= */}
      <nav className="navbar">
        <a href="#home" className="brand">
          MQ<span>.</span>
        </a>

        <div className="nav-links">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? "active" : ""}
            >
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section id="home" className="hero-section">
        <div className="hero-content reveal">
          <p className="eyebrow">
            Software Engineer · Full Stack & DevOps Enthusiast
          </p>

          <h1>
            Hi, I'm <span>Muhammad Qasim</span>
          </h1>

          <h2>I design, build, and ship modern, scalable web applications.</h2>

          <p className="hero-description">
            A Software Engineering graduate passionate about full-stack
            development, clean architecture, and automation. I turn ideas into
            reliable, high-performance digital products — from responsive
            interfaces in React to robust Node.js APIs and MySQL databases,
            while continuously expanding into DevOps, CI/CD, and cloud
            operations.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>
            <button
              type="button"
              onClick={handleDownloadCV}
              className="btn btn-outline"
            >
              Download CV
            </button>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="mailto:muhammad.qasim.dev.2004@gmail.com">Email</a>
          </div>
        </div>

        <div className="hero-card reveal">
          <img
            src={profileImg}
            alt="Muhammad Qasim"
            className="profile-image"
          />
          <h3>Muhammad Qasim</h3>
          <p>Software Engineer · Full Stack Developer</p>
          <div className="availability">Open to opportunities</div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <div id="stats-strip" className="stats-strip">
        {stats.map((s) => (
          <StatCard key={s.label} stat={s} started={statsStarted} />
        ))}
      </div>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section">
        <p className="eyebrow">Get to know me</p>
        <h2 className="section-title reveal">About Me</h2>

        <p className="section-description reveal">
          I'm a Software Engineering graduate from Islamia College University
          Peshawar with a strong foundation in full-stack web development. I
          specialize in building responsive, user-focused applications using
          React, Node.js, Express, and MySQL — and I'm actively growing into
          DevOps and operations engineering to bridge development and
          deployment.
          <br />
          <br />
          I've delivered academic and personal projects including a complete
          Point of Sale Management System and a Student Management System,
          covering everything from database design and authentication to
          search, filtering, and reporting. My internships and training have
          strengthened my communication, teamwork, and problem-solving
          abilities in real professional environments.
          <br />
          <br />
          I'm driven by continuous learning, clean code, and automation — and
          I'm always exploring modern DevOps practices to build faster, more
          reliable software.
        </p>

        <div className="info-grid reveal">
          <div className="info-card">
            <strong>Education</strong>
            <span>BS Software Engineering</span>
          </div>
          <div className="info-card">
            <strong>University</strong>
            <span>Islamia College University Peshawar</span>
          </div>
          <div className="info-card">
            <strong>Focus Areas</strong>
            <span>Full Stack Development · DevOps</span>
          </div>
          <div className="info-card">
            <strong>Location</strong>
            <span>Peshawar, Pakistan</span>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section section-alt">
        <p className="eyebrow">What I work with</p>
        <h2 className="section-title reveal">Technical Skills</h2>
        <p className="section-description reveal">
          A growing toolkit spanning frontend, backend, databases, and DevOps
          fundamentals — the technologies I use to build and ship modern web
          applications.
        </p>

        <div className="skills-grid reveal">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>

        <div className="additional-skills reveal">
          <h3>Additional Skills</h3>
          <p>
            Microsoft Office · MS Word · MS Excel · PowerPoint · Documentation ·
            Data Entry · Communication · Teamwork · Problem Solving · Time
            Management · Continuous Learning
          </p>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="section">
        <p className="eyebrow">My recent work</p>
        <h2 className="section-title reveal">Featured Projects</h2>
        <p className="section-description reveal">
          Real applications I've designed and built — each one sharpening my
          skills in architecture, UI/UX, databases, and full-stack integration.
        </p>

        <div className="projects-grid reveal">
          {projects.map((p) => (
            <article className="project-card" key={p.title}>
              <div className="project-icon">&lt;/&gt;</div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="technology-list">{p.technologies}</div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section id="experience" className="section section-alt">
        <p className="eyebrow">My professional journey</p>
        <h2 className="section-title reveal">Experience & Training</h2>

        <div className="experience-list reveal">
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

      {/* ================= EDUCATION ================= */}
      <section className="section">
        <p className="eyebrow">Academic background</p>
        <h2 className="section-title reveal">Education</h2>

        <div className="education-card reveal">
          <h3>BS Software Engineering</h3>
          <p>Islamia College University Peshawar</p>
          <span>Graduated: 2026</span>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section contact-section">
        <p className="eyebrow">Let's connect</p>
        <h2 className="section-title reveal">Get In Touch</h2>
        <p className="section-description reveal">
          I'm open to professional opportunities, internships, and
          collaborations in software engineering, web development, and DevOps.
          Feel free to reach out — I'd love to hear from you.
        </p>

        <div className="contact-details reveal">
          <a href="mailto:muhammad.qasim.dev.2004@gmail.com">
            muhammad.qasim.dev.2004@gmail.com
          </a>
          <a href="tel:+923330710732">+92 333 071 0732</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn Profile
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub Profile
          </a>
        </div>

        <div style={{ marginTop: 30 }}>
          <button
            type="button"
            onClick={handleDownloadCV}
            className="btn btn-primary"
          >
            Download My CV
          </button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Muhammad Qasim · Built with{" "}
          <span className="heart">♥</span> using React
        </p>
      </footer>

      {/* ================= BACK TO TOP ================= */}
      <button
        type="button"
        className={`back-to-top ${showTop ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </main>
  );
}

export default App;