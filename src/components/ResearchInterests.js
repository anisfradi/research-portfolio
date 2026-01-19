import React from "react";

const ResearchInterests = () => {
  return (
    <section id="research" className="section" style={{ background: "var(--bg)" }}>
      <div className="container">
        <h2 className="section-title">Research Interests</h2>
        <div className="research-content">
          {/* Texte à gauche */}
          <div className="research-text">
            <p>My research focuses on <strong>Shape Analysis, Speech Processing, and Manifold Learning</strong>.</p>
            <p>Some of my favorite problems include <strong>Bayesian inference</strong> in the context of 2D and 3D Shape Analysis.</p>
            <p>I also work on <strong>Optimization, Learning, and Prediction</strong> on Matrix Manifolds such as <em>Stiefel</em> and <em>Grassmannian</em>.</p>
            <p>Additionally, I am interested in reducing the Complexity of <strong>Probabilistic Time-frequency representations</strong>.</p>
            <p>
  For more details, please refer to my publications on{" "}
  <a
    href="https://scholar.google.com/citations?user=Xc5ENcUAAAAJ&hl=en"
    target="_blank"
    rel="noopener noreferrer"
  >
    Google Scholar
  </a>
  ,{" "}
  <a
    href="https://www.researchgate.net/profile/Anis-Fradi"
    target="_blank"
    rel="noopener noreferrer"
  >
    ResearchGate
  </a>
  , and{" "}
  <a
    href="https://orcid.org/0000-0002-4333-2318"
    target="_blank"
    rel="noopener noreferrer"
  >
    ORCID
  </a>.
</p>

          </div>

          {/* Images à droite */}
         <div className="research-images">
  <img src={`${process.env.PUBLIC_URL}/1.png`} alt="Research 1" />
  <img src={`${process.env.PUBLIC_URL}/2.png`} alt="Research 2" />
  <img src={`${process.env.PUBLIC_URL}/3.png`} alt="Research 3" />
</div>

        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .research-content {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
          margin-top: 2rem;
        }

        .research-text {
          flex: 1;
          color: var(--text);
          line-height: 1.6;
        }

        .research-text a {
          color: var(--secondary);
          text-decoration: underline;
        }

        .research-images {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: center;
}

.research-images img {
  width: 90px;        /* taille réduite */
  height: auto;
  border-radius: 10px;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.research-images img:hover {
  transform: scale(1.05);
}


        @media (max-width: 768px) {
          .research-content {
            flex-direction: column;
          }

          .research-images {
            flex-direction: row;
            justify-content: space-between;
          }

          .research-images img {
            width: 32%;
          }
        }
      `}</style>
    </section>
  );
};

export default ResearchInterests;
