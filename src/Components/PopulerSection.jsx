import React from "react";

const PopulerSection = () => {
  return (
    <>
      <div className="populerarea__2 sp_top_50 sp_bottom_50">
        <div className="container">
          <div className="row">
            <div
              className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12 about__wrap__content"
              data-aos="fade-up"
            >
              <div className="service__animate__shape__1">
                <img
                  loading="lazy"
                  src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/service/service__shape__1.png"
                  alt=""
                />
              </div>

              <div className="populerarea__content__wraper__2">
                <div className="section__title">
                  <div className="section__title__button">
                    <div className="default__small__button">
                      Why Campus Thamizha?
                    </div>
                  </div>

                  <div className="section__title__heading">
                    <h2>
                      Trusted Admission Platform
                      <br />
                      for Smart College Decisions
                    </h2>
                  </div>
                </div>

                <div className="populerarea__content__2">
                  <p className="populerarea__para__1">
                    Campus Thamizha simplifies the entire college admission
                    journey by connecting students with verified institutions,
                    courses, and expert guidance.
                  </p>
                  <p className="populerarea__para__2">
                    From course discovery to final admission confirmation, our
                    platform ensures transparency, accuracy, and stress-free
                    decision-making for students and parents.
                  </p>
                </div>

                {/* <div className="populerarea__button__2">
                  <a className="default__button" href="#">
                    Start Your Admission
                    <i className="icofont-long-arrow-right"></i>
                  </a>
                </div> */}
              </div>
            </div>

            {/* Right Services */}
            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12 service__wrap__content">
              <div className="service__animate__shape__2">
                <img
                  loading="lazy"
                  src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/service/service__shape__bg__1.png"
                  alt=""
                />
              </div>

              <div className="row">
                {/* LEFT COLUMN */}
                <div
                  className="col-xl-6 col-lg-6 col-md-6 col-sm-12"
                  data-aos="fade-up"
                >
                  {/* Service 1 */}
                  <div className="single__service">
                    <div className="service__content service__content__2">
                      <h3>Verified Colleges</h3>
                      <p>
                        Access only trusted and verified colleges with accurate
                        course, fee, and accreditation details.
                      </p>
                    </div>

                    <div className="service__button">
                      <a href="#">
                        Explore Colleges
                        <i className="icofont-long-arrow-right"></i>
                      </a>
                    </div>
                  </div>

                  {/* Service 2 */}
                  <div className="single__service">
                    <div className="service__content service__content__2">
                      <h3>Smart Course Comparison</h3>
                      <p>
                        Compare colleges, eligibility, cut-offs, fees, and
                        placements in one place.
                      </p>
                    </div>

                    <div className="service__button">
                      <a href="#">
                        Compare Courses
                        <i className="icofont-long-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN */}
                <div
                  className="col-xl-6 col-lg-6 col-md-6 col-sm-12"
                  data-aos="fade-up"
                >
                  {/* Service 3 */}
                  <div className="single__service ss_margin">
                    <div className="service__content service__content__2">
                      <h3>Expert Admission Counselling</h3>
                      <p>
                        Get personalized guidance from experienced admission and
                        career counsellors.
                      </p>
                    </div>

                    <div className="service__button">
                      <a href="#">
                        Get Guidance
                        <i className="icofont-long-arrow-right"></i>
                      </a>
                    </div>
                  </div>

                  {/* Service 4 */}
                  <div className="single__service">
                    <div className="service__content service__content__2">
                      <h3>Online Application Process</h3>
                      <p>
                        Apply to multiple colleges online with simplified forms
                        and document upload.
                      </p>
                    </div>

                    <div className="service__button">
                      <a href="/apply">
                        Apply Online
                        <i className="icofont-long-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PopulerSection;
