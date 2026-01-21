import React from "react";
import ResearchInterests from "./ResearchInterests";
import Projects from "./Projects";

const ResearchAndProjects = () => {
  return (
    <section id="research-projects" className="section" style={{ background: "var(--bg)" }}>
      <div className="container">
        <h2 className="section-title">Research </h2>

        {/* Partie Research */}
        <ResearchInterests />

        {/* Séparateur */}
        {/* <hr style={{ margin: "4rem 0", opacity: 0.1 }} /> */}

        {/* Partie Publications / Projects */}
        <Projects />
      </div>
    </section>
  );

};

export default ResearchAndProjects;
