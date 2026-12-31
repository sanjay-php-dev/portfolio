import React, { useState, useEffect } from "react";
import "./Footer.css";
import { API_ENDPOINTS } from "../config/api";

const API_URL = API_ENDPOINTS.OPTIONS;
console.log("API_URL:", API_URL);

function Footer() {

    const [designation, setDesignation] = useState({});
    const [contact, setContact] = useState({});
    const [socialLinks, setSocialLinks] = useState({});
    

    useEffect(() => {
        fetchOptions();
    }, []);

    const fetchOptions = async () => {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch options.");
            }

            const result = await response.json();

            const data = result?.data || {};

            setDesignation(data.designation || {});
            setContact(data.contact || {});
            setSocialLinks(data.social_links || {});
            

        } catch (error) {
            console.error("Error fetching options:", error);
        }
    };


    return (
        <section id="contact" className="contact-footer">

            {/* Contact Heading */}
            <div className="container">

                <div className="section-heading text-center">

                    <h2>Let’s Connect</h2>

                    <span className="heading-line"></span>

                    <p>Have a PHP development opportunity? I’d be happy to discuss it.</p>

                </div>

            </div>

            {/* Footer */}
            <footer id="footer" className="footer">

                <div className="container">

                    <div className="row gy-4">

                        {/* About */}
                        <div className="col-lg-5 col-md-6">

                            <div className="footer-about">

                                <h3>{designation.name}</h3>

                                <h5>{designation.headline}</h5>

                                <p>
                                    Professional experience in
                                    developing, maintaining and enhancing
                                    database-driven web applications using
                                    PHP, Laravel, CodeIgniter and WordPress.
                                </p>

                            </div>

                        </div>

                        {/* Contact Information */}
                        <div className="col-lg-3 col-md-6">

                            <div className="footer-contact">

                                <h4>Get in Touch</h4>

                                <ul className="list-unstyled">

                                    {contact.location && (
                                        <li>
                                            <i className="bi bi-geo-alt"></i>
                                            <span>{contact.location}</span>
                                        </li>
                                    )}

                                    {contact.email && (
                                        <li>
                                            <i className="bi bi-envelope"></i>
                                            <a href={`mailto:${contact.email}`}>
                                                {contact.email}
                                            </a>
                                        </li>
                                    )}

                                    {contact.phone && (
                                        <li>
                                            <i className="bi bi-telephone"></i>
                                            <a href={`tel:${contact.phone}`}>
                                                {contact.phone}
                                            </a>
                                        </li>
                                    )}

                                </ul>

                            </div>

                        </div>

                        {/* Social Links */}
                        <div className="col-lg-3 col-md-12">

                            <div className="footer-social">

                                <h4>Connect With Me</h4>

                                <ul className="list-unstyled">

                                    {socialLinks.linkedin_url && (
                                        <li>
                                            <a
                                                href={socialLinks.linkedin_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="LinkedIn"
                                            >
                                                <i className="bi bi-linkedin"></i>
                                                <span>LinkedIn</span>
                                            </a>
                                        </li>
                                    )}

                                    {socialLinks.github_url && (
                                        <li>
                                            <a
                                                href={socialLinks.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="GitHub"
                                            >
                                                <i className="bi bi-github"></i>
                                                <span>GitHub</span>
                                            </a>
                                        </li>
                                    )}

                                    {socialLinks.resume && (
                                        <li>
                                            <a
                                                href={socialLinks.resume}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="Download Resume"
                                            >
                                                <i className="bi bi-file-earmark-arrow-down"></i>
                                                <span>View Resume</span>
                                            </a>
                                        </li>
                                    )}

                                </ul>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Copyright */}
                <div className="footer-bottom">

                    <div className="container">

                        <div className="row align-items-center">

                            <div className="col-md-10 text-center text-md-start">

                                <p className="copyright">
                                    © {new Date().getFullYear()}{" "}
                                    <strong>{designation.name}</strong>.
                                    All Rights Reserved.
                                </p>

                            </div>

                            <div className="col-md-2 text-center text-md-end">

                                {/* <a
                                    href="#home"
                                    className="back-to-top"
                                    aria-label="Back to top"
                                >
                                    <i className="bi bi-arrow-up"></i>
                                </a> */}

                            </div>

                        </div>

                    </div>

                </div>

            </footer>

        </section>
    );
}

export default Footer;