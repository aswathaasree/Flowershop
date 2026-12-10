
import React, { useState } from "react";
import "./App.css";

function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-brand">
        Bloom <span>&</span> Blossom
      </a>

      <div className="nav-left">
        <a href="#home">Home</a>
        <a href="#shop">Shop</a>
        <a href="#features">Why us</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-right">
        <input
          type="search"
          className="nav-search"
          placeholder="Search flowers..."
          aria-label="Search flowers"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <main className="hero" id="home">
      <div className="hero-content">
        <h1>Bloom &amp; Blossom</h1>
        <p>With you at all your special events</p>
      </div>
    </main>
  );
}

const bouquets = [
  { id: 1, name: "Rose Bouquet", price: 20, image: "/bouquet-1.jpg" },
  { id: 2, name: "Tulip Bouquet", price: 20, image: "/bouquet-2.jpg" },
  { id: 3, name: "Mixed Flowers", price: 20, image: "/bouquet-3.jpg" },
  { id: 4, name: "Pink Bouquet", price: 20, image: "/bouquet-4.jpg" },
  { id: 5, name: "Sunflower Bouquet", price: 20, image: "/bouquet-5.jpg" },
  { id: 6, name: "Luxury Bouquet", price: 20, image: "/bouquet-6.jpg" },
];

function Catalogue({ search }) {
  const filteredBouquets = bouquets.filter((bouquet) =>
    bouquet.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="catalogue" id="shop">
      <div className="catalogue-heading">
        <h2>Our Flower Collection</h2>
        <p>Find the perfect flowers for every special moment.</p>
      </div>

      <div className="bouquet-grid">
        {filteredBouquets.length > 0 ? (
          filteredBouquets.map((bouquet) => (
            <div className="bouquet-card" key={bouquet.id}>
              <img src={bouquet.image} alt={bouquet.name} />
              <h3>{bouquet.name}</h3>
              <p>${bouquet.price}</p>
            </div>
          ))
        ) : (
          <p className="no-results">
            No flowers found. Try another search!
          </p>
        )}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      <div className="feature-item">
        <span>✿</span>
        <h3>Beautiful Bouquets</h3>
      </div>

      <div className="feature-item">
        <span>♡</span>
        <h3>Made with Love</h3>
      </div>

      <div className="feature-item">
        <span>✧</span>
        <h3>Special Moments</h3>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-columns">

        <div className="footer-column">
          <h3>About Us</h3>
          <a href="#home">Our Story</a>
          <a href="#features">Our Promise</a>
          <a href="#contact">Contact Us</a>
        </div>

        <div className="footer-column">
          <h3>Shop Flowers</h3>
          <a href="#shop">All Bouquets</a>
          <a href="#shop">Rose Bouquets</a>
          <a href="#shop">Tulip Bouquets</a>
          <a href="#shop">Special Collections</a>
        </div>

        <div className="footer-column">
          <h3>Work With Us</h3>
          <a href="#contact">Careers</a>
          <a href="#contact">Partnerships</a>
          <a href="#contact">Collaborations</a>
        </div>

        <div className="footer-column">
          <h3>Help</h3>
          <a href="#contact">Help Centre</a>
          <a href="#contact">Delivery Information</a>
          <a href="#contact">Returns</a>
          <a href="#contact">FAQs</a>
        </div>

        <div className="footer-column social-column">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          </div>
          <p>Stay connected with Bloom &amp; Blossom.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Bloom &amp; Blossom. All rights reserved.</p>
        <div>
          <a href="#contact">Terms &amp; Conditions</a>
          <a href="#contact">Privacy Policy</a>
        </div>
      </div>

    </footer>
  );
}

function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="website">
      <Navbar search={search} setSearch={setSearch} />
      <Hero />
      <Catalogue search={search} />
      <Features />
      <Footer />
    </div>
  );
}

export default App;
