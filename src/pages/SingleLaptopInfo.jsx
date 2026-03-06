import React from "react";
import "./SingleLaptopInfo.css";
import { toast } from 'react-toastify';

function SingleLaptopInfo({ product, addToWishlist, removeFromWishlist, wishlist = [],handleProductSingle }) {
  console.log(product)
   const isWishlisted = wishlist.find((item) => item.productId === product.productId);

  const handleAddToWishlist = () => {
    addToWishlist(product);
    toast.success(`${product.productName} has been added to your wishlist!`);
  };

  const handleRemoveFromWishlist = () => {
    removeFromWishlist(product.productId);
    toast.error(`${product.productName} has been removed from your wishlist.`);
  };

  const buttonText = isWishlisted ? "Remove from Wishlist" : "Add to Wishlist";
  const buttonAction = isWishlisted ? handleRemoveFromWishlist : handleAddToWishlist;
  const buttonClass = isWishlisted ? "btn wishlist remove" : "btn wishlist add";
  return (
    <div className="laptop-container">
      <div className="laptop-image">
        <img src={product.productImage} alt={product.productName} />
      </div>
      <div className="laptop-details">
        <h2 className="laptop-title">{product.productName}</h2>
        <p className="laptop-description">{product.productDescription}</p>

        <div className="rating-price">
          <span className="rating">⭐ {product.productRating}</span>
          <span className="price">₹{product.price.toLocaleString()}</span>
        </div>

        <div className="button-group">
          <button className="btn cart">Add to Cart</button>
            <button className={buttonClass} onClick={buttonAction}>
            {buttonText}
          </button>
          <button className="btn buy">Buy Now</button>
        </div>
      </div>
    </div>
  );
}

export default SingleLaptopInfo;
