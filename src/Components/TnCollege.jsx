import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Import all college data sources
import engineeringData from '../data/tnCollegeData.json';
import medicalData from '../data/medicalCollegesData.json';
import artsScienceData from '../data/artsScienceCollegesData.json';
import managementData from '../data/managementCollegesData.json';
import lawData from '../data/lawCollegesData.json';
import agricultureData from '../data/agricultureCollegesData.json';
import architectureData from '../data/architectureCollegesData.json';
import polytechnicData from '../data/polytechnicCollegesData.json';
import educationData from '../data/educationCollegesData.json';
import '../assets/css/tnColleges.css';

// Merge all data with category labels, sorted by rank
const ALL_COLLEGES = [
  ...engineeringData.map(c => ({ ...c, category: 'Engineering' })),
  ...medicalData.map(c => ({ ...c, category: c.category || 'Medical' })),
  ...artsScienceData.map(c => ({ ...c, category: c.category || 'Arts & Science' })),
  ...managementData.map(c => ({ ...c, category: c.category || 'Management' })),
  ...lawData.map(c => ({ ...c, category: c.category || 'Law' })),
  ...agricultureData.map(c => ({ ...c, category: c.category || 'Agriculture' })),
  ...architectureData.map(c => ({ ...c, category: c.category || 'Architecture' })),
  ...polytechnicData.map(c => ({ ...c, category: c.category || 'Polytechnic' })),
  ...educationData.map(c => ({ ...c, category: c.category || 'Education' })),
].sort((a, b) => (a.rank || 999) - (b.rank || 999));

// Category filter config with icons
const CATEGORIES = [
  { key: 'All', label: 'All Colleges', icon: 'fa-solid fa-building-columns' },
  { key: 'Engineering', label: 'Engineering', icon: 'fa-solid fa-microchip' },
  { key: 'Medical', label: 'Medical', icon: 'fa-solid fa-stethoscope' },
  { key: 'Law', label: 'Law', icon: 'fa-solid fa-scale-balanced' },
  { key: 'Arts & Science', label: 'Arts & Science', icon: 'fa-solid fa-palette' },
  { key: 'Agriculture', label: 'Agriculture', icon: 'fa-solid fa-seedling' },
  { key: 'Architecture', label: 'Architecture', icon: 'fa-solid fa-drafting-compass' },
  { key: 'Polytechnic', label: 'Polytechnic', icon: 'fa-solid fa-gears' },
  { key: 'Education', label: 'Education', icon: 'fa-solid fa-chalkboard-user' },
  { key: 'Management', label: 'Management', icon: 'fa-solid fa-briefcase' },
];

const DISPLAY_COUNT = 6;

