
import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000/api/skills";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch skills from Laravel API
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch skills.");
        }

        const result = await response.json();

        const skillData = Array.isArray(result)
          ? result
          : result.data || [];

        // Only active skills and sort by sort_order
        const activeSkills = skillData
          .filter((skill) => skill.is_active)
          .sort((a, b) => a.sort_order - b.sort_order);

        setSkills(activeSkills);

      } catch (err) {
        console.error("Skills API Error:", err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  return (
    <section id="skills" className="skills section light-background">

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row">

          {/* Skills Illustration */}
          <div className="col-lg-6 d-flex align-items-center">
            <img
              src="/assets/img/illustration/illustration-10.webp"
              className="img-fluid"
              alt="Technical Skills"
            />
          </div>

          {/* Skills Content */}
          <div className="col-lg-6 pt-4 pt-lg-0 content">

            <h3>My Technical Skills</h3>

            <p className="fst-italic">
              Experienced in developing dynamic web applications,
              REST APIs and responsive user interfaces using modern
              web technologies.
            </p>

            {/* Loading */}
            {loading && (
              <p>Loading skills...</p>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            {/* Skills Progress Bars */}
            {!loading && !error && skills.length > 0 && (
              <div className="skills-content skills-animation">

                {skills.map((skill) => (
                  <div className="progress" key={skill.id}>

                    <span className="skill">
                      <span>{skill.name}</span>
                      <i className="val">
                        {skill.proficiency}%
                      </i>
                    </span>

                    <div className="progress-bar-wrap">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${skill.proficiency}%`,
                        }}
                        aria-valuenow={skill.proficiency}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>

                  </div>
                ))}

              </div>
            )}

            {/* No Skills */}
            {!loading && !error && skills.length === 0 && (
              <p>No skills found.</p>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
