import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";

const HeroSection = () => {
  return (
    <section className="heroSection" id="heroSection">
      <Navbar />
      <div className="container">
        {/* Left Banner */}
        <div className="banner">
          <div className="largeBox">
            {/* Fade + Slide In */}
            <motion.h1
              className="title"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Delicious
            </motion.h1>
          </div>

          <div className="combined_boxes">
            {/* Zoom-in Image */}
            <motion.div
              className="imageBox"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <img src="./hero1.png" alt="hero" />
            </motion.div>

            <div className="textAndLogo">
              <div className="textWithSvg">
                {/* Staggered Text */}
                <motion.h1
                  className="title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  Food
                </motion.h1>

                <motion.h1
                  className="title dishes_title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  Dishes
                </motion.h1>

                {/* Fade in SVG */}
                <motion.img
                  src="./threelines.svg"
                  alt="threelines"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                />
              </div>

              {/* Slow rotation logo */}
              <motion.img
                className="logo"
                src="logo.svg"
                alt="logo"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              />
            </div>
          </div>
        </div>

        {/* Right Banner */}
        <div className="banner">
          {/* Floating Image */}
          <motion.div
            className="imageBox"
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <img src="hero2.png" alt="hero" />
          </motion.div>

          <motion.h1
            className="title dishes_title"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Dishes
          </motion.h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
