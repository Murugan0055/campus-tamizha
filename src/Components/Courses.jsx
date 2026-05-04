import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import coursesData from '../data/courses';
import '../assets/css/courses.css';

const CATEGORIES = ['All', ...new Set(coursesData.map(c => c.category))];
const LEVELS = ['All', 'Undergraduate', 'Postgraduate', 'Diploma'];

function CustomDropdown({ options, value, onChange, placeholder, icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectedOption = options.find(o => o.value === value);
  const selectedLabel = selectedOption ? selectedOption.label : '';

  return (
    <div className="courses__dropdown" ref={ref}>
      <button 
        type="button" 
        className={`courses__dropdown__trigger ${isOpen ? 'open' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
      >
        {icon && <span className="courses__dropdown__icon">{icon}</span>}
        <span className={selectedLabel ? '' : 'courses__placeholder'}>
          {selectedLabel || placeholder}
        </span>
        <svg 
          className={`courses__dropdown__arrow ${isOpen ? 'rotated' : ''}`} 
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul 
            className="courses__dropdown__menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {options.map(opt => (
              <li 
                key={opt.value} 
                className={`courses__dropdown__item ${value === opt.value ? 'active' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
              >
                {opt.label}
                {value === opt.value && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primaryColor)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Courses() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [shortlisted, setShortlisted] = useState([]);
  const [showShortlistedOnly, setShowShortlistedOnly] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [displayLimit, setDisplayLimit] = useState(12);

  // Reset limit when filters change
  useEffect(() => {
    setDisplayLimit(12);
  }, [search, category, level, sortBy, showShortlistedOnly]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // Load local storage items
    setShortlisted(JSON.parse(localStorage.getItem('shortlistedCourses') || '[]'));
    setCompareList(JSON.parse(localStorage.getItem('compareCourses') || '[]'));
  }, []);

  const toggleShortlist = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    
    const saved = JSON.parse(localStorage.getItem('shortlistedCourses') || '[]');
    let updated;
    if (saved.includes(id)) {
      updated = saved.filter(savedId => savedId !== id);
    } else {
      updated = [...saved, id];
    }
    setShortlisted(updated);
    localStorage.setItem('shortlistedCourses', JSON.stringify(updated));
  };

  const toggleCompare = (e, id) => {
    e.preventDefault();
    e.stopPropagation();

    let updated = [...compareList];
    if (updated.includes(id)) {
      updated = updated.filter(courseId => courseId !== id);
    } else {
      if (updated.length >= 3) {
        alert("You can only compare up to 3 courses at a time.");
        return;
      }
      updated.push(id);
    }
    setCompareList(updated);
    localStorage.setItem('compareCourses', JSON.stringify(updated));
  };

  const filtered = useMemo(() => {
    let list = [...coursesData];

    // Shortlisted Filter
    if (showShortlistedOnly) {
      list = list.filter(c => shortlisted.includes(c.id));
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.fullForm.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (category !== 'All') {
      list = list.filter(c => c.category === category);
    }

    // Level
    if (level !== 'All') {
      list = list.filter(c => c.level === level);
    }

    // Sort
    if (sortBy === 'popular') {
      list.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    } else if (sortBy === 'az') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'duration') {
      list.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
    }

    return list;
  }, [search, category, level, sortBy, showShortlistedOnly, shortlisted]);

  const visibleCourses = useMemo(() => {
    return filtered.slice(0, displayLimit);
  }, [filtered, displayLimit]);

  const popularCount = coursesData.filter(c => c.popular).length;

  const levelOptions = useMemo(() => LEVELS.map(l => ({ value: l, label: l })), []);
  const sortOptions = [
    { value: 'popular', label: 'Popular First' },
    { value: 'az', label: 'A → Z' },
    { value: 'duration', label: 'Duration' }
  ];

  return (
    <div className="courses__page">
      {/* ── BG Elements ── */}
      <div className="courses__bg">
        <div className="courses__bg__circle courses__bg__circle--1"></div>
        <div className="courses__bg__circle courses__bg__circle--2"></div>
      </div>

      {/* ── Hero Header Banner ── */}
      <section className="courses__hero">
        <div className="container">
          <div className="courses__hero__grid">
            {/* ── Left Content ── */}
            <motion.div
              className="courses__hero__content"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="courses__badge">
                <i className="fa-solid fa-book-open"></i>
                Explore Courses
              </span>
              <h1>Find Your <span className="courses__gradient__text">Ideal Course</span></h1>
              <p>Browse through {coursesData.length}+ premium courses across {CATEGORIES.length - 1} categories to kickstart your academic journey.</p>

              {/* ── Search Bar ── */}
              <div className="courses__search__wrap">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input
                  type="text"
                  placeholder="Search courses by name or category..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                {search && (
                  <button className="courses__search__clear" onClick={() => setSearch('')}>
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                )}
              </div>

              {/* ── Stats ── */}
              <div className="courses__hero__stats">
                <div className="courses__hero__stat">
                  <span className="courses__hero__stat__num">{coursesData.length}+</span>
                  <span className="courses__hero__stat__label">Courses</span>
                </div>
                <div className="courses__hero__stat__divider"></div>
                <div className="courses__hero__stat">
                  <span className="courses__hero__stat__num">{CATEGORIES.length - 1}</span>
                  <span className="courses__hero__stat__label">Categories</span>
                </div>
                <div className="courses__hero__stat__divider"></div>
                <div className="courses__hero__stat">
                  <span className="courses__hero__stat__num">{popularCount}</span>
                  <span className="courses__hero__stat__label">Trending</span>
                </div>
              </div>
            </motion.div>

            {/* ── Right Banner Image ── */}
            <motion.div 
              className="courses__hero__banner"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="courses__banner__img__wrap">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Students collaborating" 
                />
                
                {/* Floating Elements */}
                <div className="courses__banner__float courses__banner__float--1">
                  <i className="fa-solid fa-graduation-cap"></i>
                </div>
                <div className="courses__banner__float courses__banner__float--2">
                  <i className="fa-solid fa-laptop-code"></i>
                </div>
                <div className="courses__banner__float courses__banner__float--3">
                  <div className="courses__float__icon">
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <div className="courses__float__text">
                    <strong>100%</strong>
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Filter & Grid ── */}
      <section className="courses__main">
        <div className="container">

          {/* ── Category Tabs ── */}
          <motion.div
            className="courses__categories"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="courses__cat__scroll">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`courses__cat__btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                  {cat !== 'All' && (
                    <span className="courses__cat__count">
                      {coursesData.filter(c => c.category === cat).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* ── Toolbar ── */}
          <div className="courses__toolbar">
            <div className="courses__toolbar__left">
              <span className="courses__result__count">
                Showing <strong>{visibleCourses.length}</strong> of {filtered.length} courses
              </span>
              <button 
                className={`courses__shortlist__toggle ${showShortlistedOnly ? 'active' : ''}`}
                onClick={() => setShowShortlistedOnly(!showShortlistedOnly)}
              >
                <i className={`${showShortlistedOnly ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
                {showShortlistedOnly ? 'Show All' : `Saved (${shortlisted.length})`}
              </button>
            </div>
            <div className="courses__toolbar__right">
              <div className="courses__filter__group">
                <label>Level:</label>
                <CustomDropdown 
                  options={levelOptions} 
                  value={level} 
                  onChange={setLevel} 
                  placeholder="Select Level" 
                />
              </div>
              <div className="courses__filter__group">
                <label>Sort:</label>
                <CustomDropdown 
                  options={sortOptions} 
                  value={sortBy} 
                  onChange={setSortBy} 
                  placeholder="Sort by" 
                />
              </div>
            </div>
          </div>

          {/* ── Course Grid ── */}
          <div className="courses__grid">
            <AnimatePresence mode="popLayout">
              {visibleCourses.map((course, idx) => {
                const isItemShortlisted = shortlisted.includes(course.id);
                const isComparing = compareList.includes(course.id);
                
                return (
                  <motion.div
                    key={course.id}
                    className="courses__card"
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: idx * 0.01 }}
                    layout
                  >
                    <Link to={`/courses/${course.id}`} className="courses__card__link">

                      {/* Top Badges Row */}
                      <div className="courses__card__badges">
                        {course.popular && (
                          <div className="courses__popular__badge">
                            <i className="fa-solid fa-fire"></i> Popular
                          </div>
                        )}
                        <button 
                          className={`courses__card__save ${isItemShortlisted ? 'saved' : ''}`}
                          onClick={(e) => toggleShortlist(e, course.id)}
                          title={isItemShortlisted ? "Remove from Shortlist" : "Add to Shortlist"}
                        >
                          <i className={`${isItemShortlisted ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
                        </button>
                      </div>

                      {/* Icon */}
                      <div className="courses__card__icon">
                        <i className={course.icon}></i>
                      </div>

                      {/* Category */}
                      <span className="courses__card__category">{course.category}</span>

                      {/* Name */}
                      <h3 className="courses__card__name">{course.name}</h3>
                      <p className="courses__card__fullform">{course.fullForm}</p>

                      {/* Meta */}
                      <div className="courses__card__meta">
                        <div className="courses__card__meta__item">
                          <i className="fa-regular fa-clock"></i>
                          <span>{course.duration}</span>
                        </div>
                        <div className="courses__card__meta__item">
                          <i className="fa-solid fa-layer-group"></i>
                          <span>{course.level}</span>
                        </div>
                      </div>

                      {/* Stats Row */}
                      <div className="courses__card__stats">
                        <div className="courses__card__stat">
                          <span className="courses__card__stat__label">Avg Fees</span>
                          <span className="courses__card__stat__value">{course.avgFees}</span>
                        </div>
                        <div className="courses__card__stat">
                          <span className="courses__card__stat__label">Avg Salary</span>
                          <span className="courses__card__stat__value">{course.avgSalary}</span>
                        </div>
                      </div>

                      {/* CTA & Compare */}
                      <div className="courses__card__footer">
                        <label 
                          className="courses__compare__checkbox" 
                          onClick={(e) => e.stopPropagation()} // Prevent link navigation when clicking label area
                        >
                          <input 
                            type="checkbox" 
                            checked={isComparing}
                            onChange={(e) => {
                              // Let onChange fire, but prevent link click
                              toggleCompare(e, course.id);
                            }}
                          />
                          <span className="checkmark"></span>
                          Compare
                        </label>
                        <div className="courses__card__cta">
                          <span>View Details</span>
                          <i className="fa-solid fa-arrow-right"></i>
                        </div>
                      </div>

                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* ── Load More ── */}
          {displayLimit < filtered.length && (
            <div className="courses__loadmore">
              <button 
                className="courses__loadmore__btn"
                onClick={() => setDisplayLimit(prev => prev + 12)}
              >
                <span>Load More Courses</span>
                <i className="fa-solid fa-chevron-down"></i>
              </button>
            </div>
          )}

          {/* ── Empty State ── */}
          {filtered.length === 0 && (
            <motion.div
              className="courses__empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <i className="fa-solid fa-magnifying-glass"></i>
              <h3>No courses found</h3>
              <p>Try adjusting your filters or search term.</p>
              <button
                className="courses__reset__btn"
                onClick={() => { 
                  setSearch(''); 
                  setCategory('All'); 
                  setLevel('All'); 
                  setShowShortlistedOnly(false);
                }}
              >
                <i className="fa-solid fa-rotate-left"></i> Reset Filters
              </button>
            </motion.div>
          )}

        </div>
      </section>

      {/* ── Sticky Compare Bar ── */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div 
            className="courses__compare__bar"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
          >
            <div className="container">
              <div className="courses__compare__bar__inner">
                <div className="courses__compare__info">
                  <div className="courses__compare__icon__stack">
                    <i className="fa-solid fa-code-compare"></i>
                    <span className="courses__compare__badge">{compareList.length}</span>
                  </div>
                  <div>
                    <h4>Compare Courses</h4>
                    <p>{compareList.length} of 3 selected</p>
                  </div>
                </div>
                <div className="courses__compare__actions">
                  <button 
                    className="courses__compare__clear"
                    onClick={() => {
                      setCompareList([]);
                      localStorage.setItem('compareCourses', '[]');
                    }}
                  >
                    Clear All
                  </button>
                  <button 
                    className="courses__compare__go"
                    onClick={() => navigate('/compare')}
                    disabled={compareList.length < 2}
                    title={compareList.length < 2 ? "Select at least 2 courses to compare" : ""}
                  >
                    Go to Compare <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
