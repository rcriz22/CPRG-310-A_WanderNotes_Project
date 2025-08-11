import { useEffect, useState } from "react";
import { useAuth } from "../firebase/useAuth";
import { fetchFavoritesByUser } from "../services/api";
import '../css/favorites.css';

function Favorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    async function loadFavorites() {
      if (!user) return;
      const favs = await fetchFavoritesByUser(user.uid);
      setFavorites(favs);
    }
    loadFavorites();
  }, [user]);

  return (
    <div className="fav-container">

      <h1 className="fav-title">My Favorites</h1>

      {!user ? (
        <p>You need to log in to see your favorites.</p>
      ) : favorites.length === 0 ? (

        <p>No favorites saved yet.</p>
      ) : (

        <div className="favpost-container">

          {favorites.map((post) => (

            <div key={post.id} className="favpost-detail">

              {post.image && (
                <img
                  src={`http://localhost:1337${post.image.url}`}
                  alt={post.title}
                  className="favpost-image"
                />
              )}

              <h2 className="favpost-title">{post.title}</h2>
                <p className="favpost-loc">{post.location}</p>
                <p className="favpost-content">
                  {Array.isArray(post.content)
                   ? post.content[0]?.children[0]?.text?.slice(0, 100) + "..."
                    : ""}
                </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
