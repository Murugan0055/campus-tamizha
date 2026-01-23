/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";


const AboutandCounter = ({ AnimatedCounter }) => {
  return (
    <>
      {/* About Section 2 */}
      <div className="aboutarea__2 sp_top_30">
        <div className="container">
          <div className="row">
            <div
              className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12"
              data-aos="fade-up"
            >
              <div className="about__right__wraper__2">
                <div className="educationarea__img" data-tilt>
                  <img
                    loading="lazy"
                    className="aboutarea__2__img__1"
                    // src="https://placehold.co/440x330?text=About+Image+1"
                    src="/images/about_2.png"
                    height={210}
                    width={420}
                    // src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/about/about_2.png"
                    alt="education"
                  />
                  <img
                    loading="lazy"
                    className="aboutarea__2__img__2"
                    height={210}
                    width={220}
                    // src="https://placehold.co/440x330?text=About+Image+2"
                    src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/about/about_3.png"
                    // src="/images/about_3.png"
                    alt="education"
                  />
                  <img
                    loading="lazy"
                    className="aboutarea__2__img__3"
                    src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/about/about_4.png"
                    alt="education"
                  />
                  <img
                    loading="lazy"
                    className="aboutarea__2__img__4"
                    src="https://html.themewin.com/edurcok-preview-tailwind/edurock/assets/images/about/about_11.png"
                    alt="education"
                  />
                </div>

                <div className="aboutarea__2__text">
                  <div className="aboutarea__counter">
                    <AnimatedCounter end={25} duration={2} suffix="+" />
                  </div>
                  <p>YEARS EXPERIENCE JUST ACHIVED</p>
                </div>
              </div>
            </div>

            <div
              className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12"
              data-aos="fade-up"
            >
              <div className="aboutarea__content__wraper">
                <div className="aboutarea__button">
                  <div className="default__small__button">
                    About Campus Thamizha
                  </div>
                </div>

                <div className="aboutarea__headding heading__underline">
                  <h2>
                    Simplifying <span>College Admissions</span> for Every Student
                  </h2>
                </div>

                <div className="aboutarea__para aboutarea__para__2">
                  <p>
                    Campus Thamizha is a smart admission platform that helps
                    students discover colleges, compare courses, and apply
                    seamlessly. We bridge the gap between students and
                    institutions through transparency, guidance, and
                    technology-driven admissions.
                  </p>
                </div>

                <div className="aboutarea__list__2">
                  <ul>
                    <li>
                      <i className="fa-solid fa-check"></i>
                      Search & compare colleges, courses, and eligibility
                    </li>
                    <li>
                      <i className="fa-solid fa-check"></i>
                      Get expert guidance throughout the admission process
                    </li>
                    <li>
                      <i className="fa-solid fa-check"></i>
                      Apply online with real-time admission status tracking
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Counter Section */}
      <div className="counterarea sp_bottom_100 sp_top_50">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-12">
              <motion.div
                className="counterarea__text__wraper"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="counter__content__wraper">
                  <div className="counter__number">
                    <span>
                      <AnimatedCounter end={5000} duration={2} suffix="+" />
                    </span>
                  </div>
                  <p>STUDENTS HELPED – CAMPUS THAMIZHA</p>
                </div>
              </motion.div>
            </div>

            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-12">
              <motion.div
                className="counterarea__text__wraper"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="counter__content__wraper">
                  <div className="counter__number">
                    <span>
                      <AnimatedCounter end={50} duration={2} suffix="+" />
                    </span>
                  </div>
                  <p>PARTNER COLLEGES</p>
                </div>
              </motion.div>
            </div>

            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-12">
              <motion.div
                className="counterarea__text__wraper"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="counter__content__wraper">
                  <div className="counter__number">
                    <span>
                      <AnimatedCounter end={100} duration={2} suffix="+" />
                    </span>
                  </div>
                  <p>COURSES AVAILABLE</p>
                </div>
              </motion.div>
            </div>

            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-12">
              <motion.div
                className="counterarea__text__wraper"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="counter__content__wraper">
                  <div className="counter__number">
                    <span>
                      <AnimatedCounter end={100} duration={2} suffix="%" />
                    </span>
                  </div>
                  <p>ADMISSION GUIDANCE SUPPORT</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutandCounter;
