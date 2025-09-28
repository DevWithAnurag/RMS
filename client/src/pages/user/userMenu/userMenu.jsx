import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../../context/CartContext";
import "./UserMenu.css";

const UserMenu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // State for search input
  const { addToCart } = useContext(CartContext);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewUser, setReviewUser] = useState(localStorage.getItem('username'));
  const [message, setMessage] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false); // State for controlling modal visibility
  const [selectedItemId, setSelectedItemId] = useState(null); // State for storing the item ID to which the review is being added
  const [selectedItemReviews, setSelectedItemReviews] = useState([]); // State to store reviews for the selected item

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/menu");
        setMenuItems(res.data);
      } catch (error) {
        console.error("Error fetching menu:", error);
      }
    };
    fetchMenu();
    renderStars();
  }, []);

  const handleAddToCart = (item) => {
    if (!addToCart) {
      console.error("addToCart is not defined");
      return;
    }
    addToCart(item);
    alert(`${item.name} added to cart`);
  };

  const handleReviewSubmit = async () => {
    try {
      // Submit the review to the server
      await axios.post(`http://localhost:5000/api/menu/${selectedItemId}/review`, {
        user: reviewUser,
        rating: reviewRating,
        comment: reviewComment,
      });

      // Update reviews state with the new review
      const updatedItem = menuItems.find(item => item._id === selectedItemId);
      updatedItem.reviews.push({
        user: reviewUser,
        rating: reviewRating,
        comment: reviewComment,
      });
      setMenuItems([...menuItems]);  // Trigger re-render to reflect updated reviews

      // Reset review state
      setReviewComment("");
      setReviewRating(5);
      setIsReviewModalOpen(false); // Close the modal after submission
      setMessage("Review submitted successfully!");
    } catch (error) {
      console.error("Error submitting review:", error);
      setMessage("Failed to submit review");
    }
  };

  // Calculate average rating
  const calculateAverageRating = (reviews) => {
    if (reviews.length === 0) return 0;
    const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (totalRating / reviews.length).toFixed(1);
  };

  // Filter menu items based on search query
  const filteredMenu = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Open modal to add review for the selected item
  const openReviewModal = (itemId, reviews) => {
    setSelectedItemId(itemId);
    setSelectedItemReviews(reviews); // Store reviews for the selected item in state
    setIsReviewModalOpen(true);
  };

  // Close review modal
  const closeReviewModal = () => {
    setIsReviewModalOpen(false);
    setReviewComment("");
    setReviewRating(5);
  };

  // Function to render star rating
  const renderStars = (rating) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? "filled-star" : "empty-star"}>
          &#9733;
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="UserMenu">
      <div className="header">
        <div className="heading">
          <h1>All Products</h1>
        </div>

        <div className="search-bar">
          <img src="src\assets\search.png" alt="Search Here" width={"20px"} />
          <input
            type="text"
            placeholder="Search for a product"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery("")}>
              ✖
            </button>
          )}
        </div>
      </div>

      <div className="UserMenu-con">
        {filteredMenu.length > 0 ? (
          filteredMenu.map((item) => {
            const averageRating = calculateAverageRating(item.reviews || []);
            return (
              <div key={item._id} className="userMenu-item">
                {/* Display Average Rating as stars on top-left */}
                <div className="avg-rating">
                  {renderStars(averageRating)}
                </div>

                <div className="img">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "311px",
                      height: "203px",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div className="menu-card-con">
                  <h3>Product Name: {item.name}</h3>
                  <div className="des">
                    <p>Description: {item.description}</p>
                  </div>
                  <div className="priceAndCat">
                    <p>
                      <b>Price:</b> ₹ {item.price} /-Only{" "}
                    </p>
                    {item.qty === 0 && <p className="out-of-stock">Out of Stock</p>}
                  </div>
                </div>

                <div className="btn">
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={item.qty === 0}
                  >
                    {item.qty === 0 ? "Unavailable" : "Add to Cart"}
                  </button>
                </div>

                <div className="review-section">
                  <button className="user-btn" onClick={() => openReviewModal(item._id, item.reviews)}>
                    Leave a Review
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p>No matching found...</p>
        )}
      </div>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <div className="review-modal">
          <div className="modal-content">
            <h4>Add Review</h4>
            <textarea
              placeholder="Write your review"
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
            />
            <br />
            <input
              type="number"
              placeholder="Rating (1-5)"
              value={reviewRating}
              onChange={(e) => setReviewRating(e.target.value)}
              min="1"
              max="5"
            />
            <br />
            <div className="user-btn-con">
              <button className="user-btn" onClick={handleReviewSubmit}>Submit Review</button>
              <button className="user-btn" onClick={closeReviewModal}>Cancel</button>
            </div>

            {/* Display Reviews inside the modal */}
            {selectedItemReviews && selectedItemReviews.length > 0 && (
              <div className="modal-reviews">
                <h4>Current Reviews</h4>
                {selectedItemReviews.map((rev, index) => (
                  <div key={index} className="single-review">
                    <p>
                      <strong>{rev.user}</strong>: {rev.comment}
                    </p>
                    <p>Rating: {rev.rating} ⭐</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
