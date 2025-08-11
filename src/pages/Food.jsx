import { useEffect, useState, useRef } from "react";
import { fetchFoodPosts, addToFavorites } from "../services/api";
import { useAuth } from "../firebase/useAuth";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import '../css/food.css';

function Food() {
  const [foodPosts, setFoodPosts] = useState([]);
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const loginCloseRef = useRef(null);

  useEffect(() => {
    async function loadFood() {
      const posts = await fetchFoodPosts();
      setFoodPosts(posts);
    }
    loadFood();
  }, []);

  useEffect(() => {
    if (!user) {
      setFavorites([]);
      return;
    }
    async function loadFavorites() {
      try {
        const res = await fetch(
          `http://localhost:1337/api/favorites?filters[firebaseUid][$eq]=${user.uid}&populate=*`
        );
        const data = await res.json();
        setFavorites(data.data);
      } catch (err) {
        console.error("Error loading favorites:", err);
      }
    }
    loadFavorites();
  }, [user]);

  useEffect(() => {
    document.body.style.overflow = showLoginModal ? "hidden" : "auto";
    if (showLoginModal && loginCloseRef.current) loginCloseRef.current.focus();
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLoginModal]);

  const isFavorited = (postId) => {
    return favorites.some(fav => fav.posts.some(post => post.id === postId));
  };

  const handleAddToFavorites = async (postId) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    try {
      await addToFavorites(user.uid, postId);
      // Refresh favorites after adding
      const res = await fetch(
        `http://localhost:1337/api/favorites?filters[firebaseUid][$eq]=${user.uid}&populate=*`
      );
      const data = await res.json();
      setFavorites(data.data);
      toast.success(" Added to favorites!", { autoClose: 2000 });
    } catch (error) {
      console.error("Error adding to favorites:", error);
      toast.error("⚠️ Failed to add favorite.", { autoClose: 3000 });
    }
  };

  return (
    <div className="food-container">
      <h1 className="food-title">Food Finds</h1>
      {foodPosts.length === 0 ? (
        <p>No food blogs found.</p>
      ) : (
        <div className="foodpost-container">
          {foodPosts.map((post) => {
            const favorited = isFavorited(post.id);

            return (
              <div key={post.id} className="foodpost-detail">
                {post.image && (
                  <img src={post.image} alt={post.title} className="foodpost-img" />
                )}
                <button
                  className="btn-fave"
                  onClick={() => handleAddToFavorites(post.documentId)}
                  disabled={favorited}
                  style={{ cursor: favorited ? "not-allowed" : "pointer" }}
                  title={favorited ? "Already in favorites" : "Add to favorites"}
                >
                  {favorited ? "❤️ Favorited" : "❤️ Add to Favorites"}
                </button>
                <h2 className="foodpost-title">{post.title}</h2>
                <p className="foodpost-loc">{post.location}</p>
                <p className="foodpost-content">
                  {Array.isArray(post.content)
                    ? post.content[0]?.children[0]?.text?.slice(0, 100) + "..."
                    : ""}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* LOGIN REQUIRED MODAL */}
      {showLoginModal && (
        <div className="food-popup">
          <div className="food-popup1" role="dialog" aria-modal="true" aria-label="Login required">
            <p className="food-popup-message">
              Please log in to add to favorites.
            </p>
            <button
              ref={loginCloseRef}
              className="food-popup-button"
              onClick={() => setShowLoginModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" />
    </div>
  );
}

export default Food;