const TnColleges = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredColleges = useMemo(() => {
    let list = [...ALL_COLLEGES];

    if (activeCategory !== 'All') {
      list = list.filter(c => c.category === activeCategory);
    }

    // Return top-ranked colleges for the section
    return list.slice(0, DISPLAY_COUNT);
  }, [activeCategory]);

  // Get counts per category for filter pills
  const categoryCounts = useMemo(() => {
    const counts = { All: ALL_COLLEGES.length };
    ALL_COLLEGES.forEach(c => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Helper to get number of courses/fields
  const getCourseCount = (college) => {
    if (college.fields) return Object.keys(college.fields).length;
    return 0;
  };

  // Get NAAC badge color class
  const getNaacColor = (naac) => {
    if (!naac || naac === 'N/A' || naac === 'Not Accredited') return '';
    if (naac === 'A++') return 'tn__naac--aplus2';
    if (naac === 'A+') return 'tn__naac--aplus';
    if (naac === 'A') return 'tn__naac--a';
    return 'tn__naac--other';
  };

  return (
    <section className="tn__colleges__section">
      <div className="container">
        {/* Header */}
        <div className="tn__colleges__header" data-aos="fade-up">
          <div className="tn__colleges__header__left">
            <div className="default__small__button">
              <i className="fa-solid fa-building-columns"></i> Top Colleges
            </div>
            <h2 className="tn__colleges__title">
              Tamil Nadu's <span className="tn__gradient__text">Premier Colleges</span>
            </h2>
            <p className="tn__colleges__subtitle">
              Explore {ALL_COLLEGES.length}+ top-ranked institutions across {Object.keys(categoryCounts).length - 1} categories
            </p>
          </div>
          <div className="tn__colleges__header__right">
            <Link to="/colleges" className="tn__view__all__btn">
              View All Colleges
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="tn__filter__pills" data-aos="fade-up">
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              className={`tn__filter__pill ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              <i className={cat.icon}></i>
              <span>{cat.label}</span>
              <span className="tn__pill__count">{categoryCounts[cat.key] || 0}</span>
            </button>
          ))}
        </div>

        {/* College Cards Grid */}
        <div className="tn__colleges__grid" data-aos="fade-up">
          <AnimatePresence mode="popLayout">
            {filteredColleges.map((college, idx) => (
              <motion.div
                key={college.id}
                className="tn__college__card"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                layout
              >
                {/* Image */}
                <div className="tn__card__img">
                  <a href={college.website} target="_blank" rel="noopener noreferrer">
                    <img loading="lazy" src={college.image} alt={college.name} />
                  </a>
                  <div className="tn__card__badges">
                    <span className="tn__badge__category">{college.category}</span>
                    {college.naac && college.naac !== 'N/A' && college.naac !== 'Not Accredited' && (
                      <span className={`tn__badge__naac ${getNaacColor(college.naac)}`}>
                        NAAC {college.naac}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="tn__card__content">
                  <div className="tn__card__meta">
                    <span className="tn__card__meta__item">
                      <i className="fa-solid fa-location-dot"></i> {college.district}
                    </span>
                    <span className="tn__card__meta__item">
                      <i className="fa-solid fa-calendar"></i> Est. {college.established}
                    </span>
                  </div>

                  <h3 className="tn__card__name">
                    <a href={college.website} target="_blank" rel="noopener noreferrer">
                      {college.name}
                    </a>
                  </h3>

                  {/* Stats Row */}
                  <div className="tn__card__stats">
                    {college.nirf && (
                      <div className="tn__card__stat">
                        <span className="tn__stat__value">#{college.nirf}</span>
                        <span className="tn__stat__label">NIRF</span>
                      </div>
                    )}
                    {getCourseCount(college) > 0 && (
                      <div className="tn__card__stat">
                        <span className="tn__stat__value">{getCourseCount(college)}</span>
                        <span className="tn__stat__label">Courses</span>
                      </div>
                    )}
                    {college.totalIntake && (
                      <div className="tn__card__stat">
                        <span className="tn__stat__value">{college.totalIntake.toLocaleString()}</span>
                        <span className="tn__stat__label">Intake</span>
                      </div>
                    )}
                    {college.type && (
                      <div className="tn__card__stat">
                        <span className="tn__stat__value tn__stat__type">{college.type.split(' ')[0]}</span>
                        <span className="tn__stat__label">Type</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="tn__card__footer">
                  <a href={college.website} target="_blank" rel="noopener noreferrer" className="tn__card__link">
                    Visit Website <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                  {college.placements?.placementPercentage && (
                    <span className="tn__card__placement">
                      <i className="fa-solid fa-chart-line"></i> {college.placements.placementPercentage}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredColleges.length === 0 && (
          <motion.div
            className="tn__empty__state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <i className="fa-solid fa-building-circle-xmark"></i>
            <h3>No colleges found</h3>
            <p>No colleges available in this category yet.</p>
          </motion.div>
        )}

        {/* View All CTA (bottom) */}
        <div className="tn__colleges__cta" data-aos="fade-up">
          <Link to="/colleges" className="tn__cta__btn">
            <span>Explore All {ALL_COLLEGES.length}+ Colleges</span>
            <i className="fa-solid fa-arrow-right-long"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TnColleges;