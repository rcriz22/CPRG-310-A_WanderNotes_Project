import { useEffect, useState, useRef } from "react";
import { fetchPosts, addToFavorites } from "../services/api";
import { useAuth } from "../firebase/useAuth";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import '../css/blog.css';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const loginCloseRef = useRef(null);

  useEffect(() => {
    async function loadPosts() {
      const data = await fetchPosts();
      setPosts(data);
    }
    loadPosts();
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

  const handleAddToFavorites = async (postId) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    try {
      await addToFavorites(user.uid, postId);
      const res = await fetch(
        `http://localhost:1337/api/favorites?filters[firebaseUid][$eq]=${user.uid}&populate=*`
      );
      const data = await res.json();
      setFavorites(data.data);
      toast.success("Added to favorites!", { autoClose: 2000 });
    } catch (err) {
      console.error("Error adding to favorites:", err);
      toast.error("⚠️ Failed to add favorite.", { autoClose: 3000 });
    }
  };

  const isFavorited = (postId) => {
    return favorites.some(fav => fav.posts.some(post => post.id === postId));
  };

  return (
    <div>
      <h1 className="blogpage-title">Latest Blog Posts</h1>
      {posts.length === 0 ? (
        <p>No blog posts found.</p>
      ) : (
        posts.map((post) => {
          const id = post.id || post.documentId;
          const favorited = isFavorited(id);

          return (
            <div key={post.documentId} className="blog-container">
              {post.image && (
                <img src={post.image} alt={post.title} className="blog-image" />
              )}

              <button
                className="btn-favorites"
                onClick={() => handleAddToFavorites(post.documentId)}
                disabled={favorited}
                style={{ cursor: favorited ? "not-allowed" : "pointer" }}
                title={favorited ? "Already in favorites" : "Add to favorites"}
              >
                {favorited ? "❤️ Favorited" : "❤️ Add to Favorites"}
              </button>

              <Link to={`/posts/${post.documentId}`}>
                <h3 className="blogpost-title">{post.title}</h3>
              </Link>

              <p className="blog-details">
                {post.type} | {post.location} |{" "}
                {new Date(post.publishedAt).toLocaleDateString()}
              </p>
              <p className="blog-content">
                {post.content?.[0]?.children?.[0]?.text.slice(0, 150) || "No preview available"}...
              </p>
            </div>
          );
        })
      )}

      {/* LOGIN REQUIRED MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50" role="dialog" aria-modal="true" aria-label="Login required">
          <div className="bg-white p-6 rounded shadow-lg text-center max-w-sm">
            <p className="mb-4 text-lg font-semibold">
              Please log in to add to favorites.
            </p>
            <button
              ref={loginCloseRef}
              className="bg-blue-500 text-white px-4 py-2 rounded"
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
