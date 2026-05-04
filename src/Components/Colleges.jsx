import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getDistrictCoords, TN_CENTER, TN_DEFAULT_ZOOM } from '../utils/geoUtils';
import collegesData from '../data/tnCollegeData.json';
import medicalData from '../data/medicalCollegesData.json';
import artsScienceData from '../data/artsScienceCollegesData.json';
import managementData from '../data/managementCollegesData.json';
import lawData from '../data/lawCollegesData.json';
import agricultureData from '../data/agricultureCollegesData.json';
import architectureData from '../data/architectureCollegesData.json';
import polytechnicData from '../data/polytechnicCollegesData.json';
import educationData from '../data/educationCollegesData.json';
import '../assets/css/colleges.css';

/* Fix default Leaflet marker icons */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const ALL_COLLEGES = [
  ...collegesData.map(c => ({ ...c, category: 'Engineering' })),
  ...medicalData,
  ...artsScienceData,
  ...managementData,
  ...lawData,
  ...agricultureData,
  ...architectureData,
  ...polytechnicData,
  ...educationData
];

const DISTRICTS = ['All', ...new Set(ALL_COLLEGES.map(c => c.district))].sort();
const TYPES = ['All', ...new Set(ALL_COLLEGES.map(c => c.type))].sort();
const CATEGORIES = ['All', ...new Set(ALL_COLLEGES.map(c => c.category))].sort();

