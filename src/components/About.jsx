import React, { useState, useEffect } from "react";
import { API_ENDPOINTS } from "../config/api";

const API_URL = API_ENDPOINTS.OPTIONS;
console.log("API_URL:", API_URL);

const About = () => {
  const [aboutInfo, setAboutInfo] = useState("");

  useEffect(() => {
    const fetchAboutInfo = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();
        const details = result?.data?.about_details || "";
      
        setAboutInfo(details);
      } catch (error) {
        console.error("Error fetching about info:", error);
      }
    };

    fetchAboutInfo();
  }, []);

  return (
    <section id="about" className="about section">
      <div className="container section-title" data-aos="fade-up">
        <h2>About Me</h2>
      </div>

      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-5" data-aos="fade-up" data-aos-delay="200">
            <img
              src="/assets/img/why-us.png"
              className="img-fluid aos-init aos-animate"
              alt="About me illustration"
              data-aos="zoom-in"
              data-aos-delay="100"
            />
          </div>
          
          <div className="col-lg-7 content" data-aos="fade-up" data-aos-delay="100">
            {aboutInfo
              .split(/\s{2,}|\n+/)
              .map((paragraph) => paragraph.trim())
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            {/* <ul className="list-unstyled">
              {aboutInfo
                .split(".")
                .map((sentence) => sentence.trim())
                .filter((sentence) => sentence.length > 0)
                .map((sentence, index) => (
                  <li key={index} className="mb-2">
                    {sentence}
                  </li>
                ))}
            </ul> */}
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default About;
