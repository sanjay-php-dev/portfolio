
const Skills = () => {

  const skills = [
    { name: "PHP", value: 90 },
    { name: "Laravel", value: 90 },
    { name: "MySQL", value: 85 },
    { name: "JavaScript", value: 75 },
    { name: "React", value: 70 },
    { name: "HTML & CSS", value: 90 },
  ];

  return (
    <section id="skills" className="skills section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row">

          <div className="col-lg-6 d-flex align-items-center">
            <img
              src="/assets/img/illustration/illustration-10.webp"
              className="img-fluid"
              alt="Technical Skills"
            />
          </div>

          <div className="col-lg-6 pt-4 pt-lg-0 content">

            <h3>My Technical Skills</h3>

            <p className="fst-italic">
              Experienced in developing dynamic web applications,
              REST APIs and responsive user interfaces using modern
              web technologies.
            </p>

            <div className="skills-content skills-animation">

              {skills.map((skill) => (
                <div className="progress" key={skill.name}>
                  <span className="skill">
                    <span>{skill.name}</span>
                    <i className="val">{skill.value}%</i>
                  </span>

                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: `${skill.value}%` }}
                      aria-valuenow={skill.value}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
