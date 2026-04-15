import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import coursesData from '../data/coursesData.json';
import '../assets/css/courseCompare.css';

export default function CourseCompare() {
  const navigate = useNavigate();
  const [compareIds, setCompareIds] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const saved = JSON.parse(localStorage.getItem('compareCourses') || '[]');
    setCompareIds(saved);
  }, []);

  const parseStat = (str, max) => {
    if (!str) return 0;
    // Remove commas to handle formats like 50,000
    const cleanStr = str.replace(/,/g, '');
    const matches = cleanStr.match(/\d+(\.\d+)?/g);
    if (!matches) return 0;
    let val = parseFloat(matches[0]);
    return Math.min((val / max) * 100, 100);
  };

  const handleRemove = (id) => {
    const updated = compareIds.filter(cid => cid !== id);
    setCompareIds(updated);
    localStorage.setItem('compareCourses', JSON.stringify(updated));
  };

  const compareCourses = coursesData.filter(c => compareIds.includes(c.id));
  const columnsCount = compareCourses.length + 1; // +1 for the label column

  return (
    <div className="compare__page">
      {/* ── BG Elements ── */}
      <div className="compare__bg">
        <div className="compare__bg__circle compare__bg__circle--1"></div>
        <div className="compare__bg__circle compare__bg__circle--2"></div>
      </div>

      {/* ── Hero ── */}
      <section className="compare__hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1>Compare Courses</h1>
            <p>Evaluate your shortlisted programs side-by-side to make the best decision.</p>
            <Link to="/courses" className="compare__back__btn">
              <i className="fa-solid fa-arrow-left"></i> Back to Courses
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="compare__main">
        <div className="container">
          {compareCourses.length === 0 ? (
            <motion.div
              className="compare__empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <i className="fa-solid fa-code-compare"></i>
              <h3>No Courses Selected</h3>
              <p>You haven't added any courses to compare yet.</p>
              <Link to="/courses" className="compare__back__btn">
                Browse Courses
              </Link>
            </motion.div>
          ) : (
            <div className="compare__container">
              <motion.table
                className="compare__table"
                style={{ '--cols': columnsCount }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <thead>
                  <tr>
                    <th className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-solid fa-list-check"></i>
                        <span>Features</span>
                      </div>
                    </th>
                    <AnimatePresence>
                      {compareCourses.map((course) => (
                        <motion.th
                          key={`header-${course.id}`}
                          className="compare__header__cell"
                          layout
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <button
                            className="compare__remove__btn"
                            title="Remove from comparison"
                            onClick={() => handleRemove(course.id)}
                          >
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                          <div className="compare__header__icon">
                            <i className={course.icon || 'fa-solid fa-book'}></i>
                          </div>
                          <h3 className="compare__header__title">{course.name}</h3>
                          <span className="compare__header__full">{course.fullForm}</span>
                        </motion.th>
                      ))}
                    </AnimatePresence>
                  </tr>
                </thead>
                <tbody>
                  {/* Category Row */}
                  <tr>
                    <td className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-solid fa-layer-group"></i>
                        <span>Category</span>
                      </div>
                    </td>
                    {compareCourses.map(course => (
                      <td key={`cat-${course.id}`} className="compare__cell">
                        <span className="compare__small__tag">{course.category}</span>
                      </td>
                    ))}
                  </tr>
                  {/* Level Row */}
                  <tr>
                    <td className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-solid fa-signal"></i>
                        <span>Level</span>
                      </div>
                    </td>
                    {compareCourses.map(course => (
                      <td key={`lvl-${course.id}`} className="compare__cell">{course.level}</td>
                    ))}
                  </tr>
                  {/* Duration Row */}
                  <tr>
                    <td className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-regular fa-clock"></i>
                        <span>Duration</span>
                      </div>
                    </td>
                    {compareCourses.map(course => (
                      <td key={`dur-${course.id}`} className="compare__cell highlight">{course.duration}</td>
                    ))}
                  </tr>
                  {/* Avg Fees Row */}
                  <tr>
                    <td className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-solid fa-indian-rupee-sign"></i>
                        <span>Average Fees</span>
                      </div>
                    </td>
                    {compareCourses.map(course => (
                      <td key={`fee-${course.id}`} className="compare__cell highlight">
                        {course.avgFees}
                        <div className="compare__progress__wrap">
                          <motion.div 
                            className="compare__progress__bar"
                            initial={{ width: 0 }}
                            animate={{ width: parseStat(course.avgFees, 500000) + '%' }} 
                            transition={{ duration: 1, delay: 0.5 }}
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                  {/* Avg Salary Row */}
                  <tr>
                    <td className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-solid fa-briefcase"></i>
                        <span>Average Salary</span>
                      </div>
                    </td>
                    {compareCourses.map(course => (
                      <td key={`sal-${course.id}`} className="compare__cell highlight">
                        {course.avgSalary}
                        <div className="compare__progress__wrap">
                          <motion.div 
                            className="compare__progress__bar"
                            initial={{ width: 0 }}
                            animate={{ width: parseStat(course.avgSalary, 20) + '%' }} 
                            transition={{ duration: 1, delay: 0.7 }}
                            style={{ background: 'linear-gradient(90deg, #10b981, #059669)' }}
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                  {/* Eligibility Row */}
                  <tr>
                    <td className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-solid fa-user-graduate"></i>
                        <span>Eligibility</span>
                      </div>
                    </td>
                    {compareCourses.map(course => (
                      <td key={`eli-${course.id}`} className="compare__cell">{course.eligibility}</td>
                    ))}
                  </tr>
                  {/* Entrance Exams Row */}
                  <tr>
                    <td className="compare__label__col">
                      <div className="compare__label__content">
                        <i className="fa-solid fa-pen-to-square"></i>
                        <span>Entrance Exams</span>
                      </div>
                    </td>
                    {compareCourses.map(course => (
                      <td key={`exam-${course.id}`} className="compare__cell">
                        <div className="compare__tag__list">
                          {course.entranceExams?.map(exam => (
                            <span key={`${course.id}-${exam}`} className="compare__small__tag">{exam}</span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  {/* Action Row */}
                  <tr>
                    <td className="compare__label__col"></td>
                    {compareCourses.map(course => (
                      <td key={`act-${course.id}`} className="compare__cell">
                        <Link 
                          to={`/courses/${course.id}`} 
                          className="compare__view__btn"
                        >
                          View Full Details <i className="fa-solid fa-chevron-right"></i>
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </motion.table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
