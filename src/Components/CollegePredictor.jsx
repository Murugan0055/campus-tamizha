/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import collegeData from '../data/tnCollegeData.json';
import '../assets/css/collegePredictor.css';

// Extract unique fields from all colleges
const ALL_FIELDS = [...new Set(
  collegeData.flatMap(c => Object.keys(c.fields))
)].sort();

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
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectedLabel = options.find(o => o.value === value)?.label || '';

  return (
    <div className="cp__custom__dropdown" ref={ref}>
      <button
        type="button"
        className={`cp__dropdown__trigger ${isOpen ? 'open' : ''} ${error ? 'has-error' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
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
          <motion.ul
            className="cp__dropdown__menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            {options.map(opt => (
              <li
                key={opt.value}
                className={`cp__dropdown__item ${value === opt.value ? 'active' : ''}`}
                onClick={() => { onChange(opt.value); setIsOpen(false); }}
              >
                <span>{opt.label}</span>
                {value === opt.value && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primaryColor)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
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
    field: '',
    community: '',
    cutoff: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!formData.fullName.trim()) e.fullName = 'Full name is required';
    if (!formData.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(formData.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    if (!formData.field) e.field = 'Please select an engineering field';
    if (!formData.community) e.community = 'Please select your community';
    if (!formData.cutoff) e.cutoff = 'Cutoff marks are required';
    else {
      const n = parseFloat(formData.cutoff);
      if (isNaN(n) || n < 0 || n > 200) e.cutoff = 'Enter a valid cutoff (0 – 200)';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Brief animation delay for polish
      await new Promise(r => setTimeout(r, 600));
      const params = new URLSearchParams({
        name: formData.fullName,
        phone: formData.phone,
        field: formData.field,
        community: formData.community,
        cutoff: formData.cutoff,
      });
      navigate(`/college-results?${params.toString()}`);
    }
  };

  const fieldOptions = ALL_FIELDS.map(f => ({ value: f, label: f }));

  // Calculate completion percentage
  const filledFields = Object.values(formData).filter(v => v !== '').length;
  const completionPercent = (filledFields / 5) * 100;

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
              TNEA College Predictor
            </span>
          </div>
          <h2>Discover Your <span className="cp__gradient__text">Perfect College</span></h2>
          <p>Enter your TNEA cutoff marks and let our intelligent predictor match you with the best Tamil Nadu engineering colleges suited to your profile.</p>
        </motion.div>

        {/* ── Stats Bar ── */}
        <motion.div
          className="cp__stats__bar"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <AnimatedStat icon="fa-solid fa-building-columns" number={`${collegeData.length}+`} label="Colleges" />
          <div className="cp__stat__divider"></div>
          <AnimatedStat icon="fa-solid fa-graduation-cap" number={`${ALL_FIELDS.length}+`} label="Branches" />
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
              <div className="cp__form__row">
                {/* Engineering Field */}
                <div className="cp__form__group">
                  <label>Engineering Branch <span className="cp__required">*</span></label>
                  <CustomDropdown
                    options={fieldOptions}
                    value={formData.field}
                    onChange={v => handleChange('field', v)}
                    placeholder="Select your branch"
                    error={errors.field}
                    icon="fa-solid fa-microchip"
                  />
                  {errors.field && <span className="cp__error"><i className="fa-solid fa-triangle-exclamation"></i> {errors.field}</span>}
                </div>

                {/* Community */}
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
            </div>

            {/* ── Row 3: Cutoff ── */}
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
                    Find My Colleges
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
            <span>TNEA Official</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
