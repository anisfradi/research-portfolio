import React from 'react';
import { FaUsers, FaUserTie, FaHandsHelping, FaHeart } from 'react-icons/fa';

const Position = () => {
  const positions = [
    {
      role: "Master’s Internship (M2)",
      organization: "Université Lumière Lyon 2",
      period: " Present",
      description: " Reduced Spectral Mixture Gaussian Modeling with Automatic Frequency Selection for Pathological Speech Analysis .",
      icon: <FaUserTie />
    },
  
  ];

  return (
    <section id="position" className="section">
      <div className="container">
        <h2 className="section-title">Open Positions </h2>
        <div className="position-grid">
          {positions.map((item, index) => (
            <div key={index} className="position-card slide-in-left">
              <div className="position-icon">
                {item.icon}
              </div>
              <div className="position-content">
                <h3>{item.role}</h3>
                <div className="position-org">{item.organization}</div>
                <div className="position-period">{item.period}</div>
                <p className="position-description">{item.description}</p>
              </div>
            </div>
          ))}
          <div className="projects-note">
          <p>💡 <strong>Note:</strong> Interested candidates are welcome to contact me for further information.</p>
        </div>
        </div>
      </div>

      <style jsx>{`
        .position-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .position-card {
          background: var(--card-bg);
          padding: 2rem;
          border-radius: 15px;
          box-shadow: 0 5px 20px var(--shadow);
          display: flex;
          gap: 1.5rem;
          transition: all 0.3s ease;
          opacity: 0;
          transform: translateX(-50px);
        }

        .position-card.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .position-card:hover {
          transform: translateY(-5px) translateX(0);
          box-shadow: 0 10px 30px var(--shadow);
        }

        .position-icon {
          color: var(--secondary);
          font-size: 2rem;
          flex-shrink: 0;
        }

        .position-content h3 {
          color: var(--primary);
          margin-bottom: 0.5rem;
          font-size: 1.3rem;
        }

        .position-org {
          color: var(--secondary);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .position-period {
          color: var(--text-light);
          font-size: 0.9rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .position-description {
          line-height: 1.6;
          color: var(--text);
        }

        @media (max-width: 768px) {
          .position-grid {
            grid-template-columns: 1fr;
          }

          .position-card {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Position;