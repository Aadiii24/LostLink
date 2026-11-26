import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">YOUR CAMPUS LOST & FOUND PLATFORM</p>

          <h1>
            Lost something?
            <br />
            <span>Let's find it together.</span>
          </h1>

          <p className="hero-description">
            LostLink helps students reconnect with their lost belongings
            and return found items to their rightful owners.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/report")}
            >
              Report Lost Item
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/found")}
            >
              Browse Found Items
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <span className="hero-emoji">🎒</span>
            <h3>Lost & Found</h3>
            <p>Things find their way home.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>How LostLink works</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <span>📦</span>
            <h3>Report an Item</h3>
            <p>Report belongings you've lost or found on campus.</p>
          </div>

          <div className="feature-card">
            <span>🔎</span>
            <h3>Search & Discover</h3>
            <p>Browse listings and find items that match yours.</p>
          </div>

          <div className="feature-card">
            <span>🤝</span>
            <h3>Reconnect</h3>
            <p>Help belongings find their way back to their owners.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;