import React from "react";
// import { Link } from "react-router-dom";
import { Link } from "react-scroll";
import { HiOutlineArrowRight } from "react-icons/hi";
// import "./About.css"; // make sure to include the updated CSS I gave earlier

const About = () => {
  return (
    <section className="about-feasto" id="about">
      <div className="about-container">
        {/* Left Card - Text Content */}
        <div className="about-card">
          <div className="about-title">ABOUT US</div>
          <div className="about-badge">
            The only thing we're serious about is food 🍽️
          </div>
          <h2 className="about-lead">
            Welcome to <span className="feasto-strong">Feasto</span>— your happy
            place for all things yummy.
          </h2>
          <p className="about-body">
            At Feasto, we believe great food brings people together. We don’t
            just cook — we create mood-boosting bites and platefuls of joy.
            Everything is made with fresh ingredients, a splash of creativity,
            and a generous sprinkle of love. Whether it’s cheesy comfort, a
            healthy pick-me-up, or something delightfully adventurous, Feasto
            has your back. Grab a plate, bring good vibes, and let’s turn every
            meal into a mini party!
          </p>
          <div className="about-cta">
            <Link
              to={"menu"}
              spy={true}
              smooth={true}
              duration={500}
              style={{ cursor: "pointer" }}
              className="pill"
            >
              Explore Menu{" "}
              <HiOutlineArrowRight
                style={{ verticalAlign: "middle", marginLeft: "4px" }}
              />
            </Link>
          </div>
        </div>

        {/* Right Card - Image */}
        <div
          className="about-card"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src="about.png"
            alt="about"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "12px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default About;
