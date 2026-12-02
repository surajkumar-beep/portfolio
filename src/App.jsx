import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

const skills = {
  "Programming Languages": ["Java", "Python", "SQL"],
  Backend: ["Core Java", "JDBC", "Spring Boot", "Servlets"],
  Frontend: ["HTML", "CSS", "JavaScript", "React.js"],
  Database: ["MySQL"],
  Tools: ["GitHub", "VS Code", "Eclipse", "STS"]
};

const projects = [
  {
    name: "RoadRisk AI",
    description: "Developed an ML-powered road accident severity prediction and analytics platform using Flask.",
    technologies: ["Python", "Machine Learning", "Flask"],
    link: "https://github.com/surajkumar-beep/RoadRisk"
  },
  {
    name: "E-Commerce Web Application",
    description: "Developed a full-stack e-commerce application with authentication, cart management, and order processing.",
    technologies: ["JSP", "Servlets", "JDBC", "MySQL", "Apache Tomcat"],
    link: "https://github.com/surajkumar-beep/ECommerce-Website"
  },
  {
    name: "Smart Chatbot for Java Query Language",
    description: "Developed an AI-powered Java debugging assistant using NLP and Flask to detect 35+ Java errors and provide relevant fixes.",
    technologies: ["Python", "NLP", "TF-IDF", "Flask", "Java (javac)", "HTML/CSS"],
    link: "https://github.com/surajkumar-beep/java-chatbot"
  },
  {
    name: "AI-Based Personal Voice Assistant",
    description: "Built a Python-based AI voice assistant for hands-free desktop automation and voice commands.",
    technologies: ["Python", "Speech Recognition", "Automation", "Cohere/OpenAI API"],
    link: "https://github.com/surajkumar-beep/Personal-Voice-Assistant"
  },
  {
    name: "Stock Price Prediction System",
    description: "Developed a stock price prediction system using machine learning and deep learning models.",
    technologies: ["Python", "Machine Learning", "Pandas", "NumPy", "Matplotlib"],
    link: "https://github.com/surajkumar-beep/Stock-Price-Prediction"
  }
];

const education = [
  {
    name: "GIET University",
    course: "B.Tech in Computer Science and Engineering",
    result: "CGPA: 8.59"
  },
  {
    name: "Sri Chaitanya Junior College",
    course: "Higher Secondary Education",
    result: "Percentage: 95.2%"
  },
  {
    name: "Gnana Bharati English Medium School",
    course: "Matriculation",
    result: "Percentage: 74.5%"
  }
];

const certifications = [
  {
    provider: "Oracle",
    name: "Data Science Professional Certification",
    link: "https://drive.google.com/file/d/1Gi0g4TUFs2YgD3bYHV0vNlysGKYLRR0H/view?usp=drive_link"
  },
  {
    provider: "AWS",
    name: "Certificate of Python – AWS",
    link: "https://drive.google.com/file/d/1Gz3EURux92TY3grEcMJGftM-odGNqRkk/view?usp=drive_link"
  },
  {
    provider: "Infosys",
    name: "Front End Web Development",
    link: "https://drive.google.com/file/d/1EBvr1hAL_ROijiXsuQrIJSbSTZgheL0H/view?usp=drive_link"
  },
  {
    provider: "Eduskills Academy",
    name: "Java Full Stack Developer Internship",
    link: "https://drive.google.com/file/d/1sH6DFhm_idd03sYyJspIOBIrh5tp6cHO/view?usp=sharing"
  },
  {
    provider: "Eduskills Academy",
    name: "SQL and Database Management Internship",
    link: "https://drive.google.com/file/d/16etT3Un4uDoZsBBY6-hmhTrGuBVhLNgI/view?usp=drive_link"
  }
];

