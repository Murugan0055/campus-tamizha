import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import scholarshipsData from '../data/scholarshipsData.json';
import '../assets/css/scholarships.css';

export default function Scholarships() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Government', 'Private', 'Merit-Based'];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filteredScholarships = scholarshipsData.filter(s => 
    filter === 'All' ? true : s.category === filter
  );

  return (
    <>
      <Helmet>
        <title>Top Scholarships for Engineering | Campus Thamizha</title>
        <meta name="description" content="Discover and apply for the top engineering scholarships in India, including Government, Private, and Merit-based opportunities." />
      </Helmet>

      <div className="schol__page">
        {/* ── Hero Section ── */}
        <div className="schol__hero">
          <div className="schol__hero__content">
            <span className="schol__hero__badge">Funding Your Future</span>
            <h1 className="schol__hero__title">
              Top <span>Scholarships</span> for Students
            </h1>
            <p className="schol__hero__desc">
              Don't let finances hold you back. Explore verified Government, Private, and Corporate scholarships available for undergraduate engineering students in India.
            </p>
          </div>
        </div>

        {/* ── Dynamic Filter Toolbar ── */}
        <div className="schol__toolbar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`schol__filter__btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'All' ? 'All Scholarships' : cat}
            </button>
          ))}
        </div>

        {/* ── Scholarships Grid ── */}
        <div className="schol__grid">
          <AnimatePresence mode="popLayout">
            {filteredScholarships.length > 0 ? (
              filteredScholarships.map((schol, idx) => (
                <motion.div
                  layout
                  key={schol.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="schol__card"
                >
                  {/* Category Ribbon */}
                  <div className="schol__card__ribbon">
                    <i className="fa-solid fa-tag"></i> {schol.category}
                  </div>

                  {/* Card Header */}
                  <div className="schol__card__header">
                    <div className="schol__card__icon">
                      <i className={`fa-solid ${schol.icon}`}></i>
                    </div>
                    <div className="schol__card__provider">{schol.provider}</div>
                    <h3 className="schol__card__name">{schol.name}</h3>
                  </div>

                  {/* Card Body */}
                  <div className="schol__card__body">
                    <p className="schol__card__desc">{schol.description}</p>
                    
                    <h4 className="schol__el__title">
                      <i className="fa-solid fa-clipboard-check"></i> Eligibility Criteria
                    </h4>
                    <ul className="schol__el__list">
                      {schol.eligibility.map((criterion, i) => (
                        <li key={i}>
                          <i className="fa-solid fa-check"></i>
                          <span>{criterion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer (Amount & Action) */}
                  <div className="schol__card__footer">
                    <div className="schol__amount">
                      <span>Maximum Amount</span>
                      <strong>{schol.amount}</strong>
                    </div>
                    <a 
                      href={schol.applyLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="schol__apply__btn"
                    >
                      Apply Now <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                className="schol__empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              >
                <i className="fa-regular fa-folder-open"></i>
                <h3>No Scholarships Found</h3>
                <p>We couldn't find active scholarships in this category right now.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
