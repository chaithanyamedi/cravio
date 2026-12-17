import { useState } from 'react';

const foodItems = [
  {
    id: 1,
    name: 'Hyderabadi Dum Biryani',
    restaurant: 'The Royal Kitchen',
    price: 189,
    rating: 4.8,
    time: '25-30 min',
    category: 'Biryani',
    tag: 'BESTSELLER',
    image: '/images/biryani.jpg',
  },
  {
    id: 2,
    name: 'Smoky Paneer Tikka',
    restaurant: 'Punjab & Co.',
    price: 159,
    rating: 4.7,
    time: '20-25 min',
    category: 'North Indian',
    tag: 'CHEF’S PICK',
    image: '/images/paneer-tikka.jpg',
  },
  {
    id: 3,
    name: 'Classic Cheese Burger',
    restaurant: 'Burger Theory',
    price: 139,
    rating: 4.6,
    time: '15-20 min',
    category: 'Burgers',
    tag: 'POPULAR',
    image: '/images/cheese-burger.jpg',
  },
  {
    id: 4,
    name: 'Farmhouse Pizza',
    restaurant: 'Dough District',
    price: 229,
    rating: 4.9,
    time: '30-35 min',
    category: 'Pizza',
    tag: 'TOP RATED',
    image: '/images/farmhouse-pizza.jpg',
  },
  {
    id: 5,
    name: 'Crispy Masala Dosa',
    restaurant: 'Madras Morning',
    price: 99,
    rating: 4.5,
    time: '15-20 min',
    category: 'South Indian',
    tag: 'UNDER ₹100',
    image: '/images/masala-dosa.jpg',
  },
  {
    id: 6,
    name: 'Peri Peri Fries',
    restaurant: 'The Fry Room',
    price: 89,
    rating: 4.4,
    time: '15-20 min',
    category: 'Snacks',
    tag: 'QUICK BITE',
    image: '/images/peri-peri-fries.jpg',
  },
];

