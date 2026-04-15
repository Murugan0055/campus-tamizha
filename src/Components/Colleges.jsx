import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import collegesData from '../data/tnCollegeData.json';
import '../assets/css/colleges.css';

const DISTRICTS = ['All', ...new Set(collegesData.map(c => c.district))].sort();
const TYPES = ['All', ...new Set(collegesData.map(c => c.type))].sort();

export default function Colleges() {
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('All');
  const [type, setType] = useState('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filtered = useMemo(() => {
    let list = [...collegesData];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q)
      );
    }

    // District Filter
    if (district !== 'All') {
      list = list.filter(c => c.district === district);
    }

    // Type Filter
    if (type !== 'All') {
      list = list.filter(c => c.type === type);
    }

    // Default sorting by Rank (assuming rank 1 is highest/best)
    list.sort((a, b) => a.rank - b.rank);

    return list;
  }, [search, district, type]);

  const topRankedCount = collegesData.filter(c => c.naac === 'A++' || c.naac === 'A+').length;

  return (
    <div className="colleges__page">
      {/* ── BG Elements ── */}
      <div className="colleges__bg">
        <div className="colleges__bg__circle colleges__bg__circle--1"></div>
        <div className="colleges__bg__circle colleges__bg__circle--2"></div>
      </div>

      {/* ── Hero Banner ── */}
      <section className="colleges__hero">
        <div className="container">
          <div className="colleges__hero__grid">
            {/* Left Content */}
            <motion.div
              className="colleges__hero__content"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="colleges__badge">
                <i className="fa-solid fa-building-columns"></i>
                Top Institutions
              </span>
              <h1>Discover the <span className="colleges__gradient__text">Best Colleges</span></h1>
              <p>Explore {collegesData.length}+ leading universities and colleges across Tamil Nadu. Find the perfect campus for your future.</p>

              {/* Search Bar */}
              <div className="colleges__search__wrap">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input
                  type="text"
                  placeholder="Search by college name or city..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                {search && (
                  <button className="colleges__search__clear" onClick={() => setSearch('')}>
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                )}
              </div>

              {/* Stats */}
              <div className="colleges__hero__stats">
                <div className="colleges__hero__stat">
                  <span className="colleges__hero__stat__num">{collegesData.length}+</span>
                  <span className="colleges__hero__stat__label">Colleges</span>
                </div>
                <div className="colleges__hero__stat__divider"></div>
                <div className="colleges__hero__stat">
                  <span className="colleges__hero__stat__num">{DISTRICTS.length - 1}</span>
                  <span className="colleges__hero__stat__label">Districts</span>
                </div>
                <div className="colleges__hero__stat__divider"></div>
                <div className="colleges__hero__stat">
                  <span className="colleges__hero__stat__num">{topRankedCount}</span>
                  <span className="colleges__hero__stat__label">NAAC A+ & Above</span>
                </div>
              </div>
            </motion.div>

            {/* Right Banner Image */}
            <motion.div 
              className="colleges__hero__banner"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="colleges__banner__img__wrap">
                <img 
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="University Campus" 
                />
                
                {/* Floating Elements */}
                <div className="colleges__banner__float colleges__banner__float--1">
                  <i className="fa-solid fa-graduation-cap"></i>
                </div>
                <div className="colleges__banner__float colleges__banner__float--2">
                  <i className="fa-solid fa-award"></i>
                </div>
                <div className="colleges__banner__float colleges__banner__float--3">
                  <div className="colleges__float__icon">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  <div className="colleges__float__text">
                    <strong>TNEA</strong>
                    <span>Verified Partners</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Main Section ── */}
      <section className="colleges__main">
        <div className="container">

          {/* ── Toolbar ── */}
          <div className="colleges__toolbar">
            <div className="colleges__toolbar__left">
              Showing <strong>{filtered.length}</strong> of {collegesData.length} colleges
            </div>
            <div className="colleges__toolbar__right">
              <div className="colleges__filter__group">
                <label>District:</label>
                <select value={district} onChange={e => setDistrict(e.target.value)}>
                  {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="colleges__filter__group">
                <label>Institution:</label>
                <select value={type} onChange={e => setType(e.target.value)}>
                  {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* ── Grid ── */}
          <div className="colleges__grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((college, idx) => (
                <motion.div
                  key={college.id}
                  className="colleges__card"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.5) }}
                  layout
                >
                  <a href={college.website} target="_blank" rel="noopener noreferrer" className="colleges__card__link">
                    
                    {/* Card Image Cover */}
                    <div className="colleges__card__img">
                      <img src={college.image} alt={college.name} loading="lazy" />
                      <div className="colleges__card__badges">
                        {college.naac && (
                          <span className="colleges__badge__naac" title="NAAC Accreditation">
                            NAAC {college.naac}
                          </span>
                        )}
                        <span className="colleges__badge__type">{college.type}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="colleges__card__content">
                      <div className="colleges__card__location">
                        <i className="fa-solid fa-location-dot"></i> {college.district}
                      </div>
                      
                      <h3 className="colleges__card__name">{college.name}</h3>

                      <div className="colleges__card__stats">
                        <div className="colleges__card__stat">
                          <span className="colleges__card__stat__label">Est. Year</span>
                          <span className="colleges__card__stat__value">{college.established}</span>
                        </div>
                        <div className="colleges__card__stat">
                          <span className="colleges__card__stat__label">NIRF Rank</span>
                          <span className="colleges__card__stat__value">{college.nirf || 'N/A'}</span>
                        </div>
                        <div className="colleges__card__stat">
                          <span className="colleges__card__stat__label">Campus Size</span>
                          <span className="colleges__card__stat__value">{college.campus}</span>
                        </div>
                        <div className="colleges__card__stat">
                          <span className="colleges__card__stat__label">Intake Cap</span>
                          <span className="colleges__card__stat__value">{college.totalIntake}</span>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="colleges__card__footer">
                      Visit Official Website <i className="fa-solid fa-arrow-right-long"></i>
                    </div>

                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* ── Empty State ── */}
          {filtered.length === 0 && (
            <motion.div
              className="colleges__empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <i className="fa-solid fa-building-circle-xmark"></i>
              <h3>No colleges found</h3>
              <p>Try adjusting your search criteria or changing the filters.</p>
            </motion.div>
          )}

        </div>
      </section>
    </div>
  );
}
