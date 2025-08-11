import heroimage from '../assets/heroimage.png';
import '../css/Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Tasting the world, one journey at a time.</h1>
          <p className="hero-subtitle">
            Discover unique recipes, explore hidden destinations, and experience flavors that tell stories.
          </p>
          <a href="/blog" className="hero-btn">Explore Blogs</a>
        </div>
        <div className="hero-image">
          <img src={heroimage} alt="Sunset at Beach" />
        </div>
      </section>
      
      <section className="section featured">
        <h2>Featured Recipes</h2>
        <div className="card-grid">
          <div className="card">
            <h3>Spicy Garlic Shrimp</h3>
            <p>A burst of flavor in every bite.</p>
          </div>
          <div className="card">
            <h3>Classic Beef Stew</h3>
            <p>Comfort food for the soul.</p>
          </div>
          <div className="card">
            <h3>Mango Sticky Rice</h3>
            <p>Sweet and tropical perfection.</p>
          </div>
        </div>
      </section>

      {/* Travel Highlights */}
      <section className="section travel">
        <h2>Travel Highlights</h2>
        <p>
          From the bustling streets of Bangkok to the serene beaches of Santorini, our journeys are filled with flavors, colors, and stories waiting to be shared.
        </p>
      </section>

      {/* About Section */}
      <section className="section about">
        <h2>Our Mission</h2>
        <p>
          We believe that food is more than just sustenance — it's a universal language that connects people across cultures and borders. Join us as we explore the world one dish at a time.
        </p>
      </section>
    </div>
  );
}

export default Home;
