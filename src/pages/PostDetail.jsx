import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import '../css/postdetail.css';
import axios from "axios";

function PostDetail() {
  const { documentId } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios
      .get(
        `http://localhost:1337/api/posts?filters[documentId][$eq]=${documentId}&populate=*`
      )
      .then((res) => {
        const data = res.data.data[0];
        if (data) {
          setPost(data);
        } else {
          console.error("Place not found");
        }
      })
      .catch((err) => {
        console.error("Error fetching place detail:", err);
      });
  }, [documentId]);

  if (!post) return <p>Loading...</p>;

  
  const imageUrl = post.image?.url
    ? `http://localhost:1337${post.image.url}`
    : null;
    
  return (
    <div className="postdetail-container">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={post.title}
          className="postdetail-image"
        />
      )}

      <h1 className="postdetail-title">{post.title}</h1>
      <p className="postdetail-tl">{post.type} | {post.location}</p>
      <div className="postdetail-content">
        {post.content &&
          post.content.map((block, i) => (
            <p key={i}>{block.children[0]?.text}</p>
          ))}
      </div>
    </div>
  );
}

export default PostDetail;
