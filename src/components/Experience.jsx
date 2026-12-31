
import { useEffect, useState } from "react";
import "./Experience.css";
import { API_ENDPOINTS } from "../config/api";

const API_URL = API_ENDPOINTS.EXPERIENCE;
console.log("API_URL:", API_URL);

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch experiences");
        }

        const result = await response.json();

        setExperiences(result.data ?? []);
      } catch (err) {
        console.error("Experience API Error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  // Normalize responsibilities from API
  const getResponsibilities = (responsibilities) => {
    if (!responsibilities) return [];

    let items = responsibilities;

    if (typeof items === "string") {
      try {
        items = JSON.parse(items);
      } catch {
        return [items];
      }
    }

    if (!Array.isArray(items)) return [];

    return items
      .map((item) => {
        if (typeof item === "string") return item;

        return item?.value ?? item?.point ?? "";
      })
      .filter(Boolean);
  };

  return (
    <section id="experience" className="experience section light-background">

      <div className="container section-title">
        <h2>Professional Experience</h2>
        <p>My professional journey and career growth.</p>
      </div>

      <div className="container">

        {loading && (
          <div className="experience-message">
            Loading experience...
          </div>
        )}

        {error && (
          <div className="experience-message">
            Unable to load professional experience.
          </div>
        )}

        {!loading && !error && experiences.length === 0 && (
          <div className="experience-message">
            No experience records available.
          </div>
        )}

        {!loading && !error && experiences.length > 0 && (
          <div className="experience-timeline">

            {experiences.map((experience, index) => {
              const responsibilities = getResponsibilities(
                experience.responsibilities
              );

              return (
                <div
                  className={`experience-item ${
                    experience.is_current ? "current" : ""
                  }`}
                  key={experience.id}
                >

                  {/* Left: Employment Duration */}
                  <div className="experience-date">
                    <span>
                      {experience.start_date}
                      {" – "}
                      {experience.end_date || "Present"}
                    </span>
                  </div>

                  {/* Center: Timeline */}
                  <div className="experience-marker">
                    <span className="marker-dot"></span>
                  </div>

                  {/* Right: Experience Details */}
                  <div className="experience-content">

                    <div className="experience-header">

                      <h3>{experience.job_title}</h3>

                      {experience.is_current && (
                        <span className="current-badge">
                          <i className="bi bi-circle-fill"></i>
                          Currently Working
                        </span>
                      )}

                    </div>

                    <div className="experience-company">
                      <i className="bi bi-building"></i>
                      <span>{experience.company_name}</span>
                    </div>

                    {responsibilities.length > 0 && (
                      <ul className="experience-responsibilities">
                        {responsibilities.map((point, pointIndex) => (
                          <li key={pointIndex}>{point}</li>
                        ))}
                      </ul>
                    )}

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </section>
  );
};

export default Experience;