/* ── Custom Dropdown Component ── */
function CustomDropdown({ options, value, onChange, placeholder, icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectedLabel = options.find(o => o.value === value)?.label || placeholder;

  return (
    <div className="colleges__custom__dropdown" ref={ref}>
      <button
        type="button"
        className={`colleges__dropdown__trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="colleges__dd__left">
          {icon && <i className={icon}></i>}
          <span>{selectedLabel}</span>
        </div>
        <svg className={`colleges__dd__arrow ${isOpen ? 'rotated' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="colleges__dropdown__menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            {options.map(opt => (
              <li
                key={opt.value}
                className={`colleges__dropdown__item ${value === opt.value ? 'active' : ''}`}
                onClick={() => { onChange(opt.value); setIsOpen(false); }}
              >
                <span>{opt.label}</span>
                {value === opt.value && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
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

export default function Colleges() {
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('All');
  const [type, setType] = useState('All');
  const [category, setCategory] = useState('All');
  const [displayLimit, setDisplayLimit] = useState(12);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'map'

  // Reset limit when filters change
  useEffect(() => {
    setDisplayLimit(12);
  }, [search, district, type, category]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filtered = useMemo(() => {
    let list = [...ALL_COLLEGES];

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

    // Category Filter
    if (category !== 'All') {
      list = list.filter(c => c.category === category);
    }

    // Default sorting by Rank (assuming rank 1 is highest/best)
    list.sort((a, b) => (a.rank || 999) - (b.rank || 999));

    return list;
  }, [search, district, type, category]);

  const visibleColleges = useMemo(() => {
    return filtered.slice(0, displayLimit);
  }, [filtered, displayLimit]);

  const topRankedCount = ALL_COLLEGES.filter(c => c.naac === 'A++' || c.naac === 'A+' || c.naac === 'A').length;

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
              <p>Explore {ALL_COLLEGES.length}+ leading universities and colleges across Tamil Nadu. Find the perfect campus for your future.</p>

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
                  <span className="colleges__hero__stat__num">{ALL_COLLEGES.length}+</span>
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
                    <strong>All Colleges</strong>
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
              Showing <strong>{viewMode === 'list' ? visibleColleges.length : filtered.length}</strong> of {filtered.length} colleges
            </div>
            <div className="colleges__toolbar__right">
              <div className="colleges__filter__group">
                <label>Category</label>
                <CustomDropdown
                  options={CATEGORIES.map(c => ({ value: c, label: c === 'All' ? 'All Categories' : c }))}
                  value={category}
                  onChange={setCategory}
                  placeholder="Category"
                  icon="fa-solid fa-layer-group"
                />
              </div>
              <div className="colleges__filter__group">
                <label>District</label>
                <CustomDropdown
                  options={DISTRICTS.map(d => ({ value: d, label: d === 'All' ? 'All Districts' : d }))}
                  value={district}
                  onChange={setDistrict}
                  placeholder="District"
                  icon="fa-solid fa-map-location-dot"
                />
              </div>
              <div className="colleges__filter__group">
                <label>Institution Type</label>
                <CustomDropdown
                  options={TYPES.map(t => ({ value: t, label: t === 'All' ? 'All Types' : t }))}
                  value={type}
                  onChange={setType}
                  placeholder="Institution Type"
                  icon="fa-solid fa-building"
                />
              </div>
              <div className="colleges__view__toggle">
                <button
                  className={`colleges__view__btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  title="List View"
                >
                  <i className="fa-solid fa-table-cells"></i>
                </button>
                <button
                  className={`colleges__view__btn ${viewMode === 'map' ? 'active' : ''}`}
                  onClick={() => setViewMode('map')}
                  title="Map View"
                >
                  <i className="fa-solid fa-map-location-dot"></i>
                </button>
              </div>
            </div>
          </div>

          {/* ── Grid View ── */}
          {viewMode === 'list' && (
            <>
              <div className="colleges__grid">
                <AnimatePresence mode="popLayout">
                  {visibleColleges.map((college, idx) => (
                    <motion.div
                      key={college.id}
                      className="colleges__card"
                      initial={{ opacity: 0, y: 20, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.5) }}
                      layout
                    >
                      {/* Main Card Link - wraps content only */}
                      <Link to={`/colleges/${college.id}`} className="colleges__card__body">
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
                              <span className="colleges__card__stat__value">
                                {college.campus && (college.campus.toLowerCase().includes('acre') || college.campus.toLowerCase().includes('sq') || college.campus.toLowerCase().includes('part of')) 
                                  ? college.campus 
                                  : 'N/A'}
                              </span>
                            </div>
                            <div className="colleges__card__stat">
                              <span className="colleges__card__stat__label">Intake Cap</span>
                              <span className="colleges__card__stat__value">{college.totalIntake}</span>
                            </div>
                          </div>
                        </div>
                      </Link>

                      {/* Footer - dedicated buttons */}
                      <div className="colleges__card__footer">
                        <Link to={`/colleges/${college.id}`} className="colleges__card__btn colleges__card__btn--details">
                          Details <i className="fa-solid fa-circle-info"></i>
                        </Link>
                        {college.website && (
                          <a 
                            href={college.website} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="colleges__card__btn colleges__card__btn--web"
                          >
                            Website <i className="fa-solid fa-arrow-up-right-from-square"></i>
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* ── Load More ── */}
              {displayLimit < filtered.length && (
                <div className="colleges__loadmore">
                  <button 
                    className="colleges__loadmore__btn"
                    onClick={() => setDisplayLimit(prev => prev + 12)}
                  >
                    <span>Load More Colleges</span>
                    <i className="fa-solid fa-chevron-down"></i>
                  </button>
                </div>
              )}
            </>
          )}

          {/* ── Map View ── */}
          {viewMode === 'map' && (
            <motion.div
              className="colleges__map__wrapper"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MapContainer
                center={TN_CENTER}
                zoom={TN_DEFAULT_ZOOM}
                className="colleges__leaflet__map"
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {filtered.map(college => {
                  const coords = getDistrictCoords(college.district);
                  // Add slight random offset to avoid marker overlap in same district
                  const offset = [((college.id * 7) % 100 - 50) * 0.002, ((college.id * 13) % 100 - 50) * 0.002];
                  return (
                    <Marker key={college.id} position={[coords[0] + offset[0], coords[1] + offset[1]]}>
                      <Popup className="colleges__map__popup">
                        <div className="colleges__popup__content">
                          <strong>{college.name}</strong>
                          <span className="colleges__popup__district">
                            <i className="fa-solid fa-location-dot"></i> {college.district}
                          </span>
                          <div className="colleges__popup__meta">
                            {college.naac && college.naac !== 'N/A' && (
                              <span className="colleges__popup__badge">NAAC {college.naac}</span>
                            )}
                            <span className="colleges__popup__badge colleges__popup__badge--cat">{college.category}</span>
                          </div>
                          <Link to={`/colleges/${college.id}`} className="colleges__popup__link">
                            View Details <i className="fa-solid fa-arrow-right"></i>
                          </Link>
                        </div>
                      </Popup>
                    </Marker>
                  );
                })}
              </MapContainer>
              <div className="colleges__map__info">
                <i className="fa-solid fa-circle-info"></i>
                Showing {filtered.length} colleges on the map. Click a marker to see details.
              </div>
            </motion.div>
          )}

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
