import React, { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";

import coursesData from "../data/courses";
import collegeData from "../data/tnCollegeData.json";
import examsData from "../data/examsData.json";
import scholarshipsData from "../data/scholarshipsData.json";

const TYPE_CONFIG = {
  course:      { icon: "fa-solid fa-book-open",            color: "#3b82f6" },
  college:     { icon: "fa-solid fa-building-columns",     color: "#10b981" },
  exam:        { icon: "fa-solid fa-file-pen",             color: "#f59e0b" },
  scholarship: { icon: "fa-solid fa-hand-holding-dollar",  color: "#a855f7" },
};

const Hero = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  /* close on outside click */
  useEffect(() => {
    const h = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  /* search */
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const out = [];

    coursesData.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.fullForm.toLowerCase().includes(q))
        out.push({ type: "course", id: c.id, title: c.name, sub: c.fullForm, link: `/courses/${c.id}` });
    });
    collegeData.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || (c.district && c.district.toLowerCase().includes(q)))
        out.push({ type: "college", id: c.id, title: c.name, sub: c.district || "", link: `/colleges` });
    });
    examsData.forEach((e) => {
      if (e.name.toLowerCase().includes(q) || e.fullForm.toLowerCase().includes(q))
        out.push({ type: "exam", id: e.id, title: e.name, sub: e.fullForm, link: `/exams` });
    });
    scholarshipsData.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.provider.toLowerCase().includes(q))
        out.push({ type: "scholarship", id: s.id, title: s.name, sub: s.provider, link: `/scholarships` });
    });

    return out.slice(0, 6);
  }, [query]);

  const showDrop = open && query.trim().length >= 2;

  const go = (r) => { setQuery(""); setOpen(false); setActiveIdx(-1); navigate(r.link); };

  const onKey = (e) => {
    if (!showDrop) return;
    if (e.key === "ArrowDown")  { e.preventDefault(); setActiveIdx((p) => (p < results.length - 1 ? p + 1 : 0)); }
    if (e.key === "ArrowUp")    { e.preventDefault(); setActiveIdx((p) => (p > 0 ? p - 1 : results.length - 1)); }
    if (e.key === "Enter" && activeIdx >= 0 && results[activeIdx]) { e.preventDefault(); go(results[activeIdx]); }
    if (e.key === "Escape") { setOpen(false); inputRef.current?.blur(); }
  };

  useEffect(() => { setActiveIdx(-1); }, [results]);

  return (
    <>
      <div className="herobannerarea herobannerarea__box">
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-xl-8 col-lg-10 col-md-12 col-sm-12 col-12" data-aos="fade-up">
              <div className="herobannerarea__content__wraper text-center mx-auto">
                <div className="herobannerarea__title">
                  <div className="herobannerarea__small__title">
                    <span>Campus Thamizha</span>
                  </div>
                  <div className="herobannerarea__title__heading__2">
                    <h2>Your Trusted Platform for College Admissions</h2>
                  </div>
                </div>

                <div className="herobannerarea__text">
                  <p>
                    Campus Thamizha helps students find the right colleges,
                    courses, and admission opportunities with expert guidance
                    and a smooth application process.
                  </p>
                </div>

                {/* ── Minimal Search ── */}
                <div className="hsearch" ref={boxRef}>
                  <div className={`hsearch__bar ${open ? "hsearch__bar--open" : ""}`}>
                    <svg className="hsearch__lens" width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                      ref={inputRef}
                      className="hsearch__input"
                      type="text"
                      placeholder="Search colleges, courses, exams, scholarships…"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onFocus={() => setOpen(true)}
                      onKeyDown={onKey}
                      autoComplete="off"
                    />
                    {query && (
                      <button className="hsearch__clear" onClick={() => { setQuery(""); inputRef.current?.focus(); }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                      </button>
                    )}
                  </div>

                  {showDrop && (
                    <div className="hsearch__drop">
                      {results.length > 0 ? (
                        <ul className="hsearch__list">
                          {results.map((r, i) => {
                            const cfg = TYPE_CONFIG[r.type];
                            return (
                              <li
                                key={`${r.type}-${r.id}`}
                                className={`hsearch__item ${activeIdx === i ? "hsearch__item--active" : ""}`}
                                onClick={() => go(r)}
                                onMouseEnter={() => setActiveIdx(i)}
                              >
                                <span className="hsearch__dot" style={{ background: cfg.color }}>
                                  <i className={cfg.icon}></i>
                                </span>
                                <span className="hsearch__txt">
                                  <strong>{r.title}</strong>
                                  <small>{r.sub}</small>
                                </span>
                                <span className="hsearch__tag" style={{ color: cfg.color, background: `${cfg.color}10` }}>
                                  {r.type}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <div className="hsearch__empty">
                          No results for "<strong>{query}</strong>"
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="hreobannerarea__button justify-content-center">
                  <Link className="herobannerarea__button__1" to="/apply">
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="herobannerarea__icon">
          <img loading="lazy" className="hero__icon__1" src="/images/register__2.png" alt="photo" />
          <img loading="lazy" className="hero__icon__2" src="/images/herobanner__6.png" alt="photo" />
          <img loading="lazy" className="hero__icon__3" src="/images/herobanner__7.png" alt="photo" />
          <img loading="lazy" className="hero__icon__4" src="/images/herobanner__7.png" alt="photo" />
        </div>
      </div>
    </>
  );
};

export default Hero;
