
import { useEffect, useState, useRef } from "react";
import { fetchTravelPosts, addToFavorites, fetchFavoritesByUser } from "../services/api";
import { useAuth } from "../firebase/useAuth";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import '../css/destination.css';

function Places() {
  const [places, setPlaces] = useState([]);
  const { user } = useAuth();

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [addingId, setAddingId] = useState(null); 

  const loginCloseRef = useRef(null);

  useEffect(() => {
    async function loadPlaces() {
      try {
        const travelPosts = await fetchTravelPosts();
        setPlaces(travelPosts || []);
      } catch (err) {
        console.error("Error loading places:", err);
      }
    }
    loadPlaces();
  }, []);

  useEffect(() => {
    if (!user) {
      setFavorites([]);
      return;
    }
    async function loadFavorites() {
      try {
        const favPosts = await fetchFavoritesByUser(user.uid);
        setFavorites(favPosts || []);
      } catch (error) {
        console.error("Error loading favorites:", error);
      }
    }
    loadFavorites();
  }, [user]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        setShowLoginModal(false);
      }
    }
    if (showLoginModal) {
      document.addEventListener("keydown", onKey);
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [showLoginModal]);

  useEffect(() => {
    document.body.style.overflow = showLoginModal ? "hidden" : "auto";
    if (showLoginModal && loginCloseRef.current) loginCloseRef.current.focus();
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLoginModal]);

  const handleAddToFavorites = async (postId) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    try {
      setAddingId(postId);
      await addToFavorites(user.uid, postId);
      toast.success("Added to favorites!", { autoClose: 2000 });

      // refresh favorites
      const favPosts = await fetchFavoritesByUser(user.uid);
      setFavorites(favPosts || []);
    } catch (error) {
      console.error("Error adding to favorites:", error);
      toast.error("⚠️ Could not add to favorites.", { autoClose: 3000 });
    } finally {
      setAddingId(null);
    }
  };

  const isFavorited = (postId) => {
    return favorites.some((fav) => fav.id === postId || fav.documentId === postId);
  };

  return (
    <div className="desti-container">
      <h1 className="desti-title">Travel Destinations</h1>

      {places.length === 0 ? (
        <p>No travel destinations found.</p>
      ) : (
        <div className="destipost-container">
          {places.map((post) => (
            <article key={post.id} className="destipost-detail">
              {post.image && (
                <img src={post.image} alt={post.title} className="destipost-img" />
              )}

              <button
                className="btn-desti"
                onClick={() => handleAddToFavorites(post.documentId)}
                disabled={isFavorited(post.id) || addingId === post.id}
                aria-disabled={isFavorited(post.id) || addingId === post.id}
                title={isFavorited(post.id) ? "Already in favorites" : "Add to favorites"}
              >
                {addingId === post.id ? "Adding..." : (isFavorited(post.id) ? "❤️ Favorited" : "❤️ Add to Favorites")}
              </button>

              <h2 className="destipost-title">{post.title}</h2>
              <p className="destipost-loc">{post.location}</p>
              <p className="destipost-content">
                {Array.isArray(post.content)
                  ? post.content[0]?.children?.[0]?.text?.slice(0, 100) + "..."
                  : (typeof post.content === "string" ? post.content.slice(0, 100) + "..." : "")}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* LOGIN REQUIRED MODAL */}
      {showLoginModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Login required">
          <div className="modal-box">
            <h3>Please log in</h3>
            <p>You must be logged in to add items to favorites.</p>
            <div className="modal-actions">
              <button
                ref={loginCloseRef}
                className="modal-close-btn"
                onClick={() => setShowLoginModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" />
    </div>
  );
}

export default Places;
