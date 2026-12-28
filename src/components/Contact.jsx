import React, { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000/api/options";

const Contact = () => {

  const [contactInfo, setContactInfo] = useState({});

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch contact info.");
      }

      const result = await response.json();

      setContactInfo(result?.data?.contact || {});

    } catch (error) {
      console.error("Error fetching contact info:", error);
    }
  };
  

  return (
    <section id="contact" className="contact section">

      <div className="container section-title" data-aos="fade-up">
        <h2>Contact</h2>
        <p>
          Have a project or opportunity in mind?
          Feel free to get in touch.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row gy-4">

            <div className="col-lg-4">        
                <div className="info-item d-flex" data-aos="fade-up">
                    <i className="bi bi-geo-alt flex-shrink-0"></i>
                    <div>
                    <h3>Location</h3>
                    <p> {contactInfo.location}</p>
                    </div>
                </div>
            </div>

            <div className="col-lg-4">
              <div className="info-item d-flex" data-aos="fade-up">
                <i className="bi bi-envelope flex-shrink-0"></i>
                <div>
                  <h3>Email</h3>
                  <p><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="info-item d-flex" data-aos="fade-up">
                <i className="bi bi-telephone flex-shrink-0"></i>
                <div>
                  <h3>Phone</h3>
                  <p><a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></p>
                </div>
              </div>

            </div>

        </div>
        </div>
    </section>
  );
};

export default Contact;
