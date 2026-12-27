import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Hero() {
  
    const clients = [
        "clients-1.webp",
        "clients-2.webp",
        "clients-3.webp",
        "clients-4.webp",
        "clients-5.webp",
        "clients-6.webp",
        "clients-7.webp",
        "clients-8.webp",
    ];

  return (
    <>
        <section id="hero" className="hero section dark-background">

        <div className="container">
            <div className="row gy-4">

            <div className="col-lg-6 order-2 order-lg-1
                            d-flex flex-column justify-content-center">

                <h1>PHP & Laravel Developer</h1>

                <p>
                Experienced in developing dynamic web applications,
                REST APIs and database-driven solutions.
                </p>

                <div className="d-flex">
                <a href="#projects" className="btn-get-started">
                    View Projects
                </a>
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
        
        <section id="clients" className="clients section">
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