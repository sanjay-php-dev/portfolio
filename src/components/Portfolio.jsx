
import { useEffect, useRef, useState } from "react";
import Isotope from "isotope-layout";
import imagesLoaded from "imagesloaded";

const portfolioItems = [
  {
    title: "App 1",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-portrait-1.webp",
    category: "app",
  },
  {
    title: "Product 1",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-1.webp",
    category: "product",
  },
  {
    title: "Branding 1",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-3.webp",
    category: "branding",
  },
  {
    title: "App 2",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-4.webp",
    category: "app",
  },
  {
    title: "Product 2",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-portrait-2.webp",
    category: "product",
  },
  {
    title: "Branding 2",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-portrait-3.webp",
    category: "branding",
  },
  {
    title: "App 3",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-7.webp",
    category: "app",
  },
  {
    title: "Product 3",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-8.webp",
    category: "product",
  },
  {
    title: "Branding 3",
    description: "Lorem ipsum, dolor sit",
    image: "portfolio-9.webp",
    category: "branding",
  },
];

const filters = [
  { label: "All", value: "*" },
  { label: "App", value: ".filter-app" },
  { label: "Card", value: ".filter-product" },
  { label: "Web", value: ".filter-branding" },
];

function Portfolio() {
  const gridRef = useRef(null);
  const isotopeRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState("*");

  // Initialize Isotope once
  useEffect(() => {
    const grid = gridRef.current;

    if (!grid) return;

    const isotope = new Isotope(grid, {
      itemSelector: ".isotope-item",
      layoutMode: "masonry",
      percentPosition: true,
      masonry: {
        columnWidth: ".portfolio-item",
      },
    });

    isotopeRef.current = isotope;

    // Recalculate layout after images load
    const imageLoader = imagesLoaded(grid, () => {
      isotope.layout();
    });

    // Initialize GLightbox
    const lightbox = window.GLightbox?.({
      selector: ".portfolio .glightbox",
    });

    return () => {
      imageLoader.off("progress");
      isotope.destroy();
      isotopeRef.current = null;
      lightbox?.destroy();
    };
  }, []);

  // Apply selected filter
  useEffect(() => {
    if (isotopeRef.current) {
      isotopeRef.current.arrange({
        filter: activeFilter,
      });
    }
  }, [activeFilter]);

  return (
    <section id="portfolio" className="portfolio section">

      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Portfolio</h2>
        <p>
          Necessitatibus eius consequatur ex aliquid fuga eum quidem
          sint consectetur velit
        </p>
      </div>

      <div className="container">

        <div
          className="isotope-layout"
          data-default-filter="*"
          data-layout="masonry"
          data-sort="original-order"
        >

          {/* Portfolio Filters */}
          <ul
            className="portfolio-filters isotope-filters"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {filters.map((filter) => (
              <li
                key={filter.value}
                className={
                  activeFilter === filter.value ? "filter-active" : ""
                }
                onClick={() => setActiveFilter(filter.value)}
                style={{ cursor: "pointer" }}
              >
                {filter.label}
              </li>
            ))}
          </ul>

          {/* Portfolio Items */}
          <div
            ref={gridRef}
            className="row gy-4 isotope-container"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {portfolioItems.map((item, index) => {
              const imagePath = `/assets/img/portfolio/${item.image}`;

              return (
                <div
                  key={index}
                  className={`col-lg-4 col-md-6 portfolio-item isotope-item filter-${item.category}`}
                >
                  <img
                    src={imagePath}
                    className="img-fluid"
                    alt={item.title}
                  />

                  <div className="portfolio-info">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>

                    <a
                      href={imagePath}
                      title={item.title}
                      data-gallery={`portfolio-gallery-${item.category}`}
                      className="glightbox preview-link"
                    >
                      <i className="bi bi-zoom-in"></i>
                    </a>

                    <a
                      href="#contact"
                      title="More Details"
                      className="details-link"
                    >
                      <i className="bi bi-link-45deg"></i>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Portfolio;
