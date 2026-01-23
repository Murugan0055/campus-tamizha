import React, { useState } from "react";

const faqData = [
  {
    question: "What is Campus Thamizha?",
    answer:
      "Campus Thamizha is a trusted college admission platform helping students choose colleges, courses, and apply with expert guidance."
  },
  {
    question: "Can I apply to multiple colleges?",
    answer:
      "Yes. You can apply to multiple colleges and courses using a single application process."
  },
  {
    question: "Do you provide counselling support?",
    answer:
      "Yes. Our professional counsellors guide students from college selection to admission confirmation."
  },
  {
    question: "Is Campus Thamizha free to use?",
    answer:
      "Yes. Browsing colleges and courses is free. Some premium services may vary."
  },
  {
    question: "Which colleges are listed?",
    answer:
      "We list top colleges across Tamil Nadu and India, including engineering, arts, science, and management institutions."
  },
  {
    question: "How does the admission process work?",
    answer:
      "You submit one application and our team helps you apply to suitable colleges based on eligibility."
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. We follow strict data protection policies to keep student information safe."
  },
  {
    question: "How can I contact Campus Thamizha?",
    answer:
      "You can contact us via phone, email, or through the Contact Support page."
  }
];


const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* about__section__3__start */}
      <div className="aboutarea__3 testimonial__area__2 sp_bottom_90 sp_top_120">
        <div className="container">
          <div className="row">
            {/* LEFT SIDE */}
            <div className="col-xl-4 col-lg-4 col-md-12">
              <div className="section__title aboutarea__3__section__title">
                <div className="default__small__button">FAQs</div>
                <h2>
                  Frequently Asked <br /> Questions
                </h2>
                <p className="mt-3">
                  Find answers to common questions about college admissions, counselling,
                  and how Campus Thamizha helps students.
                </p>
                {/* <div class="aboutarea__3__button">
      <a className="default__button mt-4" href="/contact">
        Contact Support <i className="icofont-long-arrow-right"></i>
      </a>
      </div> */}
              </div>
            </div>

            {/* RIGHT SIDE – FAQs */}
            <div className="col-xl-8 col-lg-8 col-md-12">
              <div className="row faq__row">

                {faqData.map((faq, index) => (
                  <div
                    key={index}
                    className="col-xl-6 col-lg-6 col-md-6 col-sm-12 mb-4"
                  >
                    <div
                      className={`faq__card ${activeIndex === index ? "active" : ""
                        }`}
                      onClick={() => toggleFaq(index)}
                    >
                      <div className="faq__header">
                        <p>{faq.question}</p>
                        <span className="faq__icon">
                          <i
                            className={`fa-solid ${activeIndex === index ? "fa-minus" : "fa-plus"
                              }`}
                          ></i>
                        </span>
                      </div>

                      {activeIndex === index && (
                        <div className="faq__body">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* BACKGROUND SHAPES (unchanged) */}
        <div className="aboutarea__img__3">
          <img
            loading="lazy"
            className="aboutarea__3__img__1"
            src="/images/about_6.png"
            alt="about"
          />
          <img
            loading="lazy"
            className="aboutarea__3__img__2"
            src="/images/about_7.png"
            alt="about"
          />
          <img
            loading="lazy"
            className="aboutarea__3__img__3"
            src="/images/about_9.png"
            alt="about"
          />
        </div>
      </div>
      {/* about__section__3__end */}
    </>
  );
};

export default Faq;
