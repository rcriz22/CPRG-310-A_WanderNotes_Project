
// THIS IS FOR MY BLOG POSTS
export async function fetchPosts() {
  try {
    const res = await fetch("http://localhost:1337/api/posts?populate=*");
    const json = await res.json();

    return json.data.map((item) => {
      return {
        id: item.id,
        documentId: item.documentId,
        title: item.title,
        content: item.content,
        type: item.type,
        location: item.location,
        publishedAt: item.publishedAt,
        image: item.image?.url? `http://localhost:1337${item.image.url}` : null,
      };
    });
  } catch (error) {
    console.error("API error:", error);
    return [];
  }
}

// THIS IS FOR MY DESTINATION PAGE
export async function fetchTravelPosts() {
  try {
    const res = await fetch(`http://localhost:1337/api/posts?filters[type][$eq]=Travel&populate=*`);
    const json = await res.json();

    return json.data.map(item => ({
      id: item.id,
      documentId: item.documentId,
      title: item.title,
      content: item.content,
      location: item.location,
      type: item.type,
      slug: item.slug,
      published: item.published,
      image: item.image?.url ? `http://localhost:1337${item.image.url}` : null
    }));
  } catch (err) {
    console.error("Failed to fetch travel posts:", err);
    return [];
  }
}

// THIS IS FOR MY FOODIE PAGE
export async function fetchFoodPosts() {
  try {
    const res = await fetch(`http://localhost:1337/api/posts?filters[type][$eq]=Food&populate=*`);
    const json = await res.json();
    
    return json.data.map(item => ({
      id: item.id,
      documentId: item.documentId,
      title: item.title,
      content: item.content,
      location: item.location,
      type: item.type,
      slug: item.slug,
      published: item.published,
      image: item.image?.url ? `http://localhost:1337${item.image.url}` : null
    }));
  } catch (err) {
    console.error("Failed to fetch food posts:", err);
    return [];
  }
}

// THIS IS FOR MY FAVORITE PAGE
export async function fetchFavoritesByUser(userId) {
  try {
    const res = await fetch(
      `http://localhost:1337/api/favorites?filters[firebaseUid][$eq]=${userId}&populate=posts.image`
    );
    const json = await res.json();

    console.log("Favorite response:", json);

    if (!json.data) return [];

    // Extract posts and their image URLs
    const posts = json.data.flatMap(fav => {
      return fav.posts.map(post => {
        const imageData = post.image?.data;
        const imageUrl = imageData?.attributes?.url
          ? `http://localhost:1337${imageData.attributes.url}`
          : null;

        return {
          id: post.id,
          title: post.title,
          location: post.location,
          content: post.content,
          documentId: post.documentId,
          image: imageUrl,
        };
      });
    });

    return posts;
  } catch (err) {
    console.error("Failed to fetch favorites:", err);
    return [];
  }
}


// THIS IS FOR MY ADD TO FAVORITE PAGE
  export async function addToFavorites(firebaseUid, documentId) {
  try {
    // Get the post using documentId
    const resPost = await fetch(
      `http://localhost:1337/api/posts?filters[documentId][$eq]=${documentId}`
    );
    const jsonPost = await resPost.json();
    const postId = jsonPost.data[0]?.id;

    if (!postId) {
      // alert("Post not found.");
      return;
    }

    // Check if favorite already exists for this Firebase UID and post
    const resCheck = await fetch(
      `http://localhost:1337/api/favorites?filters[firebaseUid][$eq]=${firebaseUid}&filters[posts][id][$eq]=${postId}`
    );
    const jsonCheck = await resCheck.json();

    if (jsonCheck.data.length > 0) {
      // alert("This post is already in your favorites!");
      return;
    }

    // Add new favorite with firebaseUid as text and posts as relation
    const resAdd = await fetch("http://localhost:1337/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: {
          firebaseUid: firebaseUid,
          posts: [postId],
        },
      }),
    });

    if (!resAdd.ok) {
      throw new Error("Failed to add favorite.");
    }

    // alert("Added to favorites!");
  } catch (err) {
    console.error("Error adding favorite:", err);
    // alert("Something went wrong. Try again later.");
  }
}
