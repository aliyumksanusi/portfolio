import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">ALIYU</div>
      </nav>

      <section id="home" className="hero">

        <img src="/a1.jpg" alt="Aliyu Muhammad" className="profile-image" />

        <h1>Aliyu Muhammad</h1>

        <h2>Frontend Developer at Neumosoft</h2>

        <p>
          Building modern, responsive and user friendly web applications.
        </p>

        <div className="hero-buttons">
          <a href="/cv.pdf" className="btn">
            Download CV
          </a>

          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>
      </section>

      <section className="section about">
  <div className="about-text">
    <h2>About Me</h2>

    <p>
      Hi, I'm Aliyu Muhammad, a Frontend Developer at Neumosoft.
      I build modern, responsive, and user friendly web applications
      using React, TypeScript, HTML, CSS, and JavaScript.
    </p>

    <p>
      I enjoy turning ideas into real products with clean code,
      responsive layouts, and excellent user experiences.
    </p>
  </div>

  <div className="about-stats">
    <div className="stat-card">
      <h3>2+</h3>
      <p>Years Experience</p>
    </div>

    <div className="stat-card">
      <h3>3+</h3>
      <p>Projects</p>
    </div>

    <div className="stat-card">
      <h3>100%</h3>
      <p>Dedication</p>
    </div>
  </div>
</section>

    <section className="section">
  <h2>Skills</h2>

  <div className="skills-grid">
    <div className="skill-card">HTML5</div>
    <div className="skill-card">CSS3</div>
    <div className="skill-card">JavaScript</div>
    <div className="skill-card">TypeScript</div>
    <div className="skill-card">React</div>
    <div className="skill-card">Git & GitHub</div>
    <div className="skill-card">Responsive Design</div>
    <div className="skill-card">UI/UX</div>
  </div>
</section>

      <section className="section">
  <h2>Projects</h2>

  <div className="projects-grid">

    <div className="project-card">
      <img
        src="https://via.placeholder.com/400x250"
        alt="KwickPay"
      />

      <div className="project-content">
        <h3>KwickPay</h3>

        <p>
          Fintech platform for airtime, data,
          electricity bills, and digital payments.
        </p>

        <div className="project-buttons">
          <a href="#" className="btn">
            Live Demo
          </a>

          <a href="#" className="btn-outline-blue">
            GitHub
          </a>
        </div>
      </div>
    </div>

    <div className="project-card">
      <img
        src="https://via.placeholder.com/400x250"
        alt="Portfolio"
      />

      <div className="project-content">
        <h3>Developer Portfolio</h3>

        <p>
          Modern responsive portfolio built with
          React, TypeScript and Vite.
        </p>

        <div className="project-buttons">
          <a href="#" className="btn">
            Live Demo
          </a>

          <a href="#" className="btn-outline-blue">
            GitHub
          </a>
        </div>
      </div>
    </div>

  </div>
</section>

   <section className="section">
  <h2>Experience</h2>

  <div className="experience-card">
    <h3>Frontend Developer</h3>

    <h4>Neumosoft</h4>

    <p>
      Developing modern web applications using
      React, TypeScript, HTML, CSS and JavaScript.
      Building responsive interfaces and improving
      user experience across multiple projects.
    </p>
  </div>
</section>

      <section id="contact" className="section">
  <h2>Contact Me</h2>

  <div className="contact-container">

    <div className="contact-info">
      <h3>Let's Work Together</h3>

      <p>
        Feel free to contact me for frontend development,
        website design, or collaboration opportunities.
      </p>

      <div className="contact-item">
        📧 aliyumksanusi@gmail.com
      </div>

      <div className="contact-item">
        📱 +2347016033777
      </div>

      <div className="contact-item">
        💼 LinkedIn
      </div>

      <div className="contact-item">
        💻 GitHub
      </div>
    </div>

    <form className="contact-form">
      <input
        type="text"
        placeholder="Your Name"
      />

      <input
        type="email"
        placeholder="Your Email"
      />

      <textarea
        placeholder="Your Message"
        rows={6}
      ></textarea>

      <button type="submit" className="btn">
        Send Message
      </button>
    </form>

  </div>
</section>

   <footer className="footer">
  <h3>Aliyu Muhammad</h3>

  <p>Frontend Developer at Neumosoft</p>

  <div className="footer-links">
    <a href="#">GitHub</a>
    <a href="#">LinkedIn</a>
    <a href="#">Email</a>
  </div>

  <p className="copyright">
    © 2026 Aliyu Muhammad. All Rights Reserved.
  </p>
</footer>
  
    </>
  );
}


export default App;