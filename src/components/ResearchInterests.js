import React from "react";

const ResearchInterests = () => {
  return (
    <section id="research" className="section" style={{ background: "var(--bg)" }}>
      <div className="container">
        <h2 className="research-title">Research Interests</h2>
 <div className="research-content">
          {/* Texte à gauche */}
          <div className="research-text">
            <p>
              My research focuses on <strong>Shape Analysis, Speech Processing, and Manifold Learning</strong>.
            </p>
            <p>
              Some of my favorite problems include <strong>Bayesian inference</strong> in the context of 2D and 3D Shape Analysis.
            </p>
            <p>
              I also work on <strong>Optimization, Learning, and Prediction</strong> on Matrix Manifolds such as <em>Stiefel</em> and <em>Grassmannian</em>.
            </p>
            <p>
              Additionally, I am interested in reducing the Complexity of <strong>Probabilistic Time-frequency representations</strong>.
            </p>
            <p>
              For more details, please refer to my publications on{" "}
              <a href="https://scholar.google.com/citations?user=Xc5ENcUAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">
                Google Scholar
              </a>
              ,{" "}
              <a href="https://www.researchgate.net/profile/Anis-Fradi" target="_blank" rel="noopener noreferrer">
                ResearchGate
              </a>
              , and{" "}
              <a href="https://orcid.org/0000-0002-4333-2318" target="_blank" rel="noopener noreferrer">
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
 <div className="research-overall-card">
  {/* Card Conferences */}
  <div className="inner-card">
    <h3 className="subsection-title">Conferences</h3>
    <ul>
      <li>CAp, Dijon, France <span className="period">(2025)</span></li>
      <li>JDS, Marseille, France <span className="period">(2025)</span></li>
      <li>EGC, Strasbourg, France <span className="period">(2025)</span></li>
      <li>ECML/PKDD, Vilnius, Lithuania <span className="period">(2024)</span></li>
      <li>JDS, Bordeaux, France <span className="period">(2024)</span></li>
      <li>MLOMA, Clermont-Ferrand, France <span className="period">(2023)</span></li>
      <li>SOICT, Ho Chi Minh, Vietnam<span className="period">(2023)</span></li>
      <li>IAMAHA, Nice, France  <span className="period">(2023)</span></li> 
       <li>PRICAI, Jakarta, Indonesia <span className="period">(2023)</span></li> 
        <li>ECML/PKDD, Turin, Italy  <span className="period">(2023)</span></li> 
         <li>JDS, Nice, France <span className="period">(2020)</span></li> 
          <li>SPIGL, Les Houches, France <span className="period">(2020)</span></li> 
           <li>JDS, Nancy, France <span className="period">(2019)</span></li> 
            <li>JDS, Avignon, France <span className="period">(2017)</span></li> 
      
    </ul>
  </div>

  {/* Card Invited Talks */}
  <div className="inner-card">
    <h3 className="subsection-title">Invited Talks</h3>
    <ul>
      <li>DMD, ERIC, Lyon, France <span className="period">(2025)</span></li>
      <li>DSI, CNRS-LIMOS, Aubière, France <span className="period">(2024)</span></li>
      <li>Miners, CNRS-LIMOS, Aubière, France <span className="period">(2023)</span></li>
      <li>SIC, CNRS-LIMOS, Saint Germain-l’Herm, France <span className="period">(2023)</span></li>
      <li>IMB, Bordeaux, France <span className="period">(2022)</span></li>
      <li>GEOSTAT, Bordeaux, France<span className="period">(2022)</span></li>
      <li>GEOSTAT, Bordeaux, France <span className="period">(2021)</span></li>
      <li>MaPSFA, Sousse, Tunisia <span className="period">(2021)</span></li>
      <li>SPI, Clermont-Ferrand, France  <span className="period">(2020)</span></li>
      <li>SPI, Clermont-Ferrand, France <span className="period">(2019)</span></li>
      <li>SPI, Clermont Ferrand, France <span className="period">(2018)</span></li>




    </ul>
  </div>

  {/* Card Participation */}
  <div className="inner-card">
    <h3 className="subsection-title">Participation in Joint Supervision</h3>
    <ul>
      <li>Marouan Baklouti <span className="period">(Feb 2019 - Jul 2019)</span></li>
      <li>Amal Omrani <span className="period">(Mar 2023 - Oct 2023)</span></li>
      <li>Soumyodeep Mukhopadhyay <span className="period">(Oct 2023 - Jul 2024)</span></li>
    </ul>
  </div>

  {/* Card Collaboration */}
  <div className="inner-card">
    <h3 className="subsection-title">Projects</h3>
    <ul>
      <li>CNRS Phylo-Formes3D</li>
      <li>ANR Voice4PD-MSA</li>
      
    </ul>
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
.period {
  color: var(--secondary); /* couleur spéciale pour la période */
  font-weight: 600;         /* optionnel : pour la mettre en évidence */
}

        .research-text a {
          color: var(--secondary);
          text-decoration: underline;
        }
.research-period {
  display: block;       /* force la ligne séparée */
  color: var(--secondary);
  font-size: 0.9rem;
  margin-top: 0.2rem;   /* un petit espace au-dessus */
}

        .research-images {
          display: flex;
          gap: 1rem;
          align-items: center;
          justify-content: center;
        }

        .research-images img {
          width: 90px;
          height: auto;
          border-radius: 10px;
          object-fit: cover;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: transform 0.3s ease;
        }

        .research-images img:hover {
          transform: scale(1.05);
        }

        @media (max-width: 1024px) {
          .research-top-lists {
            flex-direction: column;
          }
        }

        @media (max-width: 768px) {
          .research-content {
            flex-direction: column;
          }

          .research-images {
            justify-content: space-between;
          }

          .research-images img {
            width: 32%;
          }
        }
         /* Conteneur global des 4 cartes */
.research-overall-card {
  display: grid;
  grid-template-columns: 1fr; /* 1 carte par ligne */
  gap: 1.5rem;
  padding: 2rem;
  background: var(--card-bg, #f5f5f5); /* couleur de fond du grand card */
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
  margin-top: 2rem;
}

/* Sous-cards */
.inner-card {
  background: #ffffff; /* fond blanc pour chaque mini-card */
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.inner-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 25px rgba(0,0,0,0.15);
}

/* Titres des sous-cards */
.subsection-title {
  color: var(--secondary, #2c3e50);
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

/* Liste dans les sous-cards */
.inner-card ul {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-top: 0.5rem;
}

/* Style pour la période/année */
.period {
  color: var(--secondary, #ff6b6b);
  font-weight: 500;
  margin-left: 0.3rem;
}

/* Responsive pour mobiles : garde une seule colonne, padding plus petit */
@media (max-width: 768px) {
  .research-overall-card {
    padding: 1rem;
  }
}



      `}</style>
    </section>
  );
};

export default ResearchInterests;
