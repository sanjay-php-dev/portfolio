import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { API_ENDPOINTS } from "../config/api";

import "swiper/css";
import "swiper/css/pagination";

const API_URL = API_ENDPOINTS.OPTIONS;
console.log("API_URL:", API_URL); // Debugging line to check the API URL

function Hero() {

    const [designation, setDesignation] = useState({});
    const [resumeUrl , setResumeUrl] = useState("");

    useEffect(() => {
        fetchDesignation();
    }, []);

    const fetchDesignation = async () => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error("Failed to fetch designation.");
            }
            const result = await response.json();
            setDesignation(result?.data?.designation || {});
            setResumeUrl(result?.data?.social_links?.resume || "");
        }catch (error) {
            console.error("Error fetching designation:", error);
        }   
    };
    
    const clients = [
        "codeigniter.png",
        "laravel.png",
        "wordpress.png",
        "mysql.jpg",
        "rest_api.png",
        "jQuery.png",
        "Bootstrap.png",
        "github.png",
    ];



  return (
    <>
        <section id="hero" className="hero section dark-background">

        <div className="container">
            <div className="row gy-4">

            <div className="col-lg-6 order-2 order-lg-1 d-flex flex-column justify-content-center">

                <h1>{designation.headline}</h1>

                <p>{designation.short_bio}</p>
                
                <div className="d-flex">

                    <a href="#portfolio" className="btn-get-started" target="_blank" rel="noopener noreferrer">
                        View Projects
                    </a>

                    {resumeUrl && (
                    <a
                        href={resumeUrl}
                        className="btn-get-started mx-4"
                        // download
                        target="_blank"
                        rel="noopener noreferrer">
                        <i className="bi bi-download"></i> Download CV
                        </a>
                    )}
                </div>
            </div>

            <div className="col-lg-6 order-1 order-lg-2 hero-img">
                <img
                src="/assets/img/hero-img.png"
                className="img-fluid"
                alt="Portfolio"
                />
            </div>

            </div>
        </div>

        </section>
        
        <section id="clients" className="clients section light-background">
            <div className="container" data-aos="zoom-in">
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    speed={600}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        320: {
                        slidesPerView: 2,
                        spaceBetween: 40,
                        },
                        480: {
                        slidesPerView: 3,
                        spaceBetween: 60,
                        },
                        640: {
                        slidesPerView: 4,
                        spaceBetween: 80,
                        },
                        992: {
                        slidesPerView: 5,
                        spaceBetween: 120,
                        },
                        1200: {
                        slidesPerView: 6,
                        spaceBetween: 120,
                        },
                    }}
                    className="align-items-center"
                    >
                    {clients.map((client, index) => (
                        <SwiperSlide key={index}>
                        <img
                            src={`/assets/img/clients/${client}`}
                            className="img-fluid"
                            alt={`Client ${index + 1}`}
                        />
                </SwiperSlide>
            ))}
                </Swiper>
            </div>
        </section>

    </>
  )
}

export default Hero