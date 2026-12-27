
const Services = () => {

  const services = [
    {
      icon: "bi-code-slash",
      title: "Web Development",
      description:
        "Developing responsive, dynamic and scalable web applications using PHP and Laravel."
    },
    {
      icon: "bi-database",
      title: "Backend Development",
      description:
        "Building secure backend systems, database management and business logic."
    },
    {
      icon: "bi-cloud-arrow-down",
      title: "REST API Development",
      description:
        "Creating RESTful APIs and integrating third-party services with web applications."
    },
    {
      icon: "bi-phone",
      title: "Frontend Development",
      description:
        "Creating responsive user interfaces using HTML, CSS, Bootstrap, JavaScript and React."
    }
  ];

  return (
    <section id="services" className="services section light-background">

      <div className="container section-title" data-aos="fade-up">
        <h2>Services</h2>
        <p>
          Delivering reliable web development solutions using modern
          technologies and development practices.
        </p>
      </div>

      <div className="container">
        <div className="row gy-4">

          {services.map((service, index) => (
            <div
              className="col-xl-3 col-md-6 d-flex"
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
