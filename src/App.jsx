import React, { useState } from "react";
import {
  Menu, X, Search, ShoppingBag, ArrowRight, Sparkles,
  Shirt, Gem, Footprints, Heart, Instagram, Facebook,
  MapPin, Phone, Clock, ChevronRight
} from "lucide-react";

const categories = [
  { title: "Women’s Fashion", text: "Elegant everyday & occasion wear", icon: Shirt, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85" },
  { title: "Jewelry", text: "Details that make the look", icon: Gem, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85" },
  { title: "Shoes", text: "Step into your statement", icon: Footprints, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85" },
  { title: "Cosmetics", text: "Beauty essentials, curated", icon: Sparkles, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85" }
];

const products = [
  { name: "Classic Linen Edit", category: "Clothing", price: "PKR 4,950", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85" },
  { name: "Signature Gold Set", category: "Jewelry", price: "PKR 2,850", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85" },
  { name: "Everyday Heels", category: "Shoes", price: "PKR 3,750", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=85" },
  { name: "Glow Essentials", category: "Cosmetics", price: "PKR 2,200", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="site">
      <div className="announcement">FREE LOCAL DELIVERY ON SELECTED ORDERS <span>•</span> BAKHWSH ARCADE, BAHAWALPUR</div>

      <header className="header">
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <button className="brand" onClick={() => scrollTo("home")} aria-label="M.Y. Fashion Mart home">
          <span>M.Y.</span>
          <strong>FASHION MART</strong>
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("collections")}>Collections</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
        <div className="header-actions">
          <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search /></button>
          <button aria-label="Shopping bag"><ShoppingBag /><span className="bag-count">0</span></button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-panel">
          <Search />
          <input autoFocus placeholder="Search clothing, shoes, jewelry..." />
          <button onClick={() => setSearchOpen(false)}><X /></button>
        </div>
      )}

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={15}/> CURATED FOR YOUR STYLE</p>
            <h1>Style that<br /><em>speaks</em> for you.</h1>
            <p className="hero-text">Discover fashion, beauty and timeless accessories — carefully selected to make every day feel a little more special.</p>
            <div className="hero-buttons">
              <button className="primary" onClick={() => scrollTo("collections")}>Explore Collection <ArrowRight size={18}/></button>
              <button className="text-button" onClick={() => scrollTo("about")}>Our Story <ChevronRight size={17}/></button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image"></div>
            <div className="hero-card">
              <span>NEW SEASON</span>
              <strong>THE EDIT</strong>
              <small>Clothing • Beauty • Accessories</small>
            </div>
          </div>
        </section>

        <section className="marquee">
          <span>FASHION</span><i>✦</i><span>BEAUTY</span><i>✦</i><span>JEWELRY</span><i>✦</i><span>FOOTWEAR</span><i>✦</i>
          <span>FASHION</span><i>✦</i><span>BEAUTY</span>
        </section>

        <section id="collections" className="section categories">
          <div className="section-heading">
            <div><p className="eyebrow">SHOP BY CATEGORY</p><h2>Find your <em>signature.</em></h2></div>
            <p>From polished essentials to statement pieces, discover something made for your mood.</p>
          </div>
          <div className="category-grid">
            {categories.map(({ title, text, icon: Icon, image }) => (
              <article className="category-card" key={title}>
                <img src={image} alt={title} />
                <div className="category-overlay">
                  <Icon size={22}/>
                  <div><h3>{title}</h3><p>{text}</p></div>
                  <button aria-label={`Explore ${title}`}><ArrowRight size={19}/></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section featured">
          <div className="section-heading">
            <div><p className="eyebrow">THE EDIT</p><h2>Made to be <em>noticed.</em></h2></div>
            <button className="outline-button" onClick={() => scrollTo("collections")}>View all pieces <ArrowRight size={17}/></button>
          </div>
          <div className="product-grid">
            {products.map((p) => (
              <article className="product-card" key={p.name}>
                <div className="product-image"><img src={p.image} alt={p.name} /><button aria-label="Add to wishlist"><Heart size={18}/></button></div>
                <p>{p.category}</p><h3>{p.name}</h3><strong>{p.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="story">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=85" alt="Fashion boutique collection" /></div>
          <div className="story-copy">
            <p className="eyebrow">OUR STORY</p>
            <h2>More than a store.<br /><em>A style destination.</em></h2>
            <p>M.Y. Fashion Mart brings clothing, cosmetics, shoes and jewelry together under one roof in the heart of Bahawalpur. Our goal is simple: make discovering your personal style effortless, enjoyable and inspiring.</p>
            <p>Whether you are dressing for an everyday moment or a special occasion, our curated selection is here to help you find the piece that feels unmistakably you.</p>
            <button className="primary" onClick={() => scrollTo("contact")}>Visit M.Y. Fashion Mart <ArrowRight size={18}/></button>
          </div>
        </section>

        <section className="quote">
          <Sparkles />
          <blockquote>“Your style is your story.<br />Make every detail count.”</blockquote>
          <span>M.Y. FASHION MART</span>
        </section>

        <section id="contact" className="section contact">
          <div className="contact-copy"><p className="eyebrow">COME SAY HELLO</p><h2>See you at<br /><em>M.Y. Fashion Mart.</em></h2><p>Visit us for the latest fashion, beauty and accessories — all in one place.</p></div>
          <div className="contact-details">
            <div><MapPin/><span><small>ADDRESS</small>Bakhsh Arcade, Civil Hospital Road,<br/>Bahawalpur, Pakistan</span></div>
            <div><Phone/><span><small>PHONE</small>Contact us for orders & enquiries</span></div>
            <div><Clock/><span><small>STORE HOURS</small>Mon — Sun · 10:00 AM — 10:00 PM</span></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand"><span>M.Y.</span><strong>FASHION MART</strong><p>Fashion • Beauty • Accessories</p></div>
        <div className="footer-links"><button onClick={() => scrollTo("home")}>Home</button><button onClick={() => scrollTo("collections")}>Collections</button><button onClick={() => scrollTo("about")}>About</button><button onClick={() => scrollTo("contact")}>Contact</button></div>
        <div className="socials"><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="Facebook"><Facebook/></a></div>
        <div className="copyright">© 2026 M.Y. Fashion Mart. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;