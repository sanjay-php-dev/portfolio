import React, { useState, useEffect } from "react";
import "./Skills.css";
import { API_ENDPOINTS } from "../config/api";

const API_URL = API_ENDPOINTS.SKILLS;
console.log("API_URL:", API_URL);

const Skills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch skills.");
        }

        const result = await response.json();

        setSkills(result?.data || []);
      } catch (error) {
        console.error("Error fetching skills:", error);
      }
    };

    fetchSkills();
  }, []);

  return (
    <section id="skills" className="skills section">

      <div className="container section-title" data-aos="fade-up">
        <h2>Technical Expertise</h2>
        <p> Technologies, frameworks, tools and development practices I work with</p>
      </div>

      <div className="container">
        <div className="row g-4">

          {skills.map((service, index) => (
            <div
              className="col-lg-4 col-md-6 col-12 d-flex"
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
              key={service.id ?? service.category}
            >
              <div className="expertise-card">

                <div className="expertise-icon">
                  <i className={service.icon}></i>
                </div>

                <h4 className="expertise-title">
                  {service.category}
                </h4>

                <div className="tech-badges">
                  {(service.skills || "")
                    .split(",")
                    .map((tech) => tech.trim())
                    .filter(Boolean)
                    .map((tech, techIndex) => (
                      <span
                        className="tech-badge"
                        key={techIndex}
                      >
                        {tech}
                      </span>
                    ))}
                </div>

                {service.short_description && (
                  <p className="expertise-description">
                    {service.short_description}
                  </p>
                )}

              </div>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
};

export default Skills;