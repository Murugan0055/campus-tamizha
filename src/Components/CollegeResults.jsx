/* eslint-disable no-unused-vars */
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import collegeData from '../data/tnCollegeData.json';
import medicalData from '../data/medicalCollegesData.json';
import artsScienceData from '../data/artsScienceCollegesData.json';
import managementData from '../data/managementCollegesData.json';
import lawData from '../data/lawCollegesData.json';
import agricultureData from '../data/agricultureCollegesData.json';
import architectureData from '../data/architectureCollegesData.json';
import polytechnicData from '../data/polytechnicCollegesData.json';
import educationData from '../data/educationCollegesData.json';
import '../assets/css/collegeResults.css';

const COMMUNITIES = ['OC', 'BC', 'MBC', 'SC', 'ST'];
const COMMUNITY_FULL = { OC: 'General (Open Category)', BC: 'Backward Class', MBC: 'Most Backward Class', SC: 'Scheduled Caste', ST: 'Scheduled Tribe' };

const DATA_MAP = {
  Engineering: collegeData,
  Medical: medicalData,
  'Arts & Science': artsScienceData,
  Management: managementData,
  Law: lawData,
  Agriculture: agricultureData,
  Architecture: architectureData,
  Polytechnic: polytechnicData,
  Education: educationData,
};

