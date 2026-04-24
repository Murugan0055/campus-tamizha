import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import examsData from '../data/examsData.json';
import '../assets/css/exams.css';

export default function Exams() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'National', 'State', 'University'];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filteredExams = examsData.filter(exam => 
    filter === 'All' ? true : exam.level === filter
  );

  const getRibbonClass = (level) => {
    switch (level) {
      case 'National': return 'ribbon-national';
      case 'State': return 'ribbon-state';
      case 'University': return 'ribbon-university';
      default: return '';
    }
  };

  return (
    <>
      <Helmet>
        <title>Top Engineering Entrance Exams in India | Campus Thamizha</title>
        <meta name="description" content="Comprehensive guide to India's top engineering entrance exams including JEE, BITSAT, VITEEE, and State CETs. Find eligibility, dates, and official links." />
      </Helmet>

      <div className="exams__page">
        {/* ── Hero Section ── */}
        <div className="exams__hero">
          <div className="exams__hero__content">
            <span className="exams__hero__badge">Admissions Hub</span>
            <h1 className="exams__hero__title">
              Top <span>Entrance Exams</span> Map
            </h1>
            <p className="exams__hero__desc">
              Your definitive guide to cracking engineering admissions. Explore the top National, State, and Private University entrance exams across India.
            </p>
          </div>
        </div>

        {/* ── Dynamic Filter Toolbar ── */}
        <div className="exams__toolbar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`exams__filter__btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'All' ? 'All Exams' : `${cat} Level`}
            </button>
          ))}
        </div>

        {/* ── Exams Grid ── */}
        <div className="exams__grid">
          <AnimatePresence mode="popLayout">
            {filteredExams.map((exam, idx) => (
              <motion.div
                layout
                key={exam.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="exams__card"
              >
                {/* Level Ribbon */}
                <div className={`exams__card__ribbon ${getRibbonClass(exam.level)}`}>
                  {exam.level}
                </div>

                {/* Card Header */}
                <div className="exams__card__header">
                  <div className="exams__card__icon">
                    <i className={`fa-solid ${exam.icon}`}></i>
                  </div>
                  <h3 className="exams__card__name">{exam.name}</h3>
                  <div className="exams__card__fullform">{exam.fullForm}</div>
                </div>

                {/* Card Body */}
                <div className="exams__card__body">
                  <div className="exams__meta">
                    <div className="exams__meta__item">
                      <i className="fa-regular fa-calendar-check"></i>
                      <div className="exams__meta__content">
                        <h5>Tentative Timeline</h5>
                        <p>{exam.tentativeDate}</p>
                      </div>
                    </div>
                    
                    <div className="exams__meta__item">
                      <i className="fa-solid fa-list-check"></i>
                      <div className="exams__meta__content">
                        <h5>Eligibility</h5>
                        <p>{exam.eligibility}</p>
                      </div>
                    </div>
                  </div>

                  {/* Format Table */}
                  <div className="exams__format">
                    <h6>Exam Format</h6>
                    <div className="exams__format__row">
                      <span>Mode</span>
                      <span>{exam.mode}</span>
                    </div>
                    <div className="exams__format__row">
                      <span>Subjects</span>
                      <span>{exam.examFormat.subjects}</span>
                    </div>
                    <div className="exams__format__row">
                      <span>Duration</span>
                      <span>{exam.examFormat.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="exams__card__footer">
                  <a 
                    href={exam.officialLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="exams__apply__btn"
                  >
                    Official Website <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
