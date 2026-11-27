import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. in Computer Science &amp; Engineering</h4>
                <h5>Mysuru Royal Institute of Technology (MRIT)</h5>
              </div>
              <h3>2025 – Present</h3>
            </div>
            <p>
              Focusing on Data Structures &amp; Algorithms (DSA), Digital Logic
              Design, Object-Oriented Programming, and building end-to-end
              full-stack software projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Web Developer &amp; Project Builder</h4>
                <h5>Independent &amp; Client Web Projects</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Designed, developed, and deployed responsive web applications,
              booking platforms, and real-time tracking solutions using
              React.js, Node.js, JavaScript, and cloud databases.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Hackathon Competitor &amp; Software Engineering Intern Aspirant</h4>
                <h5>MRIOTHON 3.0 &amp; Smart India Hackathon Prep</h5>
              </div>
              <h3>2026 – 2027</h3>
            </div>
            <p>
              Collaborating in fast-paced hackathon sprints to build AI-assisted
              and full-stack prototypes while actively preparing for Summer 2027
              Software Engineering Internships.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
