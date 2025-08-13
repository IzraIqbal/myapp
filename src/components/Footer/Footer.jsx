import React from "react";
import "./Footer.css";
import { footer } from "../../assets/assets";
import { footer_logo } from "../../assets/assets";
import { food_list } from "../../assets/assets";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="scooter-animation">
        <img src={footer} alt="delivery scooter" />
      </div>
      <div className="footer-info">
        <div className="footer-1">
          <img className="footer-logo" src={footer_logo} alt="" />
        </div>
        <div>
          <h5>Order Now</h5>
          {[...new Set(food_list.map((item) => item.category))].map(
            (category, index) => (
              <p key={index}>{category}</p>
            )
          )}
        </div>
        <div>
          <h5>About</h5>
          <p>About Us</p>
          <p>Feedback</p>
          <p>Hotline</p>
        </div>
        <div>
          <h5>Privacy Policy</h5>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>
        <div>
          <h5>My Foodie</h5>
          <p>Sign In /Register</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
