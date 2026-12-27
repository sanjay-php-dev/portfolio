
const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect this form to your Laravel contact API.
    // Example: POST /api/contact
  };

  return (
    <section id="contact" className="contact section light-background">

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
                    <p>Rajkot, Gujarat, India</p>
                    </div>
                </div>
            </div>

            <div className="col-lg-4">
              <div className="info-item d-flex" data-aos="fade-up">
                <i className="bi bi-envelope flex-shrink-0"></i>
                <div>
                  <h3>Email</h3>
                  <p>your-email@example.com</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="info-item d-flex" data-aos="fade-up">
                <i className="bi bi-telephone flex-shrink-0"></i>
                <div>
                  <h3>Phone</h3>
                  <p>+91 XXXXXXXXXX</p>
                </div>
              </div>

            </div>

        </div>
        </div>
    </section>
  );
};

export default Contact;
