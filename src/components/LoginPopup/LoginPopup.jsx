import React, { useState } from "react";
import { login_image } from "../../assets/assets";
import "./LoginPopup.css";
const LoginPopup = ({ setShowLogin }) => {
  const [curState, setCurState] = useState("Login");
  return (
    <div className="login-popup">
      <div className="login-popup-image-container">
        <img src={login_image} alt="" />
      </div>
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{curState}</h2>
          <i class="fa-solid fa-xmark" onClick={() => setShowLogin(false)}></i>
        </div>
        <div className="login-popup-inputs">
          {curState === "Login" ? (
            <></>
          ) : (
            <input type="text" placeholder="Enter Your Name" required />
          )}
          <br />

          <input type="email" placeholder="Enter Your Email Address" required />
          <br />
          <input type="password" placeholder="Enter Password" required />
          <br />
        </div>
        <button>{curState === "Sign Up" ? "Create Account" : "Login"}</button>
        <div className="login-popup-conditions">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms ofuse and privacy policy.</p>
        </div>
        {curState === "Login" ? (
          <p className="para">
            Create a new account?
            <span onClick={() => setCurState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p className="para">
            Already have an account?
            <span onClick={() => setCurState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
