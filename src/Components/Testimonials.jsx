import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      name: "Priya Kumar",
      college: "Anna University",
      course: "B.Tech Computer Science",
      quote: "Campus Thamizha guided me through every step of the admission process. Their counseling was invaluable!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
      color: "#6366f1"
    },
    {
      name: "Rahul Sharma",
      college: "IIT Madras",
      course: "M.Tech Artificial Intelligence",
      quote: "Thanks to Campus Thamizha, I got into my dream college. The mentorship program was exceptional.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      color: "#3f2f6c"
    },
    {
      name: "Aishwarya Nair",
      college: "NIT Trichy",
      course: "B.E Electronics",
      quote: "The team helped me navigate the complex admission procedures with ease. Highly recommended!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
      color: "#ef4444"
    },
    {
      name: "Karthik Rajan",
      college: "VIT Chennai",
      course: "B.Tech Mechanical",
      quote: "Professional guidance and constant support made my admission journey smooth and stress-free.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
      color: "#6366f1"
    },
    {
      name: "Sneha Iyer",
      college: "PSG Tech Coimbatore",
      course: "B.E Civil Engineering",
      quote: "Campus Thamizha's expert advice helped me choose the right course and college for my career goals.",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=300&fit=crop",
      color: "#3f2f6c"
    },
    {
      name: "Vijay Krishnan",
      college: "SRM University",
      course: "B.Tech Information Technology",
      quote: "From documentation to final admission, they were with me at every step. Thank you Campus Thamizha!",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop",
      color: "#ef4444"
    }
  ];

  const totalSlides = testimonials.length - 2;

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % totalSlides;
        return nextIndex;
      });
      setTimeout(() => setIsAnimating(false), 600);
    }, 4000);

    return () => clearInterval(timer);
  }, [totalSlides]);



  const goToSlide = (index) => {
    if (!isAnimating && index !== currentIndex) {
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const getVisibleTestimonials = () => {
    return testimonials.slice(currentIndex, currentIndex + 3);
  };

  return (

      <section className="testimonial-section">
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 1 }}>
          <div className="section-heading" style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2>What Our Students Say</h2>
            <p>Real admission success stories from Campus Thamizha students</p>
          </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }} key={currentIndex}>
              {getVisibleTestimonials().map((item, i) => (
                <div key={`${currentIndex}-${i}`}>
                  <div
                    className="testimonial-card"
                    style={{
                      '--card-color': item.color,
                      '--card-color-light': item.color + '88',
                      animationDelay: `${i * 0.1}s`
                    }}
                  >
                    <div className="testimonial-quote-icon">
                      <i className="fa-solid fa-quote-left"></i>
                    </div>
                    
                    <div className="testimonial-quote">
                      <p>{item.quote}</p>
                    </div>
                    
                    <div className="testimonial-student">
                      <div className="testimonial-avatar">
                        <img src={item.avatar} alt={item.name} />
                      </div>
                      <div className="testimonial-details">
                        <h5>{item.name}</h5>
                        <span className="testimonial-college">{item.college}</span>
                        <span className="testimonial-course">{item.course}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          
          <div className="pagination-dots">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <div
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>
  );
};

export default Testimonials;