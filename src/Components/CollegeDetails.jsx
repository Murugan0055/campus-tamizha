/* eslint-disable no-unused-vars */
import React, { useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import collegesData from '../data/tnCollegeData.json';
import medicalData from '../data/medicalCollegesData.json';
import artsScienceData from '../data/artsScienceCollegesData.json';
import managementData from '../data/managementCollegesData.json';
import lawData from '../data/lawCollegesData.json';
import agricultureData from '../data/agricultureCollegesData.json';
import architectureData from '../data/architectureCollegesData.json';
import polytechnicData from '../data/polytechnicCollegesData.json';
import educationData from '../data/educationCollegesData.json';
import '../assets/css/collegeDetails.css';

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

/* Category icon mapping */
const CATEGORY_ICONS = {
  'Engineering': 'fa-solid fa-microchip',
  'Medical': 'fa-solid fa-stethoscope',
  'Arts & Science': 'fa-solid fa-palette',
  'Management': 'fa-solid fa-chart-line',
  'Law': 'fa-solid fa-scale-balanced',
  'Agriculture': 'fa-solid fa-seedling',
  'Architecture': 'fa-solid fa-compass-drafting',
  'Polytechnic': 'fa-solid fa-gears',
  'Education': 'fa-solid fa-chalkboard-user',
};

/* Facility icon mapping */
const FACILITY_ICONS = {
  'Library': 'fa-solid fa-book',
  'WiFi Campus': 'fa-solid fa-wifi',
  'Transport': 'fa-solid fa-bus',
  'Cafeteria': 'fa-solid fa-utensils',
  'Auditorium': 'fa-solid fa-building-columns',
  'Gym': 'fa-solid fa-dumbbell',
  'Sports Complex': 'fa-solid fa-futbol',
  'Medical Center': 'fa-solid fa-kit-medical',
  'Boys Hostel': 'fa-solid fa-bed',
  'Girls Hostel': 'fa-solid fa-bed',
  'Hostels': 'fa-solid fa-bed',
  'Hostel': 'fa-solid fa-bed',
  'Research Center': 'fa-solid fa-flask',
  'Research Lab': 'fa-solid fa-flask',
  'Labs': 'fa-solid fa-flask',
  'Simulation Lab': 'fa-solid fa-vr-cardboard',
  'Simulation Center': 'fa-solid fa-vr-cardboard',
};

export default function CollegeDetails() {
  const { collegeId } = useParams();
  const navigate = useNavigate();

  const college = useMemo(() => {
    return ALL_COLLEGES.find(c => String(c.id) === String(collegeId));
  }, [collegeId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [collegeId]);

  if (!college) {
    return (
      <div className="cld__not__found">
        <div className="container">
          <i className="fa-solid fa-building-circle-xmark"></i>
          <h2>College Not Found</h2>
          <p>The college you're looking for doesn't exist or has been removed.</p>
          <Link to="/colleges" className="cld__back__btn">
            <i className="fa-solid fa-arrow-left"></i> Back to Colleges
          </Link>
        </div>
      </div>
    );
  }

  const categoryIcon = CATEGORY_ICONS[college.category] || 'fa-solid fa-building-columns';

  /* Courses & cutoffs from `fields` */
  const courses = college.fields ? Object.entries(college.fields) : [];

  /* Similar colleges: same category + same district, excluding current */
  const similar = ALL_COLLEGES
    .filter(c => String(c.id) !== String(college.id) && (c.category === college.category || c.district === college.district))
    .slice(0, 4);

  /* Map embed URL */
  const mapQuery = encodeURIComponent(`${college.name}, ${college.district}, Tamil Nadu`);
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${getMapBbox(college.district)}&layer=mapnik&marker=${getMapMarker(college.district)}`;

  return (
    <div className="cld__page">
      {/* ── BG ── */}
      <div className="cld__bg">
        <div className="cld__bg__circle cld__bg__circle--1"></div>
        <div className="cld__bg__circle cld__bg__circle--2"></div>
      </div>

      {/* ── Hero ── */}
      <section className="cld__hero">
        <div className="container">
          <motion.div
            className="cld__hero__inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Breadcrumb */}
            <div className="cld__breadcrumb">
              <Link to="/">Home</Link>
              <i className="fa-solid fa-chevron-right"></i>
              <Link to="/colleges">Colleges</Link>
              <i className="fa-solid fa-chevron-right"></i>
              <span>{college.name}</span>
            </div>

            <div className="cld__hero__row">
              <div className="cld__hero__left">
                <div className="cld__hero__icon">
                  <i className={categoryIcon}></i>
                </div>
                <div>
                  <div className="cld__hero__badges">
                    <span className="cld__category__badge">{college.category}</span>
                    <span className="cld__type__badge">{college.type}</span>
                    {college.naac && college.naac !== 'N/A' && college.naac !== 'Not Accredited' && (
                      <span className="cld__naac__badge">
                        <i className="fa-solid fa-award"></i> NAAC {college.naac}
                      </span>
                    )}
                  </div>
                  <h1>{college.name}</h1>
                  <div className="cld__hero__location">
                    <i className="fa-solid fa-location-dot"></i>
                    {college.district}, {college.state || 'Tamil Nadu'}
                    {college.affiliation && <> · {college.affiliation}</>}
                  </div>
                </div>
              </div>
              <button className="cld__back__link" onClick={() => navigate('/colleges')}>
                <i className="fa-solid fa-arrow-left"></i> All Colleges
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container">
        <div className="cld__layout">

          {/* ── Main Content ── */}
          <div className="cld__content">

            {/* Quick Stats */}
            <motion.div
              className="cld__stats__grid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="cld__stat__card">
                <div className="cld__stat__icon"><i className="fa-solid fa-calendar-check"></i></div>
                <div className="cld__stat__info">
                  <span className="cld__stat__label">Established</span>
                  <span className="cld__stat__value">{college.established || 'N/A'}</span>
                </div>
              </div>
              <div className="cld__stat__card">
                <div className="cld__stat__icon"><i className="fa-solid fa-ranking-star"></i></div>
                <div className="cld__stat__info">
                  <span className="cld__stat__label">NIRF Rank</span>
                  <span className="cld__stat__value">{college.nirf || 'N/A'}</span>
                </div>
              </div>
              <div className="cld__stat__card">
                <div className="cld__stat__icon"><i className="fa-solid fa-map"></i></div>
                <div className="cld__stat__info">
                  <span className="cld__stat__label">Campus</span>
                  <span className="cld__stat__value">{college.campus || 'N/A'}</span>
                </div>
              </div>
              <div className="cld__stat__card">
                <div className="cld__stat__icon"><i className="fa-solid fa-users"></i></div>
                <div className="cld__stat__info">
                  <span className="cld__stat__label">Total Intake</span>
                  <span className="cld__stat__value">{college.totalIntake || 'N/A'}</span>
                </div>
              </div>
            </motion.div>

            {/* About */}
            {college.notes && (
              <motion.div
                className="cld__section__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="cld__section__header">
                  <i className="fa-solid fa-circle-info"></i>
                  <h2>About {college.name}</h2>
                </div>
                <p className="cld__description">{college.notes}</p>
              </motion.div>
            )}

            {/* Courses & Cutoffs */}
            {courses.length > 0 && (
              <motion.div
                className="cld__section__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="cld__section__header">
                  <i className="fa-solid fa-book-open"></i>
                  <h2>Courses & Cutoffs</h2>
                </div>
                <div className="cld__table__wrap">
                  <table className="cld__table">
                    <thead>
                      <tr>
                        <th>Course / Branch</th>
                        {renderCutoffHeaders(courses[0])}
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map(([courseName, cutoffs]) => (
                        <tr key={courseName}>
                          <td className="cld__table__course">{courseName}</td>
                          {renderCutoffCells(cutoffs)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Placement Stats */}
            {college.placements && (
              <motion.div
                className="cld__section__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="cld__section__header">
                  <i className="fa-solid fa-chart-line"></i>
                  <h2>Placement Statistics</h2>
                </div>
                <div className="cld__placement__grid">
                  <div className="cld__placement__card">
                    <span className="cld__placement__value">{college.placements.averagePackage}</span>
                    <span className="cld__placement__label">Average Package</span>
                  </div>
                  <div className="cld__placement__card">
                    <span className="cld__placement__value">{college.placements.highestPackage}</span>
                    <span className="cld__placement__label">Highest Package</span>
                  </div>
                  <div className="cld__placement__card">
                    <span className="cld__placement__value">{college.placements.placementPercentage}</span>
                    <span className="cld__placement__label">Placement Rate</span>
                  </div>
                </div>
                {college.placements.topRecruiters && (
                  <>
                    <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--blackColor)', marginBottom: '12px' }}>Top Recruiters</h4>
                    <div className="cld__tag__grid">
                      {college.placements.topRecruiters.map((r, i) => (
                        <span key={i} className="cld__recruiter__badge">
                          <i className="fa-solid fa-briefcase"></i> {r}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {/* Fee Structure */}
            {college.fees && (
              <motion.div
                className="cld__section__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="cld__section__header">
                  <i className="fa-solid fa-indian-rupee-sign"></i>
                  <h2>Fee Structure</h2>
                </div>
                <div className="cld__two__col">
                  <div className="cld__info__block">
                    <div className="cld__info__block__icon">
                      <i className="fa-solid fa-landmark"></i>
                    </div>
                    <h4>Government Quota</h4>
                    <p className="cld__fee__amount">{college.fees.governmentQuota || 'N/A'}</p>
                  </div>
                  <div className="cld__info__block">
                    <div className="cld__info__block__icon">
                      <i className="fa-solid fa-building"></i>
                    </div>
                    <h4>Management Quota</h4>
                    <p className="cld__fee__amount">{college.fees.managementQuota || 'N/A'}</p>
                  </div>
                </div>
                {college.fees.hostelFees && (
                  <div style={{ marginTop: '16px', padding: '16px 20px', background: 'rgba(95, 45, 237, 0.03)', borderRadius: '14px', border: '1px solid rgba(95, 45, 237, 0.06)' }}>
                    <span style={{ fontSize: '13px', color: 'var(--contentColor)', fontWeight: 600 }}>
                      <i className="fa-solid fa-bed" style={{ color: 'var(--primaryColor)', marginRight: '8px' }}></i>
                      Hostel Fees:
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--blackColor)', marginLeft: '10px' }}>
                      {college.fees.hostelFees}
                    </span>
                  </div>
                )}
              </motion.div>
            )}

            {/* Facilities */}
            {college.facilities && college.facilities.length > 0 && (
              <motion.div
                className="cld__section__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="cld__section__header">
                  <i className="fa-solid fa-building-shield"></i>
                  <h2>Campus Facilities</h2>
                </div>
                <div className="cld__tag__grid">
                  {college.facilities.map((f, i) => (
                    <span key={i} className="cld__tag">
                      <i className={FACILITY_ICONS[f] || 'fa-solid fa-check'}></i> {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Map */}
            <motion.div
              className="cld__section__card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cld__section__header">
                <i className="fa-solid fa-map-location-dot"></i>
                <h2>Location</h2>
              </div>
              <div className="cld__map__container">
                <iframe
                  title={`Map of ${college.name}`}
                  src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>

            {/* CTA Banner */}
            <motion.div
              className="cld__cta__banner"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="cld__cta__content">
                <h3>Interested in {college.name}?</h3>
                <p>Start your application today and take the first step toward your dream career.</p>
              </div>
              <Link to="/apply" className="cld__cta__btn">
                <i className="fa-solid fa-paper-plane"></i>
                Apply Now
              </Link>
            </motion.div>

          </div>

          {/* ── Sidebar ── */}
          <aside className="cld__sidebar">
            {/* Quick Info */}
            <div className="cld__sidebar__card">
              <h4>Quick Info</h4>
              <div className="cld__quick__row">
                <span className="cld__quick__label"><i className="fa-solid fa-calendar-check"></i> Established</span>
                <span className="cld__quick__value">{college.established || 'N/A'}</span>
              </div>
              <div className="cld__quick__row">
                <span className="cld__quick__label"><i className="fa-solid fa-building"></i> Type</span>
                <span className="cld__quick__value">{college.type}</span>
              </div>
              <div className="cld__quick__row">
                <span className="cld__quick__label"><i className="fa-solid fa-award"></i> NAAC</span>
                <span className="cld__quick__value">{college.naac || 'N/A'}</span>
              </div>
              <div className="cld__quick__row">
                <span className="cld__quick__label"><i className="fa-solid fa-ranking-star"></i> NIRF</span>
                <span className="cld__quick__value">{college.nirf || 'N/A'}</span>
              </div>
              <div className="cld__quick__row">
                <span className="cld__quick__label"><i className="fa-solid fa-book-open"></i> Courses</span>
                <span className="cld__quick__value">{courses.length}</span>
              </div>
              <div className="cld__quick__row">
                <span className="cld__quick__label"><i className="fa-solid fa-users"></i> Intake</span>
                <span className="cld__quick__value">{college.totalIntake || 'N/A'}</span>
              </div>
              <Link to="/apply" className="cld__sidebar__apply">
                Apply Now <i className="fa-solid fa-arrow-right"></i>
              </Link>
              {college.website && (
                <a href={college.website} target="_blank" rel="noopener noreferrer" className="cld__sidebar__website">
                  <i className="fa-solid fa-globe"></i> Visit Website
                </a>
              )}
            </div>

            {/* Similar Colleges */}
            {similar.length > 0 && (
              <div className="cld__sidebar__card">
                <h4>Similar Colleges</h4>
                <div className="cld__similar__list">
                  {similar.map(sc => (
                    <Link key={sc.id} to={`/colleges/${sc.id}`} className="cld__similar__item">
                      <div className="cld__similar__icon">
                        <i className={CATEGORY_ICONS[sc.category] || 'fa-solid fa-building-columns'}></i>
                      </div>
                      <div>
                        <strong>{sc.name}</strong>
                        <span>{sc.district} · {sc.type}</span>
                      </div>
                      <i className="fa-solid fa-chevron-right cld__similar__arrow"></i>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>

        </div>
      </div>
    </div>
  );
}

/* ── Helper: render cutoff table headers ── */
function renderCutoffHeaders([, cutoffs]) {
  if (!cutoffs || typeof cutoffs !== 'object') return <th>Cutoff</th>;
  return Object.keys(cutoffs).map(key => (
    <th key={key}>{key}</th>
  ));
}

/* ── Helper: render cutoff table cells ── */
function renderCutoffCells(cutoffs) {
  if (!cutoffs || typeof cutoffs !== 'object') return <td>N/A</td>;
  return Object.values(cutoffs).map((val, i) => (
    <td key={i} style={{ fontWeight: 600 }}>{val}</td>
  ));
}

/* ── Helper: simple bbox for OSM embed (unused, using Google Maps instead) ── */
function getMapBbox() { return ''; }
function getMapMarker() { return ''; }
