
import React from "react";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <a href="#home">Home</a>
        <a href="#shop">Shop</a>
      </div>

      <div className="nav-offer">
        Exciting Offers Available!!
      </div>

      <div className="nav-right">
        <a href="#signup">Signup</a>
        <a href="#login">Login</a>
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

function App() {
  return (
    <div className="website">
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