function CustomDropdown({ options, value, onChange, placeholder, icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  const selectedLabel = options.find(o => o.value === value)?.label || '';
  return (
    <div className="cr__dropdown" ref={ref}>
      <button type="button" className={`cr__dropdown__trigger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        {icon && <span className="cr__dropdown__icon">{icon}</span>}
        <span className={selectedLabel ? '' : 'cr__placeholder'}>{selectedLabel || placeholder}</span>
        <svg className={`cr__dropdown__arrow ${isOpen ? 'rotated' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul className="cr__dropdown__menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            {options.map(opt => (
              <li key={opt.value} className={`cr__dropdown__item ${value === opt.value ? 'active' : ''}`} onClick={() => { onChange(opt.value); setIsOpen(false); }}>
                {opt.label}
                {value === opt.value && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primaryColor)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CollegeResults() {
  const [searchParams] = useSearchParams();
  const degree = searchParams.get('degree') || 'Engineering';
  const field = searchParams.get('field') || '';
  const community = searchParams.get('community') || '';
  const cutoff = parseFloat(searchParams.get('cutoff')) || 0;
  const userName = searchParams.get('name') || '';

  const isEngineering = degree === 'Engineering';
  const currentData = DATA_MAP[degree] || collegeData;

  const [viewMode, setViewMode] = useState('list');
  const [expandedCollege, setExpandedCollege] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [sortBy, setSortBy] = useState('rank');
  const [showAll, setShowAll] = useState(!isEngineering);
  const [filterDistrict, setFilterDistrict] = useState('');
  const [filterType, setFilterType] = useState('');
  const [bookmarked, setBookmarked] = useState([]);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);
  useEffect(() => { setBookmarked(JSON.parse(localStorage.getItem('savedColleges') || '[]')); }, []);

  const toggleBookmark = (e, id) => {
    e.stopPropagation();
    const updated = bookmarked.includes(id) ? bookmarked.filter(bid => bid !== id) : [...bookmarked, id];
    setBookmarked(updated);
    localStorage.setItem('savedColleges', JSON.stringify(updated));
  };

  const districtOptions = useMemo(() => [
    { value: '', label: 'All Districts' },
    ...[...new Set(currentData.map(c => c.district))].sort().map(d => ({ value: d, label: d }))
  ], [currentData]);

  const typeOptions = useMemo(() => [
    { value: '', label: 'All Types' },
    ...[...new Set(currentData.map(c => c.affiliation || c.type))].sort().map(t => ({ value: t, label: t }))
  ], [currentData]);

  const calculateProbability = (req, cut) => {
    if (req === null || req === undefined || typeof req !== 'number') return 'N/A';
    if (cut >= req) return 'High Chance';
    if (cut >= req - 1.0) return 'Good Chance';
    if (cut >= req - 2.5) return 'Borderline';
    return 'Low/No Chance';
  };

  // Get cutoff text for non-engineering fields
  const getCutoffText = (college) => {
    const fieldData = college.fields?.[field];
    if (!fieldData) return null;
    return fieldData.Cutoff || fieldData.NEETCutoff || fieldData.cutoff || Object.values(fieldData).find(v => typeof v === 'string') || null;
  };

  // Engineering matched results
  const results = useMemo(() => {
    if (!isEngineering || !field || !community) return [];
    return currentData
      .map(college => {
        const fieldData = college.fields[field];
        const req = fieldData ? fieldData[community] : null;
        return { ...college, matchedCutoff: req, probability: calculateProbability(req, cutoff) };
      })
      .filter(c => ['High Chance', 'Good Chance', 'Borderline'].includes(c.probability))
      .sort((a, b) => {
        if (sortBy === 'rank') return (a.rank || 999) - (b.rank || 999);
        if (sortBy === 'cutoff-high') return (b.matchedCutoff || 0) - (a.matchedCutoff || 0);
        if (sortBy === 'cutoff-low') return (a.matchedCutoff || 0) - (b.matchedCutoff || 0);
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [isEngineering, field, community, cutoff, sortBy, currentData]);

  // All colleges (filtered)
  const allColleges = useMemo(() => {
    return [...currentData]
      .filter(c => {
        if (filterDistrict && c.district !== filterDistrict) return false;
        if (filterType && (c.affiliation || c.type) !== filterType) return false;
        return true;
      })
      .map(college => {
        if (isEngineering) {
          const fieldData = college.fields[field];
          const req = fieldData ? fieldData[community] : null;
          return { ...college, matchedCutoff: req, probability: calculateProbability(req, cutoff) };
        }
        return { ...college, matchedCutoff: null, probability: null };
      })
      .sort((a, b) => {
        if (sortBy === 'rank') return (a.rank || 999) - (b.rank || 999);
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [currentData, field, community, cutoff, sortBy, filterDistrict, filterType, isEngineering]);

  const displayedColleges = showAll ? allColleges : results;

  const handleCollegeExpand = (collegeId) => {
    if (expandedCollege === collegeId) { setExpandedCollege(null); setSelectedCourse(''); return; }
    setExpandedCollege(collegeId);
    const college = currentData.find(c => c.id === collegeId);
    const courses = college ? Object.keys(college.fields) : [];
    setSelectedCourse(field && courses.includes(field) ? field : courses[0] || '');
  };

  const expandedData = expandedCollege ? currentData.find(c => c.id === expandedCollege) : null;
  const courses = expandedData ? Object.keys(expandedData.fields) : [];

  const sortOptions = [
    { value: 'rank', label: 'Rank (Best First)' },
    ...(isEngineering ? [
      { value: 'cutoff-high', label: 'Cutoff (High → Low)' },
      { value: 'cutoff-low', label: 'Cutoff (Low → High)' },
    ] : []),
    { value: 'name', label: 'Name (A → Z)' },
  ];

  return (
    <>
      <Helmet>
        <title>{degree} College Results | Campus Thamizha</title>
        <meta name="description" content={`Filtered Tamil Nadu ${degree} colleges based on your profile.`} />
      </Helmet>

      <div className="cr__page">
        <div className="container">
          <div className="cr__breadcrumb">
            <Link to="/">Home</Link>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            <span>{degree} College Results</span>
          </div>

          {/* Page Header */}
          <div className="cr__page__header">
            <div className="cr__header__left">
              <h1>{showAll ? `All ${degree} Colleges` : `Your ${degree} College Matches`}</h1>
              {userName && !showAll && <p className="cr__greeting">Hey <strong>{userName}</strong>, here are the colleges matching your profile</p>}
              {showAll && <p className="cr__greeting">Browsing all {currentData.length} Tamil Nadu {degree.toLowerCase()} colleges</p>}
              <div className="cr__filter__tags">
                <span className="cr__tag"><i className="fa-solid fa-layer-group"></i> {degree}</span>
                <span className="cr__tag"><i className="fa-solid fa-graduation-cap"></i> {field}</span>
                {isEngineering && <span className="cr__tag"><i className="fa-solid fa-users"></i> {community}</span>}
                {isEngineering && <span className="cr__tag"><i className="fa-solid fa-chart-line"></i> Cutoff: {cutoff}</span>}
                <span className="cr__tag cr__tag--count">{displayedColleges.length} Colleges</span>
              </div>
            </div>
            {isEngineering && (
              <div className="cr__header__right">
                <div className="cr__mode__toggle">
                  <button className={`cr__mode__btn ${!showAll ? 'active' : ''}`} onClick={() => setShowAll(false)}>
                    <i className="fa-solid fa-filter"></i> Matched ({results.length})
                  </button>
                  <button className={`cr__mode__btn ${showAll ? 'active' : ''}`} onClick={() => setShowAll(true)}>
                    <i className="fa-solid fa-building-columns"></i> All ({currentData.length})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Toolbar */}
          <div className="cr__toolbar">
            <div className="cr__toolbar__left">
              {showAll && (
                <>
                  <div className="cr__toolbar__filter">
                    <span className="cr__sort__label"><i className="fa-solid fa-filter"></i> Filter:</span>
                    <CustomDropdown options={districtOptions} value={filterDistrict} onChange={setFilterDistrict} placeholder="All Districts" />
                  </div>
                  <div className="cr__toolbar__filter">
                    <CustomDropdown options={typeOptions} value={filterType} onChange={setFilterType} placeholder="All Types" />
                  </div>
                </>
              )}
              <div className="cr__sort__wrapper">
                <span className="cr__sort__label">Sort by:</span>
                <CustomDropdown options={sortOptions} value={sortBy} onChange={setSortBy} placeholder="Sort by" />
              </div>
            </div>
            <div className="cr__view__toggle">
              {/* <button className={`cr__view__btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')} title="Grid View">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
                <span>Grid</span>
              </button> */}
              <button className={`cr__view__btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')} title="List View">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
                <span>List</span>
              </button>
            </div>
          </div>

          {/* Results */}
          {displayedColleges.length > 0 ? (
            <div className={viewMode === 'grid' ? 'cr__grid' : 'cr__list'}>
              {displayedColleges.map((college, idx) => (
                <motion.div
                  key={college.id}
                  className={`cr__card ${viewMode} ${expandedCollege === college.id ? 'expanded' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.8) }}
                  layout
                >
                  <div className={`cr__card__top ${viewMode}`}>
                    <div className="cr__card__img__wrap">
                      <img src={college.image} alt={college.name} loading="lazy" className="cr__card__img"
                        onError={(e) => {
                          e.target.onerror = null;
                          const abbr = college.name.replace(/College|Engineering|Institute|Technology|University|of|and|the/gi, '').trim().substring(0, 12);
                          e.target.src = `https://placehold.co/600x400/5F2DED/ffffff?text=${encodeURIComponent(abbr)}`;
                        }} />
                      <span className="cr__badge__rank">#{college.rank}</span>
                      {college.naac && college.naac !== 'N/A' && <span className="cr__badge__naac">NAAC {college.naac}</span>}
                    </div>

                    <div className={`cr__card__info ${college.probability ? 'has-prob' : ''}`}>
                      <div className="cr__card__header">
                        <div className="cr__card__header_content">
                          <h3 className="cr__card__name">
                            <a href={college.website} target="_blank" rel="noopener noreferrer">{college.name}</a>
                          </h3>
                          <div className="cr__card__badges">
                            {isEngineering && college.probability === 'High Chance' && <span className="cr__pill cr__prob--high"><i className="fa-solid fa-circle-check"></i> High Chance</span>}
                            {isEngineering && college.probability === 'Good Chance' && <span className="cr__pill cr__prob--good"><i className="fa-solid fa-thumbs-up"></i> Good Chance</span>}
                            {isEngineering && college.probability === 'Borderline' && <span className="cr__pill cr__prob--borderline"><i className="fa-solid fa-triangle-exclamation"></i> Borderline</span>}
                            {!isEngineering && <span className="cr__pill cr__pill--type"><i className="fa-solid fa-tag"></i> {college.category || degree}</span>}
                          </div>
                        </div>
                        <button className={`cr__bookmark__btn ${bookmarked.includes(college.id) ? 'active' : ''}`} onClick={(e) => toggleBookmark(e, college.id)} title="Save to Shortlist">
                          <i className={`${bookmarked.includes(college.id) ? 'fa-solid' : 'fa-regular'} fa-bookmark`}></i>
                        </button>
                      </div>

                      <div className="cr__card__meta">
                        <span><i className="fa-solid fa-location-dot"></i> {college.district}</span>
                        <span><i className="fa-solid fa-building-columns"></i> {college.type}</span>
                        <span><i className="fa-solid fa-calendar"></i> Est. {college.established}</span>
                        {college.nirf && <span><i className="fa-solid fa-ranking-star"></i> NIRF #{college.nirf}</span>}
                        {college.placements?.averagePackage && <span><i className="fa-solid fa-briefcase"></i> {college.placements.averagePackage} Avg</span>}
                        <span><i className="fa-solid fa-users"></i> Intake: {college.totalIntake}</span>
                      </div>

                      {/* Cutoff display */}
                      {isEngineering && college.matchedCutoff !== null ? (
                        <div className="cr__card__cutoff__bar">
                          <div className="cr__cutoff__info">
                            <span className="cr__cutoff__label">Cutoff for {community} ({field.substring(0, 20)}...)</span>
                            <span className="cr__cutoff__val">{college.matchedCutoff}</span>
                          </div>
                          <div className="cr__cutoff__progress">
                            <div className="cr__cutoff__fill" style={{ width: `${(college.matchedCutoff / 200) * 100}%` }} />
                          </div>
                        </div>
                      ) : isEngineering ? (
                        <div className="cr__card__cutoff__bar cr__cutoff--na">
                          <span className="cr__cutoff__label">Selected field not available at this college</span>
                        </div>
                      ) : (
                        <div className="cr__card__cutoff__bar">
                          <div className="cr__cutoff__info">
                            <span className="cr__cutoff__label">Admission Cutoff for {field}</span>
                            <span className="cr__cutoff__val cr__cutoff__val--text">{getCutoffText(college) || 'N/A'}</span>
                          </div>
                        </div>
                      )}

                      <button className="cr__expand__btn" onClick={() => handleCollegeExpand(college.id)}>
                        {expandedCollege === college.id ? 'Hide Courses' : 'View All Courses & Details'}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={expandedCollege === college.id ? 'rotated' : ''}><polyline points="6 9 12 15 18 9" /></svg>
                      </button>
                    </div>
                  </div>

                  {/* Expanded Section */}
                  <AnimatePresence>
                    {expandedCollege === college.id && (
                      <motion.div className="cr__expanded" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
                        {expandedData?.placements && (
                          <div className="cr__expanded__rich">
                            <div className="cr__rich__box cr__rich--placements">
                              <div className="cr__rich__icon"><i className="fa-solid fa-briefcase"></i></div>
                              <div className="cr__rich__content">
                                <h4>Placement Stats</h4>
                                <p>Average: <strong>{expandedData.placements.averagePackage}</strong></p>
                                <p>Highest: <strong>{expandedData.placements.highestPackage}</strong> ({expandedData.placements.placementPercentage} Placed)</p>
                                {expandedData.placements.topRecruiters && <p className="cr__rich__recruiters">Top Recruiters: {expandedData.placements.topRecruiters.join(', ')}</p>}
                              </div>
                            </div>
                            {expandedData.fees && (
                              <div className="cr__rich__box cr__rich--fees">
                                <div className="cr__rich__icon"><i className="fa-solid fa-indian-rupee-sign"></i></div>
                                <div className="cr__rich__content">
                                  <h4>Fee Structure</h4>
                                  <p>Government Quota: <strong>{expandedData.fees.governmentQuota}</strong></p>
                                  <p>Management Quota: <strong>{expandedData.fees.managementQuota}</strong></p>
                                  {expandedData.facilities && (
                                    <p className="cr__rich__facilities">
                                      <strong>Facilities:</strong> {expandedData.facilities.map(f => <span key={f} className="cr__facility__tag">{f}</span>)}
                                    </p>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Course selector */}
                        <div className="cr__course__selector">
                          <h4>Select a Course to View Details</h4>
                          <div className="cr__course__chips">
                            {courses.map(course => (
                              <button key={course} className={`cr__chip ${selectedCourse === course ? 'active' : ''}`} onClick={() => setSelectedCourse(selectedCourse === course ? '' : course)}>
                                {course}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Cutoff Table - Engineering */}
                        {selectedCourse && expandedData?.fields[selectedCourse] && isEngineering && (
                          <motion.div className="cr__cutoff__table__wrap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                            <h5 className="cr__table__title"><i className="fa-solid fa-table-list"></i> Community-wise Cutoff for <strong>{selectedCourse}</strong></h5>
                            <div className="cr__table__scroll">
                              <table className="cr__table">
                                <thead><tr><th>Community</th><th>Full Form</th><th>Cutoff Marks</th><th>Status</th></tr></thead>
                                <tbody>
                                  {COMMUNITIES.map(cat => {
                                    const catCutoff = expandedData.fields[selectedCourse][cat];
                                    const isSelected = cat === community;
                                    const isEligible = catCutoff !== undefined && cutoff >= catCutoff;
                                    return (
                                      <tr key={cat} className={isSelected ? 'cr__row--active' : ''}>
                                        <td><span className={`cr__cat__badge ${isSelected ? 'highlighted' : ''}`}>{cat}</span></td>
                                        <td className="cr__fullform">{COMMUNITY_FULL[cat]}</td>
                                        <td className="cr__marks">{catCutoff !== undefined ? catCutoff : '—'}</td>
                                        <td>
                                          {catCutoff !== undefined ? (
                                            isEligible ? <span className="cr__status cr__status--eligible"><i className="fa-solid fa-circle-check"></i> Eligible</span>
                                              : <span className="cr__status cr__status--not"><i className="fa-solid fa-circle-xmark"></i> Not Eligible</span>
                                          ) : <span className="cr__status cr__status--na">N/A</span>}
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          </motion.div>
                        )}

                        {/* Course Details - Non Engineering */}
                        {selectedCourse && expandedData?.fields[selectedCourse] && !isEngineering && (
                          <motion.div className="cr__cutoff__table__wrap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                            <h5 className="cr__table__title"><i className="fa-solid fa-table-list"></i> Admission Details for <strong>{selectedCourse}</strong></h5>
                            <div className="cr__table__scroll">
                              <table className="cr__table">
                                <thead><tr><th>Detail</th><th>Information</th></tr></thead>
                                <tbody>
                                  {Object.entries(expandedData.fields[selectedCourse]).map(([key, val]) => (
                                    <tr key={key}>
                                      <td className="cr__fullform" style={{ fontWeight: 600 }}>{key}</td>
                                      <td className="cr__marks">{String(val)}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="cr__empty">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--lightGrey4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <h3>No Matching Colleges Found</h3>
              <p>Try adjusting your search criteria or filters.</p>
              <Link to="/#college-predictor" className="cr__back__btn">← Go Back & Try Again</Link>
            </div>
          )}

          {displayedColleges.length > 0 && (
            <div className="cr__bottom__actions">
              <Link to="/#college-predictor" className="cr__back__btn">← Back to Predictor</Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
