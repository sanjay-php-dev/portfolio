import React from "react";
// import "./services.css";

const Services = () => {

  const services = [
    {
      icon: "bi-globe",
      title: "Backend Development",
      technologies: ["PHP", "Laravel", "CodeIgniter", "Core PHP"],
      description:
        "Building secure backend systems, database management and business logic."
    },
    {
      icon: "bi-cloud-arrow-down",
      title: "REST API Development",
      technologies: ["REST APIs", "JSON", "Postman"],
      description:
        "Creating RESTful APIs and integrating third-party services with web applications."
    },
    {
      icon: "bi-database",
      title: "Database Development",
      technologies: ["MySQL", "Database Design", "Query Optimization"],
      description:
        "Database architecture, complex queries and performance optimization."
    },
    {
      icon: "bi-pc-display",
      title: "Frontend Development",
      technologies: ["HTML", "CSS", "Bootstrap", "jQuery"],
      description:
        "Creating responsive user interfaces using HTML, CSS, Bootstrap, JavaScript and React."
    },
    
    {
      icon: "bi-wordpress",
      title: "CMS Development",
      technologies: ["WordPress", "WooCommerce", "Plugins"],
      description:
        "Theme customization, plugin development and CMS integration."
    },
    {
      icon: "bi-phone",
      title: "Tools & Deployment",
      technologies: ["Git", "GitHub", "Hosting", "Deployment"],
      description:
        "Version control, application deployment and maintenance."
    }
  ];

  return (
    <section id="services" className="services section">

      <div className="container section-title" data-aos="fade-up">
        <h2>Technical Expertise</h2>
        <p>Technologies, frameworks, tools and development practices I work with</p>
      </div>

      <div className="container">
        <div className="row gy-4">

          {services.map((service, index) => (
            <div
              className="col-xl-4 col-md-6 d-flex"
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
              key={service.title}
            >
              <div className="service-item position-relative">

                <div className="icon">
                  <i className={`bi ${service.icon} icon`}></i>
                </div>

                <h4>
                  <a href="#contact" className="stretched-link">
                    {service.title}
                  </a>
                </h4>

                <div className="tech-badges">
                  {service.technologies.map((tech) => (
                    <span className="tech-badge" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                  
                <p>{service.description}</p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
