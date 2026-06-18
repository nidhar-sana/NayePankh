import React, { useContext, useState } from "react";
import ToggleButton from "./ToggleButton";
import { ThemeContext } from "./Context";

const Component = () => {
  return (
    <div>
      <div className="header">
        <h2>NayePankh Foundation</h2>
        <div>About</div>
        <div>Project</div>
        <div>Contact</div>
        <div>
          <ToggleButton />
        </div>
      </div>
      <div className="container">
        <div className="hero"></div>
        <div className="About-us">
          <h2>About As</h2>
          <p>
            Empowering lives, inspiring change, and strengthening
            communities—NayePankh Foundation works to turn dreams into
            opportunities and challenges into possibilities.
          </p>
        </div>
        <div className="our-project"></div>
        <div className="contact-us">
          <h2>Contact-Us</h2>
          <p>
            Email: contact@nayepankh.com <br />
            Phone : +91-8318500748
          </p>
        </div>
        <div className="footer">
          <h4>Connect with us:</h4>
          <a
            href="http://www.instagram.com/nayepankhfoundation"
            target="_blank"
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a href="http://www.facebook.com/nayepankhfoundation" target="_blank">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="http://www.twitter.com/nayepankh" target="_blank">
            <i className="bi bi-twitter"></i>
          </a>

          <p>@ 2026 NayePankh Foundations. All righits reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Component;
