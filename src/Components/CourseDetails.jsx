/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import coursesData from '../data/coursesData.json';
import '../assets/css/courseDetails.css';

export default function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === courseId);

  const [openSyllabus, setOpenSyllabus] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [isShortlisted, setIsShortlisted] = useState(false);
  const [isComparing, setIsComparing] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // Check if course is shortlisted
    const saved = JSON.parse(localStorage.getItem('shortlistedCourses') || '[]');
    setIsShortlisted(saved.includes(courseId));

    // Check if course is in compare list
    const compareSaved = JSON.parse(localStorage.getItem('compareCourses') || '[]');
    setIsComparing(compareSaved.includes(courseId));
  }, [courseId]);

  const toggleShortlist = () => {
    const saved = JSON.parse(localStorage.getItem('shortlistedCourses') || '[]');
    let updated;
    if (saved.includes(courseId)) {
      updated = saved.filter(id => id !== courseId);
      setIsShortlisted(false);
    } else {
      updated = [...saved, courseId];
      setIsShortlisted(true);
    }
    localStorage.setItem('shortlistedCourses', JSON.stringify(updated));
  };

  const toggleCompare = () => {
    const saved = JSON.parse(localStorage.getItem('compareCourses') || '[]');
    let updated = [...saved];
    if (updated.includes(courseId)) {
      updated = updated.filter(id => id !== courseId);
      setIsComparing(false);
    } else {
      if (updated.length >= 3) {
        alert("You can only compare up to 3 courses at a time.");
        return;
      }
      updated.push(courseId);
      setIsComparing(true);
    }
    localStorage.setItem('compareCourses', JSON.stringify(updated));
  };

  const handleDownloadSyllabus = () => {
    let content = `${course.name} - Syllabus Overview\n`;
    content += `====================================\n\n`;
    
    course.syllabus.forEach((item, i) => {
      const [yearLabel, ...rest] = item.split(': ');
      const subjects = rest.join(': ');
      content += `Year ${i + 1}: ${yearLabel}\n`;
      content += `------------------------------------\n`;
      content += `${subjects}\n\n`;
    });

    content += `\nDownloaded from Campus Thamizha\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${course.name.replace(/\s+/g, '_')}_Syllabus.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!course) {
    return (
      <div className="cd__not__found">
        <div className="container">
          <i className="fa-solid fa-circle-exclamation"></i>
          <h2>Course Not Found</h2>
          <p>The course you're looking for doesn't exist.</p>
          <Link to="/courses" className="cd__back__btn">
            <i className="fa-solid fa-arrow-left"></i> Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  // Related courses (same category, excluding current)
  const related = coursesData
    .filter(c => c.category === course.category && c.id !== course.id)
    .slice(0, 3);

  return (
    <div className="cd__page">
      {/* ── BG ── */}
      <div className="cd__bg">
        <div className="cd__bg__circle cd__bg__circle--1"></div>
        <div className="cd__bg__circle cd__bg__circle--2"></div>
      </div>

      {/* ── Hero / Breadcrumb ── */}
      <section className="cd__hero">
        <div className="container">
          <motion.div
            className="cd__hero__inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Breadcrumb */}
            <div className="cd__breadcrumb">
              <Link to="/">Home</Link>
              <i className="fa-solid fa-chevron-right"></i>
              <Link to="/courses">Courses</Link>
              <i className="fa-solid fa-chevron-right"></i>
              <span>{course.name}</span>
            </div>

            <div className="cd__hero__row">
              <div className="cd__hero__left">
                <div className="cd__hero__icon">
                  <i className={course.icon}></i>
                </div>
                <div>
                  <div className="cd__hero__badges">
                    <span className="cd__category__badge">{course.category}</span>
                    <span className="cd__level__badge">{course.level}</span>
                    {course.popular && (
                      <span className="cd__popular__badge">
                        <i className="fa-solid fa-fire"></i> Popular
                      </span>
                    )}
                  </div>
                  <h1>
                    {course.name} <span className="cd__fullform">– {course.fullForm}</span>
                    <button 
                      className={`cd__header__save ${isShortlisted ? 'saved' : ''}`}
                      onClick={toggleShortlist}
                      title={isShortlisted ? "Remove from Shortlist" : "Add to Shortlist"}
                    >
                      <i className={`${isShortlisted ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
                    </button>
                    <button 
                      className={`cd__header__compare ${isComparing ? 'active' : ''}`}
                      onClick={toggleCompare}
                      title={isComparing ? "Remove from Compare" : "Add to Compare"}
                    >
                      <i className="fa-solid fa-code-compare"></i>
                    </button>
                  </h1>
                </div>
              </div>
              <button className="cd__back__link hide-print" onClick={() => navigate('/courses')}>
                <i className="fa-solid fa-arrow-left"></i> All Courses
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container">
        <div className="cd__layout">

          {/* ── Main Content ── */}
          <div className="cd__content">

            {/* ── Quick Stats ── */}
            <motion.div
              className="cd__stats__grid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="cd__stat__card">
                <div className="cd__stat__icon"><i className="fa-regular fa-clock"></i></div>
                <div className="cd__stat__info">
                  <span className="cd__stat__label">Duration</span>
                  <span className="cd__stat__value">{course.duration}</span>
                </div>
              </div>
              <div className="cd__stat__card">
                <div className="cd__stat__icon"><i className="fa-solid fa-layer-group"></i></div>
                <div className="cd__stat__info">
                  <span className="cd__stat__label">Level</span>
                  <span className="cd__stat__value">{course.level}</span>
                </div>
              </div>
              <div className="cd__stat__card">
                <div className="cd__stat__icon"><i className="fa-solid fa-indian-rupee-sign"></i></div>
                <div className="cd__stat__info">
                  <span className="cd__stat__label">Avg Fees</span>
                  <span className="cd__stat__value">{course.avgFees}</span>
                </div>
              </div>
              <div className="cd__stat__card">
                <div className="cd__stat__icon"><i className="fa-solid fa-money-bill-trend-up"></i></div>
                <div className="cd__stat__info">
                  <span className="cd__stat__label">Avg Salary</span>
                  <span className="cd__stat__value">{course.avgSalary}</span>
                </div>
              </div>
            </motion.div>

            {/* ── About ── */}
            <motion.div
              className="cd__section__card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cd__section__header">
                <i className="fa-solid fa-circle-info"></i>
                <h2>About {course.name}</h2>
              </div>
              <p className="cd__description">{course.description}</p>
              <div className="cd__highlights">
                <h4>Key Highlights</h4>
                <ul>
                  {course.highlights.map((h, i) => (
                    <li key={i}>
                      <i className="fa-solid fa-check-circle"></i>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* ── Specializations & Skills ── */}
            <div className="cd__extra__grid">
              {course.specializations && course.specializations.length > 0 && (
                <motion.div
                  className="cd__section__card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="cd__section__header">
                    <i className="fa-solid fa-list-check"></i>
                    <h2>Popular Specializations</h2>
                  </div>
                  <div className="cd__tag__grid">
                    {course.specializations.map((spec, i) => (
                      <span key={i} className="cd__tag">
                        <i className="fa-solid fa-star-of-life"></i> {spec}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {course.skills && course.skills.length > 0 && (
                <motion.div
                  className="cd__section__card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="cd__section__header">
                    <i className="fa-solid fa-graduation-cap"></i>
                    <h2>Skills You'll Master</h2>
                  </div>
                  <div className="cd__skill__list">
                    {course.skills.map((skill, i) => (
                      <div key={i} className="cd__skill__item">
                        <i className="fa-solid fa-bolt"></i>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* ── Eligibility & Admission ── */}
            <motion.div
              className="cd__section__card page-break-before"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cd__section__header">
                <i className="fa-solid fa-clipboard-check"></i>
                <h2>Eligibility & Admission</h2>
              </div>
              <div className="cd__two__col">
                <div className="cd__info__block">
                  <div className="cd__info__block__icon">
                    <i className="fa-solid fa-user-check"></i>
                  </div>
                  <h4>Eligibility Criteria</h4>
                  <p>{course.eligibility}</p>
                </div>
                <div className="cd__info__block">
                  <div className="cd__info__block__icon">
                    <i className="fa-solid fa-file-signature"></i>
                  </div>
                  <h4>Admission Process</h4>
                  <p>{course.admissionProcess}</p>
                </div>
              </div>
            </motion.div>

            {/* ── Entrance Exams ── */}
            <motion.div
              className="cd__section__card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cd__section__header">
                <i className="fa-solid fa-pen-to-square"></i>
                <h2>Entrance Exams</h2>
              </div>
              <div className="cd__exam__badges">
                {course.entranceExams.map((exam, i) => (
                  <span key={i} className="cd__exam__badge">
                    <i className="fa-solid fa-file-pen"></i>
                    {exam}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* ── Job Opportunities (Career Flowchart) ── */}
            <motion.div
              className="cd__section__card page-break-before"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cd__section__header">
                <i className="fa-solid fa-route"></i>
                <h2>Career Graph & Job Roles</h2>
              </div>
              
              <div className="cd__career__timeline">
                {course.jobOpportunities.map((job, i) => (
                  <div key={i} className="cd__career__node">
                    <div className="cd__career__icon">
                      <i className="fa-solid fa-user-tie"></i>
                    </div>
                    <div className="cd__career__info">
                      <h4>{job.role}</h4>
                      <span className="cd__career__salary">
                        <i className="fa-solid fa-indian-rupee-sign"></i> 
                        {job.avgSalary}
                      </span>
                    </div>
                    {i !== course.jobOpportunities.length - 1 && (
                      <div className="cd__career__connector"></div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Syllabus ── */}
            <motion.div
              className="cd__section__card page-break-before"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cd__section__header cd__section__header--between">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <i className="fa-solid fa-book"></i>
                  <h2>Syllabus Overview</h2>
                </div>
                <button className="cd__download__btn hide-print" onClick={handleDownloadSyllabus}>
                  <i className="fa-solid fa-download"></i> Download Syllabus
                </button>
              </div>
              <div className="cd__accordion">
                {course.syllabus.map((item, i) => {
                  const [yearLabel, ...rest] = item.split(': ');
                  const subjects = rest.join(': ');
                  return (
                    <div key={i} className={`cd__accordion__item ${openSyllabus === i ? 'open' : ''} print-open`}>
                      <button
                        className="cd__accordion__header hide-print"
                        onClick={() => setOpenSyllabus(openSyllabus === i ? null : i)}
                      >
                        <div className="cd__accordion__left">
                          <span className="cd__accordion__num">{i + 1}</span>
                          <span>{yearLabel}</span>
                        </div>
                        <i className={`fa-solid fa-chevron-down cd__accordion__arrow ${openSyllabus === i ? 'rotated' : ''}`}></i>
                      </button>
                      
                      {/* Print-only header */}
                      <div className="cd__accordion__header__print show-print">
                        <strong>Year {i + 1}: {yearLabel}</strong>
                      </div>

                      <AnimatePresence>
                        {(openSyllabus === i || true) && ( // true for print styles
                          <motion.div
                            className="cd__accordion__body"
                            initial={false} // don't animate initial
                            animate={{ height: openSyllabus === i ? 'auto' : 0, opacity: openSyllabus === i ? 1 : 0 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            style={{ overflow: 'hidden' }}
                          >
                            <p>{subjects}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* ── FAQs ── */}
            <motion.div
              className="cd__section__card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cd__section__header">
                <i className="fa-solid fa-circle-question"></i>
                <h2>Frequently Asked Questions</h2>
              </div>
              <div className="cd__accordion cd__faq__accordion">
                {course.faqs.map((faq, i) => (
                  <div key={i} className={`cd__accordion__item ${openFaq === i ? 'open' : ''}`}>
                    <button
                      className="cd__accordion__header"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      <div className="cd__accordion__left">
                        <i className="fa-solid fa-question cd__faq__q__icon"></i>
                        <span>{faq.q}</span>
                      </div>
                      <i className={`fa-solid fa-chevron-down cd__accordion__arrow ${openFaq === i ? 'rotated' : ''}`}></i>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          className="cd__accordion__body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <p>{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── CTA Banner ── */}
            <motion.div
              className="cd__cta__banner"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cd__cta__content">
                <h3>Interested in {course.name}?</h3>
                <p>Start your application today and take the first step toward your dream career.</p>
              </div>
              <Link to="/apply" className="cd__cta__btn">
                <i className="fa-solid fa-paper-plane"></i>
                Apply Now
              </Link>
            </motion.div>

          </div>

          {/* ── Sidebar ── */}
          <aside className="cd__sidebar">
            {/* Quick Info Card */}
            <div className="cd__sidebar__card cd__quick__info">
              <div className="cd__sidbar__title__row">
                <h4>Quick Info</h4>
                <button 
                  className={`cd__sidebar__save ${isShortlisted ? 'saved' : ''}`}
                  onClick={toggleShortlist}
                >
                  <i className={`${isShortlisted ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
                </button>
              </div>
              <div className="cd__quick__row">
                <span className="cd__quick__label"><i className="fa-regular fa-clock"></i> Duration</span>
                <span className="cd__quick__value">{course.duration}</span>
              </div>
              <div className="cd__quick__row">
                <span className="cd__quick__label"><i className="fa-solid fa-layer-group"></i> Level</span>
                <span className="cd__quick__value">{course.level}</span>
              </div>
              <div className="cd__quick__row">
                <span className="cd__quick__label"><i className="fa-solid fa-indian-rupee-sign"></i> Fees</span>
                <span className="cd__quick__value">{course.avgFees}</span>
              </div>
              <div className="cd__quick__row">
                <span className="cd__quick__label"><i className="fa-solid fa-money-bill-trend-up"></i> Salary</span>
                <span className="cd__quick__value">{course.avgSalary}</span>
              </div>
              <div className="cd__quick__row">
                <span className="cd__quick__label"><i className="fa-solid fa-building-columns"></i> Colleges</span>
                <span className="cd__quick__value">{course.topColleges.length}+ listed</span>
              </div>
              <Link to="/apply" className="cd__sidebar__apply">
                Apply Now <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>

            {/* Related Courses */}
            {related.length > 0 && (
              <div className="cd__sidebar__card">
                <h4>Related Courses</h4>
                <div className="cd__related__list">
                  {related.map(rc => (
                    <Link key={rc.id} to={`/courses/${rc.id}`} className="cd__related__item">
                      <div className="cd__related__icon">
                        <i className={rc.icon}></i>
                      </div>
                      <div>
                        <strong>{rc.name}</strong>
                        <span>{rc.duration} · {rc.level}</span>
                      </div>
                      <i className="fa-solid fa-chevron-right cd__related__arrow"></i>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Entrance Exams Sidebar */}
            <div className="cd__sidebar__card">
              <h4>Entrance Exams</h4>
              <div className="cd__sidebar__exams">
                {course.entranceExams.map((exam, i) => (
                  <span key={i} className="cd__sidebar__exam__badge">{exam}</span>
                ))}
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
