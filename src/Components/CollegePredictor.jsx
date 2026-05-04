/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import collegeData from '../data/tnCollegeData.json';
import medicalData from '../data/medicalCollegesData.json';
import artsScienceData from '../data/artsScienceCollegesData.json';
import managementData from '../data/managementCollegesData.json';
import lawData from '../data/lawCollegesData.json';
import agricultureData from '../data/agricultureCollegesData.json';
import architectureData from '../data/architectureCollegesData.json';
import polytechnicData from '../data/polytechnicCollegesData.json';
import educationData from '../data/educationCollegesData.json';
import '../assets/css/collegePredictor.css';

/* ── Degree Categories Config ── */
const DEGREE_CATEGORIES = [
  { value: 'Engineering', label: 'B.E / B.Tech (Engineering)', icon: 'fa-solid fa-microchip', data: collegeData },
  { value: 'Medical', label: 'MBBS / BDS / Nursing (Medical)', icon: 'fa-solid fa-stethoscope', data: medicalData },
  { value: 'Arts & Science', label: 'B.Sc / B.A / B.Com (Arts & Science)', icon: 'fa-solid fa-book-open', data: artsScienceData },
  { value: 'Law', label: 'LL.B / LL.M (Law)', icon: 'fa-solid fa-gavel', data: lawData },
  { value: 'Agriculture', label: 'B.Sc Agriculture', icon: 'fa-solid fa-seedling', data: agricultureData },
  { value: 'Architecture', label: 'B.Arch / B.Plan (Architecture)', icon: 'fa-solid fa-drafting-compass', data: architectureData },
  { value: 'Polytechnic', label: 'Diploma Programs (Polytechnic)', icon: 'fa-solid fa-tools', data: polytechnicData },
  { value: 'Education', label: 'B.Ed / M.Ed (Education)', icon: 'fa-solid fa-chalkboard-teacher', data: educationData },
  { value: 'Management', label: 'PGPM / PGDM (Management)', icon: 'fa-solid fa-briefcase', data: managementData },
];

const COMMUNITIES = [
  { value: 'OC', label: 'OC (General)' },
  { value: 'BC', label: 'BC (Backward Class)' },
  { value: 'MBC', label: 'MBC (Most Backward Class)' },
  { value: 'SC', label: 'SC (Scheduled Caste)' },
  { value: 'ST', label: 'ST (Scheduled Tribe)' },
];

