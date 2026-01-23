import axios from "axios";
import React, { useState, useEffect } from 'react';

const BOARDS = [
  "State Board (Tamil Nadu)",
  "CBSE",
  "ICSE",
  "NIOS",
  "Other"
];

const DEGREES = [
  "B.E./B.Tech",
  "M.E./M.Tech",
  "B.Sc",
  "M.Sc",
  "B.Com",
  "M.Com",
  "BA",
  "MA"
];

const STREAMS = {
  "B.E./B.Tech": [
    "Computer Science Engineering",
    "Electronics and Communication Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Electrical and Electronics Engineering",
    "Information Technology"
  ],
  "M.E./M.Tech": [
    "Computer Science Engineering",
    "VLSI Design",
    "Structural Engineering",
    "Power Systems",
    "Embedded Systems"
  ],
  "B.Sc": [
    "Computer Science",
    "Physics",
    "Chemistry",
    "Mathematics",
    "Biology"
  ],
  "M.Sc": [
    "Computer Science",
    "Physics",
    "Chemistry",
    "Mathematics"
  ],
  "B.Com": [
    "General",
    "Computer Applications",
    "Accounting & Finance"
  ],
  "M.Com": [
    "General",
    "Accounting",
    "Finance"
  ],
  "BA": [
    "English",
    "History",
    "Economics",
    "Political Science"
  ],
  "MA": [
    "English",
    "History",
    "Economics"
  ]
};

