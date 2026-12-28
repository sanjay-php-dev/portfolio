
import React, { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000/api/options";

function Footer({ siteName = "SK Tech" }) {

    const [socialLinks, setSocialLinks] = useState({});

    useEffect(() => {
        fetchSocialLinks();
    }, []);

    const fetchSocialLinks = async () => {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch social links.");
            }

            const result = await response.json();

            const links = result?.data?.social_links || {};

            setSocialLinks(links);

        } catch (error) {
            console.error("Error fetching social links:", error);
        }
    };

    return (
        <footer id="footer" className="footer light-background">
            <div className="container copyright mt-4">

                <div className="row gy-4">

                    <div className="col-lg-8">
                        <p>
                            © <span>Copyright</span>
                            <strong className="px-1 sitename">
                                {siteName}.
                            </strong>
                            <span>All Rights Reserved.</span>
                        </p>

                        <div className="credits">
                            Developed by{" "}
                            <strong>
                                <a href="/">{siteName}</a>
                            </strong>
                        </div>
                    </div>

                    <div className="col-lg-4 text-center">
                        <div className="social-links d-flex float-end">

                            {socialLinks.linkedin_url && (
                                <a
                                    href={socialLinks.linkedin_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <i className="bi bi-linkedin"></i>
                                </a>
                            )}

                            {socialLinks.github_url && (
                                <a
                                    href={socialLinks.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <i className="bi bi-github"></i>
                                </a>
                            )}

                            {socialLinks.facebook_url && (
                                <a
                                    href={socialLinks.facebook_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <i className="bi bi-facebook"></i>
                                </a>
                            )}

                            {socialLinks.instagram_url && (
                                <a
                                    href={socialLinks.instagram_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <i className="bi bi-instagram"></i>
                                </a>
                            )}

                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
}

export default Footer;
