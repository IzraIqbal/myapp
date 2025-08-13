import "./FoodItem.css";
import { rating } from "../../assets/assets";
import { add_icon } from "../../assets/assets";
import React, { useContext } from "react";
import { remove_icon } from "../../assets/assets";
import { add_green } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);
  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-img" src={image} alt="" />
        {!cartItems[id] ? (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={add_icon}
            alt=""
          />
        ) : (
          <div className="food-item-counter">
            <img
              className="remove"
              onClick={() => removeFromCart(id)}
              src={remove_icon}
              alt=""
            />
            <p>{cartItems[id]}</p>
            <img
              className="add-green"
              onClick={() => addToCart(id)}
              src={add_green}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <h5>{name}</h5>
          <img src={rating} alt="" />
        </div>
        <p className="food-item-description">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
