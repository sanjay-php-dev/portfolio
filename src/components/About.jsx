
const About = () => {
  return (
    <section id="about" className="about section light-background">

      <div className="container section-title" data-aos="fade-up">
        <h2>About Me</h2>
      </div>

      <div className="container">
        <div className="row gy-4">

          <div className="col-lg-6 content" data-aos="fade-up" data-aos-delay="100">
            <p>
              I am a passionate PHP Laravel Developer with experience
              in developing dynamic, scalable and user-friendly web
              applications.
            </p>

            <ul>
              <li>
                <i className="bi bi-check2-circle"></i>
                <span>Developing dynamic web applications using Laravel.</span>
              </li>
              <li>
                <i className="bi bi-check2-circle"></i>
                <span>Building RESTful APIs and backend integrations.</span>
              </li>
              <li>
                <i className="bi bi-check2-circle"></i>
                <span>Working with MySQL, JavaScript, React and PHP.</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
            <p>
              I focus on writing clean, maintainable code and creating
              efficient solutions. I enjoy learning new technologies
              and improving application performance.
            </p>

            <a href="#contact" className="read-more">
              <span>Contact Me</span>
              <i className="bi bi-arrow-right"></i>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
