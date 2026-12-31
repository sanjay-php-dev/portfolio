
import { useEffect, useRef, useState, useMemo } from "react";
import Isotope from "isotope-layout";
import imagesLoaded from "imagesloaded";
import "./Portfolio.css";
import { API_ENDPOINTS } from "../config/api";

const API_URL = API_ENDPOINTS.PROJECTS;
console.log("API_URL:", API_URL);

const STORAGE_URL = API_ENDPOINTS.STORAGE;

const getTechnologyClass = (technology) =>
  technology
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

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
        setError("");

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

  // Fixed technology filters
  const filters = [
      { label: "All", value: "*" },
      { label: "PHP", value: ".filter-php" },
      { label: "CodeIgniter", value: ".filter-codeigniter" },
      { label: "Laravel", value: ".filter-laravel" },
      { label: "WordPress", value: ".filter-wordpress" },
  ];

  // Generate unique technology filters
  // const filters = useMemo(() => {
  //   const technologies = [
  //     ...new Set(
  //       portfolioItems.flatMap((item) =>
  //         Array.isArray(item.technologies)
  //           ? item.technologies
  //           : []
  //       )
  //     ),
  //   ];

  //   return [
  //     { label: "All", value: "*" },
  //     ...technologies.map((technology) => ({
  //       label: technology,
  //       value: `.filter-${getTechnologyClass(technology)}`,
  //     })),
  //   ];
  // }, [portfolioItems]);

  // Initialize Isotope after projects are loaded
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

  // Apply selected technology filter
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
        <h2>Featured Projects</h2>
        <p> Explore some of my projects, showcasing my experience in web development and modern technologies. </p>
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

          {/* Projects */}
          {!loading && !error && portfolioItems.length > 0 && (
            <>
              {/* Technology Filters */}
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

              {/* Project Grid */}
              <div
                ref={gridRef}
                className="row gy-4 isotope-container"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                {portfolioItems.map((item) => {
                  const technologies = Array.isArray(item.technologies)
                    ? item.technologies
                    : [];

                  const technologyClasses = technologies
                    .map(
                      (technology) =>
                        `filter-${getTechnologyClass(technology)}`
                    )
                    .join(" ");

                  const imagePath = item.image
                    ? `${STORAGE_URL}${item.image}`
                    : "/assets/img/portfolio/default.webp";

                  return (
                    <div
                      key={item.slug}
                      className={`col-lg-4 col-md-6 portfolio-item isotope-item ${technologyClasses}`}
                    >
                      <div className="project-card">

                        {/* Project Image */}
                        <div className="project-image">

                          <img
                            src={imagePath}
                            className="img-fluid"
                            alt={item.title}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src =
                                "/assets/img/portfolio/default.webp";
                            }}
                          />

                          {/* Image Preview */}
                          <a
                            href={imagePath}
                            title={item.title}
                            className="glightbox project-image-preview"
                            aria-label={`Preview ${item.title}`}
                          >
                            <i className="bi bi-zoom-in"></i>
                          </a>

                        </div>

                        {/* Project Details */}
                        <div className="project-content">

                          <h4 className="project-title">
                            {item.title}
                          </h4>

                          {/* Technology Tags */}
                          {technologies.length > 0 && (
                            <div className="project-technologies">
                              {technologies.map((technology) => (
                                <span
                                  key={technology}
                                  className="technology-tag"
                                >
                                  {technology}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Description */}
                          {item.description && (
                            <p className="project-description">
                              {item.description}
                            </p>
                          )}

                          {/* Project Actions */}
                          <div className="project-actions">

                            {/* View Project - Image Preview */}
                            <a
                              href={imagePath}
                              title={item.title}
                              className="glightbox btn-view-project"
                            >
                              <i className="bi bi-eye"></i>
                              View Project
                            </a>

                            {/* Live Website */}
                            {item.project_url && (
                              <a
                                href={item.project_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-live-site"
                              >
                                Live Site
                                <i className="bi bi-arrow-up-right"></i>
                              </a>
                            )}

                          </div>

                        </div>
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
