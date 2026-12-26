import { useMemo, useState } from 'react';
import { categories, products } from './data/products.js';

const appName = import.meta.env.VITE_APP_NAME || 'NORTHLINE';
const currency = import.meta.env.VITE_CURRENCY || 'USD';
const freeShippingThreshold = Number(import.meta.env.VITE_FREE_SHIPPING_THRESHOLD) || 100;

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function ProductArt({ product }) {
  return (
    <div
      className="product-art"
      style={{ '--art-bg': product.bg, '--art-accent': product.accent }}
      aria-hidden="true"
    >
      <div className={`art-shape art-shape--${product.category.toLowerCase()}`} />
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const visibleProducts = useMemo(
    () =>
      activeCategory === 'All'
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(id, delta) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function handleSubscribe(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  }

  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">{appName.charAt(0)}</span>
            {appName} Ahmed G3far
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#collection">Collection</a>
            <a href="#story">About us</a>
            <a href="#newsletter">Newsletter</a>
          </nav>
          <button
            className="cart-button"
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart, ${cartCount} items`}
          >
            Cart <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">New season · Considered essentials</p>
              <h1>Objects for a calmer home.</h1>
              <p className="hero-subtitle">
                Small-batch ceramics, warm lighting, and everyday pieces made to
                last — designed to make ordinary moments feel a little more
                intentional.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#collection">Shop the collection</a>
                <a className="btn btn-ghost" href="#story">Learn our story</a>
              </div>
              <div className="hero-stats">
                <div><strong>4.9/5</strong><span>Average rating</span></div>
                <div><strong>2,400+</strong><span>Happy homes</span></div>
                <div><strong>30 days</strong><span>Easy returns</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-card hero-card--back" />
              <div className="hero-card hero-card--front">
                <div className="hero-vase" />
                <div className="hero-orb" />
                <span className="hero-caption">The Solstice Collection</span>
              </div>
            </div>
          </div>
        </section>

        <section className="collection section" id="collection">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Curated favorites</p>
                <h2>Featured pieces</h2>
              </div>
              <div className="filters" role="group" aria-label="Filter products by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`filter-chip ${activeCategory === category ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-media">
                    <ProductArt product={product} />
                    {product.tag && <span className="product-tag">{product.tag}</span>}
                  </div>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price">{formatPrice(product.price)}</span>
                      <button
                        className="btn btn-small"
                        type="button"
                        onClick={() => addToCart(product)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="story section" id="story">
          <div className="container story-inner">
            <div className="story-copy">
              <p className="eyebrow">Our story</p>
              <h2>Made slowly, lived with daily.</h2>
              <p>
                We partner with independent workshops to create honest, useful
                objects. Every piece is tested in real homes, packaged with
                recyclable materials, and backed by a 30-day return window.
              </p>
              <ul className="story-list">
                <li>Small-batch production with minimal waste</li>
                <li>Durable, naturally sourced materials</li>
                <li>Free shipping on orders over {formatPrice(freeShippingThreshold)}</li>
              </ul>
            </div>
            <div className="story-panel">
              <div className="story-panel-number">01</div>
              <p>Designed with restraint, built for the long run.</p>
            </div>
          </div>
        </section>

        <section className="newsletter section" id="newsletter">
          <div className="container newsletter-inner">
            <div>
              <p className="eyebrow">Stay in the loop</p>
              <h2>First look at new arrivals.</h2>
              <p>One thoughtful email a month. No noise, ever.</p>
            </div>
            {subscribed ? (
              <p className="subscribe-success" role="status">
                Thanks for subscribing — you're on the list.
              </p>
            ) : (
              <form className="subscribe-form" onSubmit={handleSubscribe}>
                <label className="sr-only" htmlFor="newsletter-email">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <button className="btn btn-primary" type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="brand"><span className="brand-mark" aria-hidden="true">{appName.charAt(0)}</span> {appName}</span>
          <p>© {new Date().getFullYear()} {appName} Goods. Crafted for everyday living.</p>
        </div>
      </footer>

      {isCartOpen && (
        <div className="drawer-overlay" onClick={() => setIsCartOpen(false)}>
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-header">
              <h2>Your cart ({cartCount})</h2>
              <button type="button" className="close-button" onClick={() => setIsCartOpen(false)}>
                Close
              </button>
            </div>
            {cart.length === 0 ? (
              <p className="cart-empty">Your cart is empty. Add a piece you love to get started.</p>
            ) : (
              <>
                <ul className="cart-items">
                  {cart.map((item) => (
                    <li className="cart-item" key={item.id}>
                      <div className="cart-item-art" style={{ background: item.bg }} />
                      <div className="cart-item-details">
                        <strong>{item.name}</strong>
                        <span>{formatPrice(item.price)}</span>
                        <div className="quantity-controls">
                          <button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="drawer-footer">
                  <div className="subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                  <p className="shipping-note">
                    {subtotal >= freeShippingThreshold
                      ? 'You unlocked free shipping.'
                      : `${formatPrice(freeShippingThreshold - subtotal)} away from free shipping.`}
                  </p>
                  <button type="button" className="btn btn-primary btn-full" onClick={() => setIsCartOpen(false)}>
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
