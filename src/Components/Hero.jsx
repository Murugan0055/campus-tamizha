import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
      <div className="herobannerarea herobannerarea__box">
        <div className="container">
          <div className="row">
            <div
              className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12"
              data-aos="fade-up"
            >
              <div className="herobannerarea__content__wraper">
                <div className="herobannerarea__title">
                  <div className="herobannerarea__small__title">
                    <span>Campus Thamizha</span>
                  </div>
                  <div className="herobannerarea__title__heading__2">
                    <h2>Your Trusted Platform for College Admissions</h2>
                  </div>
                </div>

                <div className="herobannerarea__text">
                  <p>
                    Campus Thamizha helps students find the right colleges,
                    courses, and admission opportunities with expert guidance
                    and a smooth application process.
                  </p>
                </div>

                <div className="hreobannerarea__button">
                <Link className="herobannerarea__button__1" to="/apply">
                   Apply Now
                 </Link>
                </div>
              </div>
            </div>

            <div
              className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12"
              data-aos="fade-up"
            >
              <div className="aboutarea__img__inner text-center">
                <div className="aboutarea__img" data-tilt>
                  <img
                    loading="lazy"
                    className="aboutimg__1"
                    src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/about/about_8.png"
                    alt="aboutimg"
                  />
                  <img
                    loading="lazy"
                    className="aboutimg__2"
                    src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/about/about_1.png"
                    alt="aboutimg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="herobannerarea__icon">
          <img
            loading="lazy"
            className="hero__icon__1"
            src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/register/register__2.png"
            alt="photo"
          />
          <img
            loading="lazy"
            className="hero__icon__2"
            src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/herobanner/herobanner__6.png"
            alt="photo"
          />
          <img
            loading="lazy"
            className="hero__icon__3"
            src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/herobanner/herobanner__7.png"
            alt="photo"
          />
          <img
            loading="lazy"
            className="hero__icon__4"
            src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/herobanner/herobanner__7.png"
            alt="photo"
          />
        </div>
      </div>

    </>
  );
};

export default Hero;
