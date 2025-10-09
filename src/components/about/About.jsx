import "./About.css";

const About = () => {
  return (
    <section className="about padding" id="about">
      <div className="container">
        <h2 className="title">ABOUT ME</h2>
        <div className="content">
          <div className="about__image">
            <img src="/assets/about-img.webp" alt="about section image" />
          </div>
          <div className="about__info">
            <h4>Full Stack Developer based in Germany  <i className="fa fa-location-dot"></i></h4>
            <p>
              Full Stack Developer from Morocco, currently living in Germany and working as a Software Developer 
              at TU Bergakademie Freiberg. I specialize in building modern web 
              applications using React, Vue.js, TypeScript, and Node.js. My experience spans from creating 
              interactive user interfaces to developing robust backend systems with databases like MySQL and MongoDB.
            </p>
            <p>
              Currently, I'm working on enhancing <a href="https://edrys-labs.github.io/" target="_blank">Edrys-Lite</a>, a peer-to-peer browser application for remote labs, 
              where I implement cutting-edge technologies like WebRTC and WebSocket communication. I also maintain 
              CI/CD pipelines with GitHub Actions and containerize applications using Docker.
            </p>
            <p>
              In addition to optimizing performance and creating seamless user experiences,
              I also enjoy working with colleagues to deliver impactful solutions that 
              prioritize both technical excellence and user satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
