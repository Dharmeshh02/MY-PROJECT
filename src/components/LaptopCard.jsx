import "./LaptopCard.css";
import { useParams, useNavigate } from "react-router-dom";

function LaptopCard({
  product,
  productWithDetails,
  renderStars,
  mySelctedCategory,
  handleProductSingle,
}) {
  const navigate = useNavigate();
  const { categoryName, id: cid } = useParams();

  if (!product) {
    return null;
  }

  if (!mySelctedCategory) {
    return <p>No category selected!</p>;
  }

  const goToDetails = () => {
    if (handleProductSingle) {
      handleProductSingle(product);
    }

    navigate(
      `/laptop-detail/category/${categoryName}/${cid}/product/${product?.productName}/${product?.productId}`
    );
  };

  return (
    <div className="laptop-card">
      <h2 className="laptop-title">{product?.productName}</h2>

      <div className="rating">
        <span className="rating-count">
          ({product?.productRating || 0} reviews)
        </span>
      </div>

      <div className="price-section">
        <span className="price">
          ₹{product?.price || 0}
          <span className="price-currency">.00</span>
        </span>
      </div>

      <button className="details-btn" onClick={goToDetails}>
        View More Details
      </button>
    </div>
  );
}

export default LaptopCard;