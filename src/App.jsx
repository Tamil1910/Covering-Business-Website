import React, { useMemo, useState } from "react";
import {
  Search, Menu, X, MessageCircle, ArrowRight,
  Heart, ChevronLeft, ChevronRight
} from "lucide-react";

import { products, categories } from "./products";
import logo from "./assets/logo.png";
import jhumkaVelvet from "./assets/products/jhumka-velvet.jpg";
import linkChainBust from "./assets/products/link-chain-bust.jpg";
import flowerBanglesCream from "./assets/products/flower-bangles-cream.jpg";
import "./App.css";

// Add your real WhatsApp number with country code.
// Example format: 919876543210
const WHATSAPP_NUMBER = "919344089944";

// Add your Instagram username (without the @). Example: thehouseofcoverings
// Instagram links stay hidden until this is filled in.
const INSTAGRAM_HANDLE = "thehouseofcoverings";
const INSTAGRAM_URL = INSTAGRAM_HANDLE
  ? `https://www.instagram.com/${INSTAGRAM_HANDLE}/`
  : "";

const InstagramIcon = ({ size = 19 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const money = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selected, setSelected] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch =
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  function orderProduct(product) {
    if (!WHATSAPP_NUMBER) {
      alert(
        "WhatsApp ordering is not configured yet. Please add your business number in src/App.jsx."
      );
      return;
    }

    const message = [
      "Hello The House Of Coverings!",
      "",
      "I am interested in this jewellery:",
      `Product: ${product.name}`,
      `Category: ${product.category}`,
      `Price: ${money(product.price)}`,
      `Product ID: HC${String(product.id).padStart(3, "0")}`,
      "",
      "Please share more details."
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <div className="site">

      {/* Announcement */}
      <div className="announcement">
        ✨ DISCOVER YOUR PERFECT STYLE AT THE HOUSE OF COVERINGS ✨
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-inner">

          <button
            className="mobile-menu icon-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

          <a href="#home" className="brand" aria-label="The House Of Coverings home">
            <img src={logo} alt="The House Of Coverings" className="brand-logo" />
          </a>

          <nav className={`navigation ${mobileMenu ? "open" : ""}`}>
            <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
            <a href="#collections" onClick={() => setMobileMenu(false)}>Collections</a>
            <a href="#shop" onClick={() => setMobileMenu(false)}>Shop</a>
            <a href="#about" onClick={() => setMobileMenu(false)}>About Us</a>
            <a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a>
          </nav>

          <a href="#shop" className="header-shop">
            <span>Explore Shop</span>
            <ArrowRight size={17} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1800"
          alt="Elegant jewellery collection"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="eyebrow light">
            BEAUTY • TRADITION • STYLE
          </span>

          <h1>
            Adorn Yourself
            <br />
            With Elegance.
          </h1>

          <p>
            Discover beautiful artificial jewellery that makes
            every moment and every occasion special.
          </p>

          <a href="#shop" className="gold-button">
            EXPLORE COLLECTION <ArrowRight size={17} />
          </a>
        </div>

        <div className="hero-bottom">
          <span>TIMELESS DESIGNS</span>
          <span>BEAUTIFUL DETAILS</span>
          <span>EVERYDAY ELEGANCE</span>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div>✦ Beautiful Collections</div>
        <div>✦ Styles For Every Occasion</div>
        <div>✦ Easy WhatsApp Ordering</div>
      </section>

      {/* Collections */}
      <section className="section collections" id="collections">
        <div className="section-heading">
          <span className="eyebrow">DISCOVER OUR WORLD</span>
          <h2>Shop By Collection</h2>
          <p>Find the perfect jewellery for your style.</p>
        </div>

        <div className="category-grid">
          {[
            {
              name: "Chains",
              image: linkChainBust
            },
            {
              name: "Bangles",
              image: flowerBanglesCream
            },
            {
              name: "Earrings",
              image: jhumkaVelvet
            }
          ].map((item) => (
            <button
              key={item.name}
              className="category-card"
              onClick={() => {
                setCategory(item.name);
                document.getElementById("shop")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              <img src={item.image} alt={item.name} loading="lazy" />
              <span className="category-overlay">
                <strong>{item.name}</strong>
                <span>EXPLORE COLLECTION →</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Shop */}
      <section className="section shop" id="shop">
        <div className="section-heading">
          <span className="eyebrow">CURATED WITH LOVE</span>
          <h2>Our Jewellery Collection</h2>
          <p>Explore our beautiful selection of designs.</p>
        </div>

        <div className="shop-tools">
          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={`filter-button ${
                  category === item ? "active" : ""
                }`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <label className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search jewellery..."
              aria-label="Search products"
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </label>
        </div>

        <div className="result-count">
          Showing {filteredProducts.length} products
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="product-image"
                />

                <span className="product-tag">{product.tag}</span>

                <button
                  className={`favorite-button ${
                    favorites.includes(product.id) ? "favorited" : ""
                  }`}
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Add to favourites"
                >
                  <Heart
                    size={18}
                    fill={favorites.includes(product.id) ? "currentColor" : "none"}
                  />
                </button>

                <button
                  className="quick-view"
                  onClick={() => {
                    setSelected(product);
                    setActiveImage(0);
                  }}
                >
                  QUICK VIEW
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="product-bottom">
                  <strong>{money(product.price)}</strong>

                  <button
                    className="order-button"
                    onClick={() => orderProduct(product)}
                  >
                    <MessageCircle size={16} />
                    ORDER
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-state">
            <Search size={36} />
            <h3>No jewellery found</h3>
            <p>Try another search or category.</p>
            <button
              className="gold-button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              VIEW ALL PRODUCTS
            </button>
          </div>
        )}
      </section>

      {/* Promotional banner */}
      <section className="promo">
        <img
          src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1500"
          alt="Jewellery styling"
          loading="lazy"
        />
        <div className="promo-overlay" />
        <div className="promo-content">
          <span className="eyebrow light">CELEBRATE EVERY MOMENT</span>
          <h2>Beauty That Speaks For You</h2>
          <p>Discover designs that complete your special moments.</p>
          <a href="#shop" className="gold-button">
            SHOP COLLECTION <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* About */}
      <section className="section about" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900"
            alt="Jewellery detail"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <span className="eyebrow">OUR STORY</span>
          <h2>A Little Sparkle. A Lot Of Elegance.</h2>
          <p>
            Welcome to The House Of Coverings, your destination for
            beautiful artificial and imitation jewellery.
            Explore thoughtfully selected styles for everyday
            wear, celebrations and special occasions.
          </p>
          <a href="#shop" className="text-link">
            DISCOVER OUR COLLECTION <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <span className="eyebrow light">WE WOULD LOVE TO HEAR FROM YOU</span>
        <h2>Let's Find Your Perfect Style</h2>
        <p>
          Have questions about a jewellery design? Contact us on WhatsApp
          {INSTAGRAM_URL ? " or follow our latest designs on Instagram." : "."}
        </p>

        <div className="contact-actions">
        <button
          className="contact-whatsapp"
          onClick={() => {
            if (!WHATSAPP_NUMBER) {
              alert("Please add your WhatsApp business number in App.jsx.");
              return;
            }

            window.open(
              `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello The House Of Coverings! I would like to know more about your jewellery collection."
              )}`,
              "_blank",
              "noopener,noreferrer"
            );
          }}
        >
          <MessageCircle size={19} />
          CHAT WITH US
        </button>

        {INSTAGRAM_URL && (
          <a
            className="contact-instagram"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            FOLLOW US ON INSTAGRAM
          </a>
        )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="footer-brand" aria-label="The House Of Coverings home">
          <img src={logo} alt="The House Of Coverings" className="footer-logo" />
        </a>
        <p className="footer-tagline">ELEGANCE IN EVERY DETAIL</p>

        {INSTAGRAM_URL && (
          <a
            className="footer-social"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="The House Of Coverings on Instagram"
          >
            <InstagramIcon size={18} />
            @{INSTAGRAM_HANDLE}
          </a>
        )}

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} The House Of Coverings. All rights reserved.</span>
          <span>Made with elegance ✦</span>
        </div>
      </footer>

      {/* Product quick view */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close product details"
            >
              <X />
            </button>

            <div className="modal-gallery">
              <div className="modal-main">
                <img
                  className="modal-main-image"
                  src={(selected.images ?? [selected.image])[activeImage] ?? selected.image}
                  alt={selected.name}
                />

                {selected.images?.length > 1 && (
                  <>
                    <button
                      className="gallery-arrow prev"
                      onClick={() =>
                        setActiveImage(
                          (activeImage - 1 + selected.images.length) % selected.images.length
                        )
                      }
                      aria-label="Previous photo"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      className="gallery-arrow next"
                      onClick={() =>
                        setActiveImage((activeImage + 1) % selected.images.length)
                      }
                      aria-label="Next photo"
                    >
                      <ChevronRight size={22} />
                    </button>
                    <span className="gallery-count">
                      {activeImage + 1} / {selected.images.length}
                    </span>
                  </>
                )}
              </div>

              {selected.images?.length > 1 && (
                <div className="modal-thumbs">
                  {selected.images.map((src, index) => (
                    <button
                      key={src}
                      className={`modal-thumb ${index === activeImage ? "active" : ""}`}
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show photo ${index + 1} of ${selected.images.length}`}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="modal-info">
              <span className="eyebrow">{selected.category}</span>
              <h2>{selected.name}</h2>
              <strong className="modal-price">{money(selected.price)}</strong>
              <p>{selected.description}</p>

              <button
                className="gold-button"
                onClick={() => orderProduct(selected)}
              >
                <MessageCircle size={18} />
                ORDER ON WHATSAPP
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp */}
      <button
        className="floating-whatsapp"
        aria-label="WhatsApp contact"
        onClick={() => {
          if (!WHATSAPP_NUMBER) {
            alert("Please add your WhatsApp business number in App.jsx.");
          } else {
            window.open(
              `https://wa.me/${WHATSAPP_NUMBER}`,
              "_blank",
              "noopener,noreferrer"
            );
          }
        }}
      >
        <MessageCircle size={25} />
      </button>
    </div>
  );
}

export default App;