function App() {
  const [theme, setTheme] = useState("light");
  const [emailStatus, setEmailStatus] = useState("");

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setEmailStatus("Sending message...");

    const form = event.target;

    const templateParams = {
      from_name: form.elements.namedItem("name").value,
      from_email: form.elements.namedItem("email").value,
      subject: form.elements.namedItem("subject").value,
      message: form.elements.namedItem("message").value
    };

    try {
      await emailjs.send(
        "service_an517jd",
        "template_16lpoek",
        templateParams,
        "CDtD_D6lXSulNh2I3"
      );

      setEmailStatus("Your message has been sent successfully.");
      form.reset();
    } catch (error) {
      setEmailStatus("Message could not be sent. Please try again.");
    }
  };

  return (
    <div className={`portfolio ${theme}`}>
      <nav className="navbar">
        <a href="#home" className="logo">Suraj.</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="theme-button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>

      <section className="hero section" id="home">
        <div className="hero-content">
          <p className="eyebrow">Hello, I'm</p>
          <h1>Suraj Kumar Mahapatro</h1>
          <h2>Aspiring Java Developer</h2>
          <p>
            I enjoy building software, solving problems and learning
            new technologies to develop useful applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button primary">View My Projects</a>
            <a href="/Suraj-Resume.pdf" download className="button secondary">Download Resume</a>
            <a href="#contact" className="button secondary">Contact Me</a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/profile.jpg" alt="Suraj Kumar Mahapatro" />
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-heading">
          <p className="eyebrow">Get to know me</p>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <p>
            I am an aspiring Java Developer with an interest in software
            development and problem-solving. I enjoy working with Java,
            learning backend technologies and building practical applications.
          </p>
          <p>
            Currently, I am improving my skills in Data Structures and
            Algorithms using Java, Spring Boot, REST APIs and React.js.
            My goal is to grow as a Software Developer.
          </p>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">What I work with</p>
          <h2>My Skills</h2>
        </div>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill-card" key={category}>
              <h3>{category}</h3>
              <div className="skill-list">
                {items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">What I've built</p>
          <h2>My Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="skill-list">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a href={project.link} target="_blank" rel="noreferrer">
                View on GitHub →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">My journey</p>
          <h2>Experience</h2>
        </div>

        <div className="experience-grid">
          <div className="info-card">
            <h3>Eduskills</h3>
            <p>
              Completed a virtual internship in Java Full Stack Development,
              building web applications using Java and frontend technologies.
              Gained practical experience in backend development, database
              integration, and web technologies.
            </p>
          </div>

          <div className="info-card">
            <h3>Hebbale Academy</h3>
            <p>
              Completed a 45-day virtual internship in Python and AWS Cloud
              Services through the Industry Exposure Program. Gained hands-on
              experience with AWS, web technologies, Python, and cloud-based
              application development.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <div className="section-heading">
          <p className="eyebrow">Academic background</p>
          <h2>Education</h2>
        </div>

        <div className="education-grid">
          {education.map((item) => (
            <div className="info-card education-card" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.course}</p>
              <p>{item.result}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="certifications">
        <div className="section-heading">
          <p className="eyebrow">My learning journey</p>
          <h2>Certifications</h2>
        </div>

        <div className="certification-grid">
          {certifications.map((certificate) => (
            <div className="info-card certificate-card" key={certificate.name}>
              <h3>{certificate.provider}</h3>
              <p>{certificate.name}</p>
              <a href={certificate.link} target="_blank" rel="noreferrer">
                View Certificate →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Let's connect</p>
          <h2>Contact Me</h2>
        </div>

        <div className="contact-content">
          <p>Have a question or an opportunity? Send me a message.</p>

          <a href="mailto:saikumarmahapatro18@gmail.com" className="contact-email">
            saikumarmahapatro18@gmail.com
          </a>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <input name="name" type="text" placeholder="Your Name" required />
            <input name="email" type="email" placeholder="Your Email" required />
            <input name="subject" type="text" placeholder="Subject" required />
            <textarea name="message" placeholder="Your Message" rows="6" required />
            <button type="submit" className="button primary">Send Message</button>
            <p className="email-status" aria-live="polite">{emailStatus}</p>
          </form>

          <div className="social-links">
            <a href="https://github.com/surajkumar-beep/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/surajkumarmahapatro11/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Suraj Kumar Mahapatro. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
