import React from 'react';
import { FaGithub, FaLightbulb,FaCode, FaFlask, FaDatabase, FaMicrochip } from 'react-icons/fa';

const Projects = () => {
  const projects = [
      {
    title: "Decomposed Gaussian processes for efficient regression models with low complexity",
    organization: "Fradi, A. and Samir, C",
    description: "Decomposed Gaussian processes for efficient regression models with low complexity.",
    github: "https://www.mdpi.com/1099-4300/27/4/393", // Lien vers ton GitHub
    demo: "#", // Lien vers une démo si disponible
    icon: <FaLightbulb className="feature-icon" />, // Correctement placé dans une propriété
    featured: true
  },
    {
      title: "A New framework for evaluating the validity and the performance of binary decisions on manifold-valued data",
      description: "Entropy, (2025)",
      organization: "Fradi, A. and Samir, C",
      github: "https://link.springer.com/chapter/10.1007/978-3-031-70341-6_24",
      demo: "#",
      icon: <FaLightbulb className="feature-icon" />,
      featured: true
    },
    {
      title: "A new Bayesian approach to global optimization on parametrized surfaces in R^3",
      description: "European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases (ECML/PKDD), (2024).",
    organization: "Fradi, A., Samir, C., and Adouani, I",
      github: "https://link.springer.com/article/10.1007/s10957-024-02473-8",
      demo: "#",
      icon: <FaLightbulb className="feature-icon" />,
      featured: true
    },
    {
      title: "Reduced-rank spectral mixtures Gaussian processes for probabilistic time-frequency representations",
      description: "Signal Processing, (2024)",
     organization: "Fradi, A. and Daoudi, K",
      github: "https://www.sciencedirect.com/science/article/abs/pii/S0165168423004292",
      demo: "#",
     icon: <FaLightbulb className="feature-icon" />,
      featured: true
    },
    {
      title: "A new framework for classifying probability density functions",
      description: "European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases (ECML/PKDD), (2023)",
      organization: "Fradi, A. and Samir, C",
      github: "https://link.springer.com/chapter/10.1007/978-3-031-43412-9_30",
      demo: "#",
      icon: <FaLightbulb className="feature-icon" />,
      featured: true
    }, 
    {

     title: "“Learning, inference, and prediction on probability density functions with constrained Gaussian processes",
     description: "Information Sciences, (2023).",
     organization: "Tran, T-T., Fradi, A., and Samir, C",
      github: "https://www.sciencedirect.com/science/article/abs/pii/S0020025523006539",
     demo: "https://mehdibenameur.github.io/mehdi-portfolio",
     icon: <FaCode />,
     icon: <FaLightbulb className="feature-icon" />,
     featured: false
}
  ];

  return (
    <section id="projects" className="section" style={{background: 'var(--bg)'}}>
      <div className="container">
        <h2 className="section-title">Projects & Portfolio</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`project-card ${project.featured ? 'featured' : ''} fade-in`}
            >
             
              
              <div className="project-header">
                <div className="project-icon">
                  {project.icon}
                </div>
                <h3>{project.title}</h3>
              </div>
              <div className="leadership-org">{project.organization}</div>
              <p className="project-description">{project.description}</p>
              
             
              
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                   Link
                </a>
                {/* Cache le bouton Demo pour le moment */}
                {/* <a href={project.demo} className="project-link">
                  <FaExternalLinkAlt /> Live Demo
                </a> */}
              </div>
            </div>
          ))}
        </div>
        
      
      </div>

      <style jsx>{`
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* exactement 2 cartes par ligne */
  gap: 1.5rem; /* espace entre les cartes */
  margin-bottom: 3rem;
  padding: 0 1rem;
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr; /* une seule carte par ligne sur mobile */
  }
}

.project-card {
  background: var(--card-bg);
  padding: 1rem; /* plus compact */
  border-radius: 10px;
  box-shadow: 0 3px 10px var(--shadow);
  transition: all 0.3s ease;
  position: relative;
  opacity: 0;
  transform: translateY(20px);
  border: 1px solid transparent;
  width: 100%; /* prend toute la largeur de sa colonne */
}



        .project-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .project-card.featured {
          border: 2px solid var(--secondary);
          background: linear-gradient(135deg, var(--card-bg) 0%, rgba(52, 152, 219, 0.05) 100%);
        }

        .featured-badge {
          position: absolute;
          top: -10px;
          right: 20px;
          background: var(--secondary);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          box-shadow: 0 3px 10px rgba(52, 152, 219, 0.3);
        }

        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px var(--shadow);
        }

        .project-card.featured:hover {
          box-shadow: 0 15px 40px rgba(52, 152, 219, 0.2);
        }

        .project-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .project-icon {
          color: var(--secondary);
          font-size: 1.8rem;
          background: rgba(52, 152, 219, 0.1);
          padding: 0.8rem;
          border-radius: 12px;
        }

        .project-header h3 {
          margin: 0;
          color: var(--primary);
          font-size: 1.4rem;
        }

        .project-description {
          line-height: 1.6;
          margin-bottom: 1.5rem;
          color: var(--text);
          min-height: 80px;
        }

        .project-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tech-tag {
          background: var(--light);
          color: var(--primary);
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid rgba(52, 152, 219, 0.2);
        }

        .project-links {
          display: flex;
          gap: 1rem;
        }

        .project-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 1.2rem;
          background: var(--light);
          color: var(--primary);
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.3s ease;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .project-link:hover {
          background: var(--secondary);
          color: white;
          transform: translateY(-2px);
        }

        .projects-note {
          text-align: center;
          padding: 1.5rem;
          background: var(--card-bg);
          border-radius: 10px;
          border-left: 4px solid var(--secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .projects-note p {
          margin: 0;
          color: var(--text);
          font-size: 0.95rem;
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          
          .project-header {
            flex-direction: column;
            text-align: center;
            gap: 0.5rem;
          }
          
          .project-links {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;