const categories = [
  { name: 'All', icon: '✦' },
  { name: 'Biryani', icon: '🍛' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Burgers', icon: '🍔' },
  { name: 'South Indian', icon: '🥞' },
  { name: 'North Indian', icon: '🥘' },
  { name: 'Snacks', icon: '🍟' },
];

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({});
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [likedItems, setLikedItems] = useState([]);

  const searchText = search.trim().toLowerCase();
  const visibleItems = foodItems.filter((item) => {
    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory;
    const itemText = `${item.name} ${item.restaurant} ${item.category}`;
    const matchesSearch = itemText.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  let cartCount = 0;
  let cartTotal = 0;

  foodItems.forEach((item) => {
    const itemCount = cart[item.id] || 0;
    cartCount += itemCount;
    cartTotal += item.price * itemCount;
  });

  function showToast(message) {
    setToast(message);
    window.setTimeout(() => {
      setToast('');
    }, 2200);
  }

  function addToCart(item) {
    setCart((currentCart) => ({
      ...currentCart,
      [item.id]: (currentCart[item.id] || 0) + 1,
    }));

    showToast(`${item.name} added to your bag`);
  }

  function updateCartItem(itemId, change) {
    setCart((currentCart) => {
      const nextCount = (currentCart[itemId] || 0) + change;
      const nextCart = { ...currentCart };

      if (nextCount <= 0) {
        delete nextCart[itemId];
      } else {
        nextCart[itemId] = nextCount;
      }

      return nextCart;
    });
  }

  function removeCartItem(itemId) {
    setCart((currentCart) => {
      const nextCart = { ...currentCart };
      delete nextCart[itemId];
      return nextCart;
    });
  }

  function openCheckout() {
    setBagOpen(false);
    setOrderPlaced(false);
    setCheckoutOpen(true);
  }

  function placeOrder(event) {
    event.preventDefault();
    setCart({});
    setOrderPlaced(true);
  }

  function openBag() {
    setBagOpen(true);

    if (cartCount > 0) {
      showToast(`Your bag has ${cartCount} item(s) · ₹${cartTotal}`);
    } else {
      showToast('Your bag is empty — add something delicious!');
    }
  }

  function scrollToMenu() {
    const menuSection = document.getElementById('menu');

    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }

    setMenuOpen(false);
  }

  function toggleLikedItem(itemId) {
    const alreadyLiked = likedItems.includes(itemId);

    if (alreadyLiked) {
      setLikedItems(likedItems.filter((id) => id !== itemId));
    } else {
      setLikedItems([...likedItems, itemId]);
    }

    showToast('Wishlist interaction saved for this session');
  }

  function clearFilters() {
    setSearch('');
    setActiveCategory('All');
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="announcement-dot" />
        GOOD FOOD. GOOD MOOD.
        <span>Free delivery on your first order above ₹199</span>
      </div>

      <header className="navbar">
        <a className="brand" href="#top" aria-label="Cravio home">
          <span className="brand-mark">c.</span>
          <span>cravio<span className="brand-period">.</span></span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a className="nav-active" href="#top" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a
            href="#menu"
            onClick={(event) => {
              event.preventDefault();
              scrollToMenu();
            }}
          >
            Explore menu
          </a>
          <a href="#why" onClick={() => setMenuOpen(false)}>
            Why Cravio
          </a>
        </nav>

        <div className="nav-actions">
          <button
            className="location-button"
            onClick={() => showToast('Location selection coming in the next build')}
          >
            <span>⌖</span>
            <span>
              <small>Delivering to</small>
              <strong>Hyderabad, India</strong>
            </span>
            <b>⌄</b>
          </button>

          <button
            className="cart-button"
            aria-label="My bag"
            onClick={openBag}
          >
            <span className="bag-icon">♧</span>
            <span className="cart-label">My bag</span>
            <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span>✳</span> YOUR NEXT FAVOURITE MEAL IS HERE
            </div>
            <h1>Big cravings.<br /><em>Zero</em> compromises.</h1>
            <p className="hero-description">
              The good stuff, from the best kitchens in your city. Freshly made,
              thoughtfully delivered, always worth the wait.
            </p>
            <div className="hero-buttons">
              <button className="primary-button" onClick={scrollToMenu}>
                Explore food <span>↗</span>
              </button>
              <a className="text-link" href="#why">
                Our little difference <span>→</span>
              </a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack">
                <span>👩🏽</span>
                <span>👨🏻</span>
                <span>👩🏼</span>
                <span>👨🏽</span>
              </div>
              <div>
                <strong>4.9/5 <span className="stars">★★★★★</span></strong>
                <small>Loved by 12k+ happy foodies</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img
                src="/images/hero-meal-bowl.jpg"
                alt="Fresh colourful meal bowl"
              />
            </div>
            <div className="floating-note note-top">
              <span className="note-icon">✦</span>
              <span><strong>Made fresh</strong><small>Never compromising</small></span>
            </div>
            <div className="floating-note note-bottom">
              <span className="delivery-icon">⌁</span>
              <span><strong>Quick delivery</strong><small>At your doorstep</small></span>
            </div>
            <div className="hero-sticker">
              GOOD<br />FOOD<br /><span>CLUB</span>
            </div>
            <div className="visual-spark spark-one">✳</div>
            <div className="visual-spark spark-two">✦</div>
          </div>

          <div className="hero-bottom-line">
            <span>SCROLL TO GET HUNGRY</span>
            <span className="scroll-line" />
            <span>01 / 03</span>
          </div>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span>✳</span> THE GOOD STUFF</div>
              <h2>What sounds <em>delicious?</em></h2>
              <p>Handpicked favourites, just a few taps away.</p>
            </div>
            <div className="menu-search">
              <span>⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search dishes or restaurants..."
                aria-label="Search dishes or restaurants"
              />
              <kbd>⌘ K</kbd>
            </div>
          </div>

          <div className="category-row">
            {categories.map((category) => (
              <button
                key={category.name}
                className={
                  activeCategory === category.name
                    ? 'category-chip selected'
                    : 'category-chip'
                }
                onClick={() => setActiveCategory(category.name)}
              >
                <span>{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          <div className="food-grid">
            {visibleItems.map((item, index) => {
              const isLiked = likedItems.includes(item.id);

              return (
                <article
                  className="food-card"
                  key={item.id}
                  style={{ animationDelay: `${index * 75}ms` }}
                >
                  <div className="food-image">
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <span className="food-tag">{item.tag}</span>
                    <button
                      className={isLiked ? 'heart-button hearted' : 'heart-button'}
                      aria-label={`Add ${item.name} to wishlist`}
                      onClick={() => toggleLikedItem(item.id)}
                    >
                      {isLiked ? '♥' : '♡'}
                    </button>
                  </div>
                  <div className="food-info">
                    <div className="food-title-row">
                      <h3>{item.name}</h3>
                      <span className="rating">★ {item.rating}</span>
                    </div>
                    <p>{item.restaurant}</p>
                    <div className="food-meta">
                      <span>◷ {item.time}</span>
                      <strong>₹{item.price}</strong>
                    </div>
                    <button className="add-button" onClick={() => addToCart(item)}>
                      Add to bag <span>＋</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleItems.length === 0 && (
            <div className="empty-state">
              <span>🥑</span>
              <h3>No bites found!</h3>
              <p>Try another dish or choose a different category.</p>
              <button className="primary-button" onClick={clearFilters}>
                Show all food
              </button>
            </div>
          )}

          <div className="menu-footnote">
            <span>✳</span> Made with love. Served with flavour. <span>✳</span>
          </div>
        </section>

        <section className="why-section section-pad" id="why">
          <div className="why-intro">
            <div className="eyebrow light">
              <span>✳</span> NOT JUST ANOTHER FOOD APP
            </div>
            <h2>Good food should<br />feel <em>this easy.</em></h2>
            <p>
              We bring the neighbourhood's best flavours closer to you. No fuss,
              no long stories. Just really good food.
            </p>
            <button className="lime-button" onClick={scrollToMenu}>
              Find your flavour <span>↗</span>
            </button>
          </div>

          <div className="benefit-list">
            <div className="benefit">
              <span className="benefit-icon">✳</span>
              <div>
                <h3>Picked with purpose</h3>
                <p>Local favourites and kitchen gems worth discovering.</p>
              </div>
              <b>01</b>
            </div>
            <div className="benefit">
              <span className="benefit-icon">⌁</span>
              <div>
                <h3>Fresh, not rushed</h3>
                <p>Thoughtful preparation, with delivery that respects your time.</p>
              </div>
              <b>02</b>
            </div>
            <div className="benefit">
              <span className="benefit-icon">♡</span>
              <div>
                <h3>Made for your mood</h3>
                <p>From comfort classics to your next delicious obsession.</p>
              </div>
              <b>03</b>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">c.</span>
          <span>cravio<span className="brand-period">.</span></span>
        </a>
        <p>Every craving, delivered.</p>
        <span>© 2026 CRAVIO. Made for food lovers.</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>

      {bagOpen && (
        <div
          className="bag-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setBagOpen(false);
          }}
        >
          <aside className="bag-drawer" role="dialog" aria-label="My bag">
            <div className="bag-header">
              <div>
                <div className="eyebrow"><span>✳</span> YOUR BAG</div>
                <h2>Good choices.</h2>
              </div>
              <button
                className="bag-close"
                aria-label="Close bag"
                onClick={() => setBagOpen(false)}
              >
                ✕
              </button>
            </div>

            {cartCount === 0 ? (
              <div className="bag-empty">
                <span>🛍️</span>
                <h3>Your bag is empty</h3>
                <p>Add something delicious to get started.</p>
                <button
                  className="primary-button"
                  onClick={() => {
                    setBagOpen(false);
                    scrollToMenu();
                  }}
                >
                  Browse menu <span>↗</span>
                </button>
              </div>
            ) : (
              <>
                <div className="bag-items">
                  {foodItems.map((item) => {
                    const quantity = cart[item.id] || 0;
                    if (quantity === 0) return null;

                    return (
                      <div className="bag-item" key={item.id}>
                        <img src={item.image} alt="" />
                        <div className="bag-item-info">
                          <h3>{item.name}</h3>
                          <strong>₹{item.price * quantity}</strong>
                          <div className="quantity-controls">
                            <button
                              aria-label={`Decrease ${item.name} quantity`}
                              onClick={() => updateCartItem(item.id, -1)}
                            >
                              −
                            </button>
                            <span>{quantity}</span>
                            <button
                              aria-label={`Increase ${item.name} quantity`}
                              onClick={() => updateCartItem(item.id, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          className="bag-remove"
                          aria-label={`Remove ${item.name} from bag`}
                          onClick={() => removeCartItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    );
                  })}
                </div>
                <div className="bag-summary">
                  <div><span>Total</span><strong>₹{cartTotal}</strong></div>
                  <button
                    className="lime-button"
                    onClick={openCheckout}
                  >
                    Checkout <span>→</span>
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="checkout-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCheckoutOpen(false);
          }}
        >
          <section className="checkout-modal" role="dialog" aria-label="Checkout">
            <button
              className="checkout-close"
              aria-label="Close checkout"
              onClick={() => setCheckoutOpen(false)}
            >
              ✕
            </button>

            {orderPlaced ? (
              <div className="order-success">
                <div className="success-mark">✓</div>
                <div className="eyebrow"><span>✦</span> ORDER CONFIRMED</div>
                <h2>Your food is on<br />the way!</h2>
                <p>Estimated delivery in <strong>25–30 minutes</strong>.</p>
                <button
                  className="lime-button"
                  onClick={() => setCheckoutOpen(false)}
                >
                  Done <span>→</span>
                </button>
              </div>
            ) : (
              <form className="checkout-form" onSubmit={placeOrder}>
                <div className="eyebrow"><span>✦</span> FINAL STEP</div>
                <h2>Almost yours.</h2>

                <label>
                  Delivery address
                  <input
                    type="text"
                    placeholder="House / flat number and street"
                    required
                  />
                </label>
                <label>
                  Phone number
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    pattern="[0-9+ ()-]{10,}"
                    required
                  />
                </label>

                <fieldset>
                  <legend>Payment method</legend>
                  <label className="payment-option">
                    <input type="radio" name="payment" value="cod" defaultChecked />
                    <span>Cash on delivery</span>
                  </label>
                  <label className="payment-option">
                    <input type="radio" name="payment" value="upi" />
                    <span>UPI / digital payment</span>
                  </label>
                </fieldset>

                <div className="checkout-total">
                  <span>{cartCount} item(s)</span>
                  <strong>₹{cartTotal}</strong>
                </div>
                <button className="lime-button" type="submit">
                  Place order <span>→</span>
                </button>
              </form>
            )}
          </section>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          <span>✓</span>
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;