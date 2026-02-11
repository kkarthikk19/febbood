import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">

      {/* THIRD BACKGROUND LAYER */}
      <div className="about-bg-3"></div>

      {/* CONTENT */}
      <div className="about-box">
        <h2>About Us 🫂</h2>

        <p>
          Blood Donation Portal is an online platform created to connect voluntary
          blood donors with people in need of blood.
          <br /><br />

          Our goal is to make blood donation simple, fast, and accessible to everyone.
          <br /><br />

          Every second, someone needs blood.

          Through our portal, donors can register their details, and administrators
          can manage donor information efficiently to help patients during emergencies.
        </p>

        <h3>🎯 Our Mission</h3>
        <p>
          Our mission is to save lives by building a reliable network of blood donors
          and ensuring timely availability of blood when it is needed the most.
        </p>

        <h3>❤️ Our Values</h3>
        <p>
          • Humanity and Compassion <br />
          • Trust and Transparency <br />
          • Fast Response during Emergencies <br />
          • Community Support
        </p>
       Email: adminblood@gmail.com &nbsp; &nbsp;&nbsp;  Phno:989876754
        <h3>Together, we believe that one drop of blood can save a life.</h3>
      </div>
    </div>
  );
};

export default About;

