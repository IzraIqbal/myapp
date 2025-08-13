import React from "react";
import "./AppDownload.css";
import { playstore } from "../../assets/assets";
import { appstore } from "../../assets/assets";
const AppDownload = () => {
  return (
    <div className="app-download" id="app-download">
      <p>
        For Better Experience Download <br /> Foodie App
      </p>
      <div className="app-download-platforms">
        <img className="playstore" src={playstore} alt="" />
        <img className="appstore" src={appstore} alt="" />
      </div>
    </div>
  );
};

export default AppDownload;
