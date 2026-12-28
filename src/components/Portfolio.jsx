
import { useEffect, useRef, useState } from "react";
import Isotope from "isotope-layout";
import imagesLoaded from "imagesloaded";

const API_URL = "http://127.0.0.1:8000/api/projects";
const STORAGE_URL = "http://127.0.0.1:8000/storage/";

function Portfolio() {
  const gridRef = useRef(null);
  const isotopeRef = useRef(null);

  const [portfolioItems, setPortfolioItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState("*");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch projects from Laravel API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch portfolio projects.");
        }

        const result = await response.json();

        const projects = Array.isArray(result)
          ? result
          : result.data || [];

        setPortfolioItems(projects);

      } catch (err) {
        console.error("Portfolio API Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Generate dynamic technology filters
  const filters = [
    { label: "All", value: "*" },
    ...Array.from(
      new Map(
        portfolioItems.map((item) => [
          item.technology_name,
          {
            label: item.technology_name,
            value: `.filter-${item.technology_name
              ?.toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")}`,
          },
        ])
      ).values()
    ),
  ];

  // Initialize Isotope after API data is loaded
  useEffect(() => {
    const grid = gridRef.current;

    if (!grid || loading || portfolioItems.length === 0) {
      return;
    }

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
  }, [portfolioItems, loading]);

  // Apply selected filter
  useEffect(() => {
    if (isotopeRef.current) {
      isotopeRef.current.arrange({
        filter: activeFilter,
      });
    }
  }, [activeFilter, portfolioItems]);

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

        <div className="isotope-layout">

          {/* Loading */}
          {loading && (
            <div className="text-center py-4">
              <p>Loading portfolio projects...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="alert alert-danger text-center">
              {error}
            </div>
          )}

          {!loading && !error && portfolioItems.length > 0 && (
            <>
              {/* Dynamic Technology Filters */}
              <ul
                className="portfolio-filters isotope-filters"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {filters.map((filter) => (
                  <li
                    key={filter.value}
                    className={
                      activeFilter === filter.value
                        ? "filter-active"
                        : ""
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
                {portfolioItems.map((item) => {

                  const technologyClass = (
                    item.technology_name || "other"
                  )
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, "");

                  const imagePath = item.image
                    ? `${STORAGE_URL}${item.image}`
                    : "/assets/img/portfolio/default.webp";

                  return (
                    <div
                      key={item.id}
                      className={`col-lg-4 col-md-6 portfolio-item isotope-item filter-${technologyClass}`}
                    >
                      <img
                        src={imagePath}
                        className="img-fluid"
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src =
                            "/assets/img/portfolio/default.webp";
                        }}
                      />

                      <div className="portfolio-info">

                        <h4>{item.title}</h4>

                        <p>{item.description}</p>

                        {/* Image Preview */}
                        <a
                          href={imagePath}
                          title={item.title}
                          data-gallery={`portfolio-gallery-${technologyClass}`}
                          className="glightbox preview-link"
                        >
                          <i className="bi bi-zoom-in"></i>
                        </a>

                        {/* Project Website */}
                        <a
                          href={item.project_url || "#"}
                          title="Visit Project"
                          className="details-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="bi bi-link-45deg"></i>
                        </a>

                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* No Projects */}
          {!loading && !error && portfolioItems.length === 0 && (
            <div className="text-center py-4">
              <p>No portfolio projects found.</p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default Portfolio;
