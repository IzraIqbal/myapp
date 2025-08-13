import React from "react";
import "./Header.css";
import headerImage from "../../assets/food-header.jpg";
const Header = () => {
  return (
    <div className="header">
      <div className="header-container">
        <div className="header-1">
          <h1>Delicious meals delivered to your doorstep</h1>
          <p>
            From comforting classics to gourmet delights — get your<br></br>
            favourite meals delivered hot and fresh, right to your door
          </p>
          <button>Order Now</button>
        </div>
        <div className="header-2">
          <img src={headerImage} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Header;