/* ── Custom Dropdown Component ── */
function CustomDropdown({ options, value, onChange, placeholder, error, icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const ref = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) { setIsOpen(false); setSearchTerm(''); } };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (isOpen && searchRef.current && options.length > 10) {
      searchRef.current.focus();
    }
  }, [isOpen, options.length]);

  const selectedLabel = options.find(o => o.value === value)?.label || '';

  const filteredOptions = searchTerm
    ? options.filter(o => o.label.toLowerCase().includes(searchTerm.toLowerCase()))
    : options;

  return (
    <div className="cp__custom__dropdown" ref={ref}>
      <button
        type="button"
        className={`cp__dropdown__trigger ${isOpen ? 'open' : ''} ${error ? 'has-error' : ''}`}
        onClick={() => { setIsOpen(!isOpen); setSearchTerm(''); }}
      >
        <div className="cp__dd__left">
          {icon && <i className={icon}></i>}
          <span className={selectedLabel ? '' : 'cp__dd__placeholder'}>{selectedLabel || placeholder}</span>
        </div>
        <svg className={`cp__dd__arrow ${isOpen ? 'rotated' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="cp__dropdown__menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            {options.length > 10 && (
              <div className="cp__dropdown__search">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  onClick={e => e.stopPropagation()}
                />
              </div>
            )}
            <ul className="cp__dropdown__list">
              {filteredOptions.map(opt => (
                <li
                  key={opt.value}
                  className={`cp__dropdown__item ${value === opt.value ? 'active' : ''}`}
                  onClick={() => { onChange(opt.value); setIsOpen(false); setSearchTerm(''); }}
                >
                  <span>{opt.label}</span>
                  {value === opt.value && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primaryColor)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </li>
              ))}
              {filteredOptions.length === 0 && (
                <li className="cp__dropdown__empty">No matches found</li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Animated Counter ── */
function AnimatedStat({ icon, number, label }) {
  return (
    <motion.div
      className="cp__stat"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="cp__stat__icon"><i className={icon}></i></div>
      <div className="cp__stat__number">{number}</div>
      <div className="cp__stat__label">{label}</div>
    </motion.div>
  );
}

export default function CollegePredictor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    degree: '',
    field: '',
    community: '',
    cutoff: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if the selected degree is Engineering (has numeric cutoffs)
  const isEngineering = formData.degree === 'Engineering';

  // Get the current category config
  const currentCategory = DEGREE_CATEGORIES.find(d => d.value === formData.degree);

  // Get course/field options dynamically based on selected degree
  const fieldOptions = useMemo(() => {
    if (!currentCategory) return [];
    const allFields = [...new Set(
      currentCategory.data.flatMap(c => Object.keys(c.fields))
    )].sort();
    return allFields.map(f => ({ value: f, label: f }));
  }, [currentCategory]);

  // Total colleges across all categories
  const totalColleges = useMemo(() =>
    DEGREE_CATEGORIES.reduce((sum, cat) => sum + cat.data.length, 0)
  , []);

  const handleChange = (key, value) => {
    setFormData(prev => {
      const updated = { ...prev, [key]: value };
      // Reset dependent fields when degree changes
      if (key === 'degree') {
        updated.field = '';
        if (value !== 'Engineering') {
          updated.community = '';
          updated.cutoff = '';
        }
      }
      return updated;
    });
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!formData.fullName.trim()) e.fullName = 'Full name is required';
    if (!formData.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(formData.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    if (!formData.degree) e.degree = 'Please select a degree category';
    if (!formData.field) e.field = 'Please select a course / branch';

    if (isEngineering) {
      if (!formData.community) e.community = 'Please select your community';
      if (!formData.cutoff) e.cutoff = 'Cutoff marks are required';
      else {
        const n = parseFloat(formData.cutoff);
        if (isNaN(n) || n < 0 || n > 200) e.cutoff = 'Enter a valid cutoff (0 – 200)';
      }
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      await new Promise(r => setTimeout(r, 600));
      const params = new URLSearchParams({
        name: formData.fullName,
        phone: formData.phone,
        degree: formData.degree,
        field: formData.field,
      });
      if (isEngineering) {
        params.set('community', formData.community);
        params.set('cutoff', formData.cutoff);
      }
      navigate(`/college-results?${params.toString()}`);
    }
  };

  // Calculate completion percentage
  const totalRequired = isEngineering ? 6 : 4; // name, phone, degree, field (+community, cutoff for engg)
  const filledFields = [
    formData.fullName,
    formData.phone,
    formData.degree,
    formData.field,
    ...(isEngineering ? [formData.community, formData.cutoff] : []),
  ].filter(v => v !== '').length;
  const completionPercent = (filledFields / totalRequired) * 100;

  return (
    <div className="cp__section" id="college-predictor">

      {/* ── Floating BG Elements ── */}
      <div className="cp__bg__elements">
        <div className="cp__bg__circle cp__bg__circle--1"></div>
        <div className="cp__bg__circle cp__bg__circle--2"></div>
        <div className="cp__bg__circle cp__bg__circle--3"></div>
        <div className="cp__bg__grad"></div>
      </div>

      <div className="container">

        {/* ── Header ── */}
        <motion.div
          className="cp__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="cp__badge__wrapper">
            <span className="cp__badge">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
              College Predictor
            </span>
          </div>
          <h2>Discover Your <span className="cp__gradient__text">Perfect College</span></h2>
          <p>Enter your details and let our intelligent predictor match you with the best Tamil Nadu colleges suited to your profile — across Engineering, Medical, Arts, Law & more.</p>
        </motion.div>

        {/* ── Stats Bar ── */}
        <motion.div
          className="cp__stats__bar"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <AnimatedStat icon="fa-solid fa-building-columns" number={`${totalColleges}+`} label="Colleges" />
          <div className="cp__stat__divider"></div>
          <AnimatedStat icon="fa-solid fa-layer-group" number={`${DEGREE_CATEGORIES.length}`} label="Degree Types" />
          <div className="cp__stat__divider"></div>
          <AnimatedStat icon="fa-solid fa-users" number="5" label="Categories" />
          <div className="cp__stat__divider"></div>
          <AnimatedStat icon="fa-solid fa-clock" number="2025" label="Cutoff Year" />
        </motion.div>

        {/* ── Main Card ── */}
        <motion.div
          className="cp__main__card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Progress Bar */}
          <div className="cp__progress__wrap">
            <div className="cp__progress__header">
              <span className="cp__progress__text">
                <i className="fa-solid fa-circle-check"></i>
                Form Completion
              </span>
              <span className="cp__progress__percent">{Math.round(completionPercent)}%</span>
            </div>
            <div className="cp__progress__track">
              <motion.div
                className="cp__progress__fill"
                initial={{ width: 0 }}
                animate={{ width: `${completionPercent}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>

            {/* ── Row 1: Personal Info ── */}
            <div className="cp__form__section">
              <div className="cp__section__title">
                <i className="fa-solid fa-user"></i>
                <span>Personal Information</span>
              </div>
              <div className="cp__form__row">
                {/* Full Name */}
                <div className="cp__form__group">
                  <label htmlFor="cp-name">Full Name <span className="cp__required">*</span></label>
                  <div className={`cp__input__wrap ${errors.fullName ? 'has-error' : ''} ${formData.fullName ? 'filled' : ''}`}>
                    <i className="fa-solid fa-user cp__input__icon"></i>
                    <input
                      id="cp-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={e => handleChange('fullName', e.target.value)}
                    />
                    {formData.fullName && <i className="fa-solid fa-circle-check cp__input__check"></i>}
                  </div>
                  {errors.fullName && <span className="cp__error"><i className="fa-solid fa-triangle-exclamation"></i> {errors.fullName}</span>}
                </div>

                {/* Phone */}
                <div className="cp__form__group">
                  <label htmlFor="cp-phone">Phone Number <span className="cp__required">*</span></label>
                  <div className={`cp__input__wrap ${errors.phone ? 'has-error' : ''} ${formData.phone.length === 10 ? 'filled' : ''}`}>
                    <i className="fa-solid fa-phone cp__input__icon"></i>
                    <input
                      id="cp-phone"
                      type="tel"
                      placeholder="9876543210"
                      maxLength="10"
                      value={formData.phone}
                      onChange={e => handleChange('phone', e.target.value.replace(/\D/g, ''))}
                    />
                    {formData.phone.length === 10 && <i className="fa-solid fa-circle-check cp__input__check"></i>}
                  </div>
                  {errors.phone && <span className="cp__error"><i className="fa-solid fa-triangle-exclamation"></i> {errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* ── Row 2: Academic Info ── */}
            <div className="cp__form__section">
              <div className="cp__section__title">
                <i className="fa-solid fa-graduation-cap"></i>
                <span>Academic Preferences</span>
              </div>

              {/* Degree Category */}
              <div className="cp__form__row">
                <div className="cp__form__group">
                  <label>Degree Category <span className="cp__required">*</span></label>
                  <CustomDropdown
                    options={DEGREE_CATEGORIES.map(d => ({ value: d.value, label: d.label }))}
                    value={formData.degree}
                    onChange={v => handleChange('degree', v)}
                    placeholder="Select degree type"
                    error={errors.degree}
                    icon={currentCategory?.icon || 'fa-solid fa-graduation-cap'}
                  />
                  {errors.degree && <span className="cp__error"><i className="fa-solid fa-triangle-exclamation"></i> {errors.degree}</span>}
                </div>

                {/* Course / Branch (shown only after degree is selected) */}
                <div className="cp__form__group">
                  <label>{isEngineering ? 'Engineering Branch' : 'Course / Program'} <span className="cp__required">*</span></label>
                  <CustomDropdown
                    options={fieldOptions}
                    value={formData.field}
                    onChange={v => handleChange('field', v)}
                    placeholder={formData.degree ? 'Select your course' : 'Select degree first'}
                    error={errors.field}
                    icon={isEngineering ? 'fa-solid fa-microchip' : 'fa-solid fa-book'}
                  />
                  {errors.field && <span className="cp__error"><i className="fa-solid fa-triangle-exclamation"></i> {errors.field}</span>}
                </div>
              </div>

              {/* Community — Engineering only */}
              {isEngineering && (
                <div className="cp__form__row">
                  <div className="cp__form__group">
                    <label>Community Category <span className="cp__required">*</span></label>
                    <CustomDropdown
                      options={COMMUNITIES}
                      value={formData.community}
                      onChange={v => handleChange('community', v)}
                      placeholder="Select your community"
                      error={errors.community}
                      icon="fa-solid fa-users"
                    />
                    {errors.community && <span className="cp__error"><i className="fa-solid fa-triangle-exclamation"></i> {errors.community}</span>}
                  </div>
                </div>
              )}
            </div>

            {/* ── Row 3: Cutoff — Engineering only ── */}
            {isEngineering && (
              <div className="cp__form__section">
                <div className="cp__section__title">
                  <i className="fa-solid fa-chart-line"></i>
                  <span>Cutoff Details</span>
                </div>
                <div className="cp__form__row cp__row--single">
                  <div className="cp__form__group cp__cutoff__group">
                    <label htmlFor="cp-cutoff">TNEA Cutoff Marks <span className="cp__required">*</span></label>
                    <div className={`cp__input__wrap cp__cutoff__input ${errors.cutoff ? 'has-error' : ''} ${formData.cutoff ? 'filled' : ''}`}>
                      <i className="fa-solid fa-chart-line cp__input__icon"></i>
                      <input
                        id="cp-cutoff"
                        type="number"
                        step="0.5"
                        min="0"
                        max="200"
                        placeholder="Enter your cutoff (0 – 200)"
                        value={formData.cutoff}
                        onChange={e => handleChange('cutoff', e.target.value)}
                      />
                      {formData.cutoff && <span className="cp__cutoff__badge">{formData.cutoff} / 200</span>}
                    </div>
                    {errors.cutoff && <span className="cp__error"><i className="fa-solid fa-triangle-exclamation"></i> {errors.cutoff}</span>}
                    <div className="cp__cutoff__hint">
                      <i className="fa-solid fa-circle-info"></i>
                      Cutoff = Mathematics + Physics/2 + Chemistry/2 (Max: 200)
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Non-Engineering Info Banner ── */}
            {formData.degree && !isEngineering && (
              <motion.div
                className="cp__info__banner"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <i className="fa-solid fa-circle-info"></i>
                <div>
                  <strong>{currentCategory?.label}</strong>
                  <p>We&apos;ll show you all {currentCategory?.data.length} colleges offering {formData.degree} programs in Tamil Nadu with their admission details and cutoff information.</p>
                </div>
              </motion.div>
            )}

            {/* ── Submit ── */}
            <div className="cp__submit__wrapper">
              <motion.button
                type="submit"
                className={`cp__submit__btn ${isSubmitting ? 'loading' : ''}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="cp__spinner"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    {isEngineering ? 'Find My Colleges' : 'Explore Colleges'}
                    <svg className="cp__btn__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </motion.button>
              <p className="cp__submit__hint">We&apos;ll match you with eligible colleges instantly</p>
            </div>

          </form>
        </motion.div>

        {/* ── Trust Badges ── */}
        <motion.div
          className="cp__trust"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="cp__trust__item">
            <i className="fa-solid fa-shield-halved"></i>
            <span>100% Secure</span>
          </div>
          <div className="cp__trust__item">
            <i className="fa-solid fa-bolt"></i>
            <span>Instant Results</span>
          </div>
          <div className="cp__trust__item">
            <i className="fa-solid fa-database"></i>
            <span>Updated Data</span>
          </div>
          <div className="cp__trust__item">
            <i className="fa-solid fa-star"></i>
            <span>Official Data</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
