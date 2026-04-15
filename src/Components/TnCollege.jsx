import React from 'react';

const TnColleges = () => {
  const colleges = [
    {
      name: "IIT Madras",
      location: "Chennai",
      type: "Technology",
      image: "https://joyofgiving.alumni.iitm.ac.in/data/gjafprojects/1738672644_1509430807cover.jpg",
      courses: "100+ Programs",
      established: "1959",
      rating: 4.8,
      website: "https://www.iitm.ac.in/"
    },
    {
      name: "NIT Trichy",
      location: "Tiruchirappalli",
      type: "Engineering",
      image: "https://www.nitt.edu/home/Library-2019.JPG",
      courses: "90+ Programs",
      established: "1964",
      rating: 4.7,
      website: "https://www.nitt.edu/"
    },
    {
      name: "Anna University",
      location: "Chennai",
      type: "Engineering",
      image: "https://media.licdn.com/dms/image/v2/D5622AQG4DxIxTspX-A/feedshare-shrink_800/B56ZQW.NXFGQAg-/0/1735552194806?e=2147483647&v=beta&t=xO5Jm-mFb7yKCpYWbtiPgZZIS-TsaRCKytT3l3Jt3JM",
      courses: "150+ Programs",
      established: "1978",
      rating: 4.5,
      website: "https://www.annauniv.edu/"
    },
    {
      name: "Madras Medical College",
      location: "Chennai",
      type: "Medical",
      image: "https://i3c-medical-colleges-assets.blr1.digitaloceanspaces.com/2020/05/01/12eeebe3086e4a3eb3d4fcb892eed05f.jpg",
      courses: "25+ Programs",
      established: "1835",
      rating: 4.7,
      website: "https://tnmgrmu.ac.in/medical-colleges/govt-madras-medical-college-chennai"
    },
    {
      name: "PSG College of Technology",
      location: "Coimbatore",
      type: "Engineering",
      image: "https://www.agarum.com//photos/1/1/3/171/c/l/79c9e7edac12a85a81ce8bf4869f98ff.jpg",
      courses: "80+ Programs",
      established: "1951",
      rating: 4.6,
      website: "https://www.psgtech.edu/"
    }
  ];


  return (
    <>
      {/* Colleges Grid Section */}
      <div className="gridarea gridarea__2">
        <div className="container">
          <div className="row grid__row">
            <div className="col-xl-5 col-lg-5 col-md-12 col-sm-12" data-aos="fade-up">
              <div className="section__title__2">
                <div className="section__title__button">
                  <div className="default__small__button">Top Colleges</div>
                </div>
                <div className="section__title__heading__2 section__title__heading__3 heading__fontsize__2">
                  <h2>Tamil Nadu's Premier Colleges</h2>
                </div>
              </div>
            </div>

            <div className="col-xl-7 col-lg-7 col-md-12 col-sm-12" data-aos="fade-up">
              <div className="gridfilter_nav grid__filter__2 gridFilter">
                <button className="active">All Colleges</button>
                <button>Engineering</button>
                <button>Medical</button>
                <button>Technology</button>
              </div>
            </div>
          </div>

          <div className="row grid" data-aos="fade-up">
            {colleges.map((college, index) => (
              <div key={index} className="col-xl-4 col-lg-4 col-md-6 col-sm-6 col-12 grid-item">
                <div className="gridarea__wraper">
                  <div className="gridarea__img">
                    <a href={college.website} target="_blank" rel="noopener noreferrer">
                      <img loading="lazy" src={college.image} alt={college.name} />
                    </a>
                    <div className="gridarea__small__button">
                      <div className="grid__badge">{college.type}</div>
                    </div>
                    {/* <div className="gridarea__small__icon">
                      <a href="#"><i className="fa-regular fa-heart"></i></a>
                    </div> */}
                  </div>
                  <div className="gridarea__content">
                    <div className="gridarea__list">
                      <ul>
                        <li>
                          <i className="fa-solid fa-book"></i> {college.courses}
                        </li>
                        <li>
                          <i className="fa-solid fa-location-dot"></i> {college.location}
                        </li>
                      </ul>
                    </div>
                    <div className="gridarea__heading">
                      <h3>
                        <a href={college.website} target="_blank" rel="noopener noreferrer">
                          {college.name}
                        </a>
                      </h3>
                    </div>
                    <div className="gridarea__price">
                      Est. {college.established}
                    </div>
                    <div className="gridarea__bottom">
                      <div className="gridarea__small__content">
                        <a href={college.website} target="_blank" rel="noopener noreferrer">
                          <h6>Visit Website</h6>
                        </a>
                      </div>
                      <div className="gridarea__star">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className="fa-solid fa-star"></i>
                        ))}
                        <span>({college.rating})</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </>
  );
};

export default TnColleges;