import React from 'react';
import { FaUniversity, FaCalendar, FaAward } from 'react-icons/fa';

const Experiencee = () => {
  return (
    <section id="experiencee" className="section" style={{background: '#f8f9fa'}}>
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div className="education-timeline">
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-header">
                <FaUniversity className="timeline-icon" />
                <h3>Laboratory of Computer Science, Systems Modeling, and Optimization (LIMOS), University of Clermont Auvergne</h3>
                <span className="timeline-date">
                  <FaCalendar /> From January 2023 to August 2024
                </span>
              </div>
              <p className="timeline-subtitle">Postdoctoral Researcher</p>
             
              <p className="timeline-description">
                Conducted research within the SIC Axis, focusing on advanced topics in computer science, optimization, and manifold learning.
                </p>  
            </div>
          </div>
<div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-header">
                <FaUniversity className="timeline-icon" />
                <h3>French Institute for Research in Computer Science and Automation (INRIA), University of Bordeaux</h3>
                <span className="timeline-date">
                  <FaCalendar /> November 2021 – December 2022
                </span>
              </div>
              <p className="timeline-subtitle">Postdoctoral Researcher</p>
              
              <p className="timeline-description">
                Collaborated with the GEOSTAT team on research projects in statistical modeling and applied computer science.
                </p>  
            </div>
          </div>
<div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-header">
                <FaUniversity className="timeline-icon" />
                <h3>University of Clermont Auvergne</h3>
                <span className="timeline-date">
                  <FaCalendar /> Defended July 7, 2021
                </span>
              </div>
              <p className="timeline-subtitle">PhD Candidate (Applied Mathematics and Computer Science)</p>
              
              <p className="timeline-description">
                Successfully completed doctoral research on advanced topics in applied mathematics and computer science.
                </p>  
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-header">
                <FaUniversity className="timeline-icon" />
                <h3>University of Clermont Auvergne</h3>
                <span className="timeline-date">
                  <FaCalendar /> September 2020 – February 2021 (during PhD)
                </span>
              </div>
              <p className="timeline-subtitle">Temporary Teaching and Research Assistant</p>
             
              <p className="timeline-description">
                Assisted in teaching and research activities in applied mathematics and computer science courses.
                </p>  
            </div>
          </div>


          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-header">
                <FaUniversity className="timeline-icon" />
                <h3>University of Sousse, Tunisia</h3>
                <span className="timeline-date">
                  <FaCalendar /> September 2017 – August 2018
                </span>
              </div>
              <p className="timeline-subtitle">Contractual Lecturer</p>
              
              <p className="timeline-description">
                Delivered lectures and contributed to teaching activities in computer science.
                </p>  
            </div>
          </div>

          
        </div>
      </div>

      <style jsx>{`
        .education-timeline {
          max-width: 800px;
          margin: 0 auto;
        }

        .timeline-item {
          position: relative;
          padding-left: 2rem;
          margin-bottom: 3rem;
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--secondary);
        }

        .timeline-item::after {
          content: '';
          position: absolute;
          left: -6px;
          top: 0;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--secondary);
        }

        .timeline-content {
          background: white;
          padding: 2rem;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .timeline-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }

        .timeline-icon {
          color: var(--secondary);
          font-size: 1.2rem;
        }

        .timeline-header h3 {
          margin: 0;
          color: var(--primary);
        }

        .timeline-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-light);
          font-size: 0.9rem;
        }

        .timeline-subtitle {
          font-weight: bold;
          color: var(--secondary);
          margin-bottom: 0.5rem;
        }

        .timeline-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--light);
          color: var(--primary);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .timeline-description {
          color: var(--text);
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .timeline-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
};

export default Experiencee;