export default function CampusThamizhaForm() {
  const [step, setStep] = useState(1);
  const [showCollegeModal, setShowCollegeModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    gender: '',
    city: '',
    dob: '',
    tenth_percentage: '',
    twelfth_percentage: '',
    school_name: '',
    district: '',
    board: '',
    degree: '',
    stream: '',
    colleges: [],
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableStreams, setAvailableStreams] = useState([]);

  // API Integration States
  const [colleges, setColleges] = useState([]);
  const [collegeSearch, setCollegeSearch] = useState('');
  const [isLoadingColleges, setIsLoadingColleges] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [, setTotalPages] = useState(1);
  const [hasMoreColleges, setHasMoreColleges] = useState(false);

  const [cities, setCities] = useState([]);
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const [district, setDistrict] = useState([]);
  const [isLoadingDistrict, setIsLoadingDistrict] = useState(false);
  const [showDistrictDropdown, setShowDistrictDropdown] = useState(false);
  const [districtSearch, setDistrictSearch] = useState('');


  const filteredCities = cities.filter(city =>
    city.toLowerCase().includes(citySearch.toLowerCase())
  );
  const filteredDistrict = district.filter(district =>
    district.toLowerCase().includes(districtSearch.toLowerCase())
  );


  const fetchCities = async () => {
    setIsLoadingCities(true);
    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/cities",
        { country: "India" },
        { headers: { "Content-Type": "application/json" } }
      );

      if (!res.data.error) {
        // Optional: sort alphabetically
        const sortedCities = res.data.data.sort((a, b) =>
          a.localeCompare(b)
        );
        setCities(sortedCities);
      }
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    } finally {
      setIsLoadingCities(false);
    }
  };
  useEffect(() => {
    fetchCities();
  }, []);

  const fetchDistrict = async () => {
    setIsLoadingDistrict(true);
    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/cities",
        { country: "India" },
        { headers: { "Content-Type": "application/json" } }
      );

      if (!res.data.error) {
        // Optional: sort alphabetically
        const sortedCities = res.data.data.sort((a, b) =>
          a.localeCompare(b)
        );
        setDistrict(sortedCities);
      }
    } catch (error) {
      console.error("Failed to fetch District:", error);
    } finally {
      setIsLoadingDistrict(false);
    }
  };
  useEffect(() => {
    fetchDistrict();
  }, []);

  // Fetch colleges from API
  const fetchColleges = async (search = '', page = 1) => {
    setIsLoadingColleges(true);
    try {
      const response = await axios.get('https://campus-tamizha.onrender.com/api/colleges/', {
        params: {
          page: page,
          page_size: 20,
          search: search || undefined,
          active_only: true
        }
      });

      const newColleges = response.data.items.map(college => ({
        id: college.id,
        name: college.name,
        district: college.district_name,
        aishe_code: college.aishe_code
      }));

      if (page === 1) {
        setColleges(newColleges);
      } else {
        setColleges(prev => [...prev, ...newColleges]);
      }

      setTotalPages(response.data.total_pages);
      setHasMoreColleges(page < response.data.total_pages);
      setCurrentPage(page);
    } catch (error) {
      console.error('Error fetching colleges:', error);
      alert('Failed to load colleges. Please try again.');
    } finally {
      setIsLoadingColleges(false);
    }
  };

  // Initial load of colleges when component mounts
  useEffect(() => {
    fetchColleges();
  }, []);

  // Handle college search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchColleges(collegeSearch, 1);
    }, 500);

    return () => clearTimeout(timer);
  }, [collegeSearch]);

  const validateEmail = (email) => {
    return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
  };

  const validateMobile = (mobile) => {
    return /^[6-9]\d{9}$/.test(mobile);
  };

  const validatePercentage = (percentage) => {
    const num = parseFloat(percentage);
    return num > 0 && num <= 100;
  };

  const validateDOB = (dob) => {
    if (!dob) return false;
    const year = new Date(dob).getFullYear();
    return year >= 1000 && year <= 9999;
  };

  const validateStep = () => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email address';
      if (!formData.mobile.trim()) newErrors.mobile = 'Mobile number is required';
      else if (!validateMobile(formData.mobile)) newErrors.mobile = 'Invalid mobile number (10 digits, starts with 6-9)';
      if (!formData.gender) newErrors.gender = 'Gender is required';
      if (!formData.city) newErrors.city = 'City is required';
      if (!formData.dob) newErrors.dob = 'Date of birth is required';
      if (!validateDOB(formData.dob)) newErrors.dob = 'Invalid date of birth (year must be 4 digits)';
    } else if (step === 2) {
      if (!formData.tenth_percentage.trim()) newErrors.tenth_percentage = '10th percentage is required';
      else if (!validatePercentage(formData.tenth_percentage)) newErrors.tenth_percentage = 'Invalid percentage (0-100)';
      if (!formData.twelfth_percentage.trim()) newErrors.twelfth_percentage = '12th percentage is required';
      else if (!validatePercentage(formData.twelfth_percentage)) newErrors.twelfth_percentage = 'Invalid percentage (0-100)';
      if (!formData.school_name.trim()) newErrors.school_name = 'School name is required';
      if (!formData.district) newErrors.district = 'district is required';
      if (!formData.board) newErrors.board = 'Board is required';
    } else if (step === 3) {
      if (!formData.degree) newErrors.degree = 'Degree is required';
      if (!formData.stream) newErrors.stream = 'Stream is required';
      if (formData.colleges.length === 0) newErrors.colleges = 'Select at least one college';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };

      if (field === 'degree') {
        updated.stream = '';
        setAvailableStreams(STREAMS[value] || []);
      }

      return updated;
    });

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleCollegeToggle = (collegeName) => {
    const newColleges = formData.colleges.includes(collegeName)
      ? formData.colleges.filter(c => c !== collegeName)
      : [...formData.colleges, collegeName];

    setFormData({ ...formData, colleges: newColleges });
    if (errors.colleges && newColleges.length > 0) {
      setErrors({ ...errors, colleges: '' });
    }
  };

  const loadMoreColleges = () => {
    if (hasMoreColleges && !isLoadingColleges) {
      fetchColleges(collegeSearch, currentPage + 1);
    }
  };

  const nextStep = () => {
    if (validateStep() && step < 4) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const formatDOB = (isoDate) => {
    if (!isoDate) return "";
    const [year, month, day] = isoDate.split("-");
    return `${day}-${month}-${year}`;
  };


  const handleSubmit = async () => {
    if (isSubmitting) return;
    if (!validateStep()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        city: formData.city,
        dob: formatDOB(formData.dob),
        gender: formData.gender,
        sslc_percentage: parseFloat(formData.tenth_percentage),
        hsc_percentage: parseFloat(formData.twelfth_percentage),
        school_name: formData.school_name,
        district: formData.district,
        board: formData.board,
        college: formData.colleges,
        course: [formData.stream],
        notes: formData.notes || ""
      };

      console.log("Sending payload:", payload);

      const res = await axios.post(
        "https://campus-tamizha.onrender.com/api/applications/",
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json'
          }
        }
      );

      setApplicationId(res.data.id || "Generated");
      setShowSuccess(true);

    } catch (err) {
      console.error("Submission error:", err);
      console.error("Error response:", err.response?.data);

      const errorMsg = err.response?.data?.detail
        ? (Array.isArray(err.response.data.detail)
          ? err.response.data.detail.map(e => `${e.loc?.join('.')}: ${e.msg}`).join('\n')
          : err.response.data.detail)
        : "Submission failed. Please try again.";

      alert(errorMsg);

    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setShowSuccess(false);
    setStep(1);
    setFormData({
      name: '', email: '', mobile: '', gender: '', city: '', dob: '',
      tenth_percentage: '', twelfth_percentage: '', school_name: '', district: '', board: '',
      degree: '', stream: '', colleges: [], notes: ''
    });
    setAvailableStreams([]);
    setCollegeSearch('');
    fetchColleges();
  };

  return (
    <div className="app-container">
      <div className="main-wrapper">
        <div className="header">
          <h1 className="main-title">Campus Thamizha</h1>
          <p className="subtitle">Student Registration Portal</p>
        </div>

        <div className="progress-container">
          <div className="steps">
            {['Personal', 'Academic', 'College', 'Review'].map((label, idx) => (
              <div key={idx} className="step-item">
                <div className={`step-circle ${step > idx + 1 ? 'completed' : step === idx + 1 ? 'active' : 'inactive'}`}>
                  {step > idx + 1 ? '✓' : idx + 1}
                </div>
                <span className={`step-label ${step === idx + 1 ? 'active' : 'inactive'}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(step / 4) * 100}%` }}></div>
          </div>
        </div>

        <div className="form-container">
          <div className="form-content">
            {step === 1 && (
              <div className="form-section">
                <h2 className="section-title">Personal Information</h2>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                  </div>

                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && <p className="error">{errors.email}</p>}
                  </div>

                  <div className="form-group">
                    <label>Mobile Number *</label>
                    <input
                      type="tel"
                      value={formData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      placeholder="9876543210"
                      maxLength="10"
                    />
                    {errors.mobile && <p className="error">{errors.mobile}</p>}
                  </div>

                  <div className="form-group">
                    <label>Gender *</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => handleInputChange('gender', e.target.value)}
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.gender && <p className="error">{errors.gender}</p>}
                  </div>

                  <div className="form-group">
                    <label>City *</label>

                    <div className="college-dropdown-container">
                      <div
                        className="college-dropdown-trigger"
                        onClick={() => setShowCityDropdown(!showCityDropdown)}
                      >
                        <div className="selected-colleges-display">
                          {formData.city ? (
                            <span>{formData.city}</span>
                          ) : (
                            <span className="placeholderr">
                              {isLoadingCities ? "Loading cities..." : "Select city"}
                            </span>
                          )}
                        </div>

                        <svg
                          className={`dropdown-arrow ${showCityDropdown ? 'open' : ''}`}
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="M5 7.5L10 12.5L15 7.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      {/* Dropdown */}
                      {showCityDropdown && (
                        <div className="college-dropdown-modal">
                          <div className="college-search-container">
                            <input
                              type="text"
                              className="college-search-input"
                              placeholder="Search city..."
                              value={citySearch}
                              onChange={(e) => setCitySearch(e.target.value)}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>

                          <div className="college-options-container">
                            {isLoadingCities ? (
                              <div className="college-loading">
                                <div className="spinner"></div>
                                <span>Loading cities...</span>
                              </div>
                            ) : filteredCities.length === 0 ? (
                              <div className="college-no-results">
                                No cities found
                              </div>
                            ) : (
                              filteredCities.map(city => (
                                <div
                                  key={city}
                                  className={`college-option ${formData.city === city ? 'selected' : ''
                                    }`}
                                  onClick={() => {
                                    handleInputChange('city', city);
                                    setShowCityDropdown(false);
                                    setCitySearch('');
                                  }}
                                >
                                  <span className="college-name">{city}</span>

                                  {formData.city === city && (
                                    <svg width="20" height="20" viewBox="0 0 20 20">
                                      <path
                                        d="M16.25 5L7.5 13.75L3.75 10"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  )}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {errors.city && <p className="error">{errors.city}</p>}
                  </div>



                  <div className="form-group">
                    <label>Date of Birth *</label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={(e) => handleInputChange('dob', e.target.value)}
                    />
                    {errors.dob && <p className="error">{errors.dob}</p>}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-section">
                <h2 className="section-title">Academic Information</h2>

                <div className="form-grid">
                  <div className="form-group">
                    <label>10th Percentage *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.tenth_percentage}
                      onChange={(e) => handleInputChange('tenth_percentage', e.target.value)}
                      placeholder="e.g., 85.5"
                    />
                    {errors.tenth_percentage && <p className="error">{errors.tenth_percentage}</p>}
                  </div>

                  <div className="form-group">
                    <label>12th Percentage *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.twelfth_percentage}
                      onChange={(e) => handleInputChange('twelfth_percentage', e.target.value)}
                      placeholder="e.g., 90.0"
                    />
                    {errors.twelfth_percentage && <p className="error">{errors.twelfth_percentage}</p>}
                  </div>

                  <div className="form-group">
                    <label>School Name *</label>
                    <input
                      type="text"
                      value={formData.school_name}
                      onChange={(e) => handleInputChange('school_name', e.target.value)}
                      placeholder="Enter your school name"
                    />
                    {errors.school_name && <p className="error">{errors.school_name}</p>}
                  </div>

                  <div className="form-group">
                    <label>District *</label>

                    <div className="college-dropdown-container">
                      <div
                        className="college-dropdown-trigger"
                        onClick={() => setShowDistrictDropdown(!showDistrictDropdown)}
                      >
                        <div className="selected-colleges-display">
                          {formData.district ? (
                            <span>{formData.district}</span>
                          ) : (
                            <span className="placeholderr">
                              {isLoadingDistrict ? "Loading district..." : "Select district"}
                            </span>
                          )}
                        </div>

                        <svg
                          className={`dropdown-arrow ${showDistrictDropdown ? 'open' : ''}`}
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="M5 7.5L10 12.5L15 7.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      {showDistrictDropdown && (
                        <div className="college-dropdown-modal">
                          <div className="college-search-container">
                            <input
                              type="text"
                              className="college-search-input"
                              placeholder="Search city..."
                              value={districtSearch}
                              onChange={(e) => setDistrictSearch(e.target.value)}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>

                          <div className="college-options-container">
                            {isLoadingDistrict ? (
                              <div className="college-loading">
                                <div className="spinner"></div>
                                <span>Loading district...</span>
                              </div>
                            ) : filteredDistrict.length === 0 ? (
                              <div className="college-no-results">
                                No district found
                              </div>
                            ) : (
                              filteredDistrict.map(district => (
                                <div
                                  key={district}
                                  className={`college-option ${formData.district === district ? 'selected' : ''
                                    }`}
                                  onClick={() => {
                                    handleInputChange('district', district);
                                    setShowDistrictDropdown(false);
                                    setDistrictSearch('');
                                  }}
                                >
                                  <span className="college-name">{district}</span>

                                  {formData.district === district && (
                                    <svg width="20" height="20" viewBox="0 0 20 20">
                                      <path
                                        d="M16.25 5L7.5 13.75L3.75 10"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  )}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {errors.district && <p className="error">{errors.district}</p>}
                  </div>


                  <div className="form-group">
                    <label>Board *</label>

                    <select
                      value={formData.board}
                      onChange={(e) => handleInputChange('board', e.target.value)}
                    >
                      <option value="">Select board</option>
                      {BOARDS.map(board => (
                        <option key={board} value={board}>{board}</option>
                      ))}
                    </select>
                    {errors.board && <p className="error">{errors.board}</p>}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-section">
                <h2 className="section-title">College Information</h2>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Degree *</label>
                    <select
                      value={formData.degree}
                      onChange={(e) => handleInputChange('degree', e.target.value)}
                    >
                      <option value="">Select degree</option>
                      {DEGREES.map(degree => (
                        <option key={degree} value={degree}>{degree}</option>
                      ))}
                    </select>
                    {errors.degree && <p className="error">{errors.degree}</p>}
                  </div>

                  <div className="form-group">
                    <label>Stream *</label>
                    <select
                      value={formData.stream}
                      onChange={(e) => handleInputChange('stream', e.target.value)}
                      disabled={!formData.degree}
                    >
                      <option value="">Select stream</option>
                      {availableStreams.map(stream => (
                        <option key={stream} value={stream}>{stream}</option>
                      ))}
                    </select>
                    {errors.stream && <p className="error">{errors.stream}</p>}
                  </div>
                </div>

                <div className="form-group-full">
                  <label>Select Colleges * (Multiple)</label>
                  <div className="college-dropdown-container">
                    <div
                      className="college-dropdown-trigger"
                      onClick={() => setShowCollegeModal(!showCollegeModal)}
                    >
                      <div className="selected-colleges-display">
                        {formData.colleges.length === 0 ? (
                          <span className="placeholderr">Select colleges...</span>
                        ) : (
                          <div className="selected-tags">
                            {formData.colleges.map(college => (
                              <span key={college} className="selected-tag">
                                {college}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCollegeToggle(college);
                                  }}
                                  className="remove-tag"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <svg
                        className={`dropdown-arrow ${showCollegeModal ? 'open' : ''}`}
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>

                    {showCollegeModal && (
                      <div className="college-dropdown-modal">
                        <div className="college-search-container">
                          <input
                            type="text"
                            className="college-search-input"
                            placeholder="Search colleges by name..."
                            value={collegeSearch}
                            onChange={(e) => setCollegeSearch(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>

                        <div className="college-options-container">
                          {isLoadingColleges && colleges.length === 0 ? (
                            <div className="college-loading">
                              <div className="spinner"></div>
                              <span>Loading colleges...</span>
                            </div>
                          ) : colleges.length === 0 ? (
                            <div className="college-no-results">
                              No colleges found. Try a different search term.
                            </div>
                          ) : (
                            <>
                              {colleges.map(college => (
                                <div
                                  key={college.id}
                                  className={`college-option ${formData.colleges.includes(college.name) ? 'selected' : ''}`}
                                  onClick={() => handleCollegeToggle(college.name)}
                                >
                                  <div className="college-option-content">
                                    <span className="college-name">{college.name}</span>
                                    <span className="college-district">{college.district}</span>
                                  </div>
                                  {formData.colleges.includes(college.name) && (
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                      <path d="M16.25 5L7.5 13.75L3.75 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  )}
                                </div>
                              ))}

                              {hasMoreColleges && (
                                <button
                                  className="load-more-button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    loadMoreColleges();
                                  }}
                                  disabled={isLoadingColleges}
                                >
                                  {isLoadingColleges ? (
                                    <>
                                      <div className="spinner-small"></div>
                                      <span>Loading...</span>
                                    </>
                                  ) : (
                                    'Load More Colleges'
                                  )}
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  {errors.colleges && <p className="error">{errors.colleges}</p>}
                </div>

                <div className="form-group-full">
                  <label>Additional Notes (Optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Add any additional information or special requests..."
                    rows="4"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="form-section">
                <h2 className="section-title">Review Your Information</h2>

                <div className="review-container">
                  <table className="review-table">
                    <tbody>
                      <tr>
                        <td className="review-label">Name</td>
                        <td className="review-value">{formData.name}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Email</td>
                        <td className="review-value">{formData.email}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Mobile</td>
                        <td className="review-value">{formData.mobile}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Gender</td>
                        <td className="review-value" style={{ textTransform: 'capitalize' }}>{formData.gender}</td>
                      </tr>
                      <tr>
                        <td className="review-label">City</td>
                        <td className="review-value">{formData.city}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Date of Birth</td>
                        <td className="review-value">{formData.dob}</td>
                      </tr>
                      <tr>
                        <td className="review-label">10th Percentage</td>
                        <td className="review-value">{formData.tenth_percentage}%</td>
                      </tr>
                      <tr>
                        <td className="review-label">12th Percentage</td>
                        <td className="review-value">{formData.twelfth_percentage}%</td>
                      </tr>
                      <tr>
                        <td className="review-label">School Name</td>
                        <td className="review-value">{formData.school_name}</td>
                      </tr>
                      <tr>
                        <td className="review-label">District</td>
                        <td className="review-value">{formData.district}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Board</td>
                        <td className="review-value">{formData.board}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Degree</td>
                        <td className="review-value">{formData.degree}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Stream</td>
                        <td className="review-value">{formData.stream}</td>
                      </tr>
                      <tr>
                        <td className="review-label">Selected Colleges</td>
                        <td className="review-value">
                          <div className="colleges-tags">
                            {formData.colleges.map(college => (
                              <span key={college} className="college-tag">
                                {college}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                      {formData.notes && (
                        <tr>
                          <td className="review-label">Additional Notes</td>
                          <td className="review-value">{formData.notes}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="button-container">
              <button
                onClick={prevStep}
                disabled={step === 1}
                className={`button ${step === 1 ? 'btn-disabled' : 'btn-prev'}`}
              >
                Previous
              </button>

              {step < 4 ? (
                <button onClick={nextStep} className="button btn-next">
                  Next Step
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`button ${isSubmitting ? 'btn-disabled' : 'btn-submit'}`}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              )}
            </div>
          </div>

          <div className="branding">
            <p className="branding-text">
              Powered by <span className="branding-brand">TROUDZ AI LABS</span>
            </p>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal-contentt">
            <div className="success-icon">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="modal-title">Application Submitted!</h3>
            <p className="modal-text">Your Campus Thamizha application has been successfully submitted.</p>
            <div className="application-id-box">
              <p className="app-id-label">Application ID</p>
              <p className="app-id-value">#{applicationId}</p>
            </div>
            <button onClick={resetForm} className="button btnclose">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}