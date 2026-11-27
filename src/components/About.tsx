import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-mobile-profile">
        <img
          src={`${import.meta.env.BASE_URL}images/profile-2.jpg`}
          alt="Profile About"
        />
      </div>
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am a 2nd-year Computer Science and Engineering student at Mysuru
          Royal Institute of Technology, deeply passionate about solving complex
          logic problems and building scalable software solutions. Currently, I
          am focused on mastering Data Structures &amp; Algorithms (DSA) and
          developing robust full-stack applications. I love the process of
          turning a blank code editor into a functional application that solves
          real-world issues. I am actively seeking Summer 2027 Software
          Engineering Internship opportunities where I can contribute to a
          fast-paced development team.
        </p>
      </div>
    </div>
  );
};

export default About;
