import React, { useMemo, useState } from 'react';
import './App.css';
import snakePlantImg from './image/Snake Plant.jpg';
import zzPlantImg from './image/ZZ Plant.jpg';
import spiderPlantImg from './image/Spider Plant.jpg';
import calatheaImg from './image/Calathea Makoyana.jpg';
import monsteraImg from './image/Monstera Deliciosa.jpg';
import fiddleLeafImg from './image/Fiddle Leaf Fig.jpg';

const PLANTS = [
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    price: 24,
    category: 'Low Light Classics',
    image: snakePlantImg,
  },
  {
    id: 'zz-plant',
    name: 'ZZ Plant',
    price: 32,
    category: 'Low Light Classics',
    image: zzPlantImg,
  },
  {
    id: 'spider-plant',
    name: 'Spider Plant',
    price: 18,
    category: 'Pet Friendly Picks',
    image: spiderPlantImg,
  },
  {
    id: 'calathea',
    name: 'Calathea Makoyana',
    price: 28,
    category: 'Pet Friendly Picks',
    image: calatheaImg,
  },
  {
    id: 'monstera',
    name: 'Monstera Deliciosa',
    price: 45,
    category: 'Statement Showstoppers',
    image: monsteraImg,
  },
  {
    id: 'fiddle-leaf',
    name: 'Fiddle Leaf Fig',
    price: 55,
    category: 'Statement Showstoppers',
    image: fiddleLeafImg,
  },
];

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [cartItems, setCartItems] = useState({});

  const totalItems = useMemo(
    () =>
      Object.values(cartItems).reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
    [cartItems]
  );

  const totalCost = useMemo(
    () =>
      Object.values(cartItems).reduce(
        (sum, item) => sum + item.quantity * item.price,
        0
      ),
    [cartItems]
  );

  const handleAddToCart = (plant) => {
    setCartItems((prev) => {
      if (prev[plant.id]) {
        return prev;
      }
      return {
        ...prev,
        [plant.id]: { ...plant, quantity: 1 },
      };
    });
  };

  const handleIncrease = (plantId) => {
    setCartItems((prev) => {
      const current = prev[plantId];
      if (!current) {
        return prev;
      }

      return {
        ...prev,
        [plantId]: { ...current, quantity: current.quantity + 1 },
      };
    });
  };

  const handleDecrease = (plantId) => {
    setCartItems((prev) => {
      const current = prev[plantId];
      if (!current) {
        return prev;
      }

      if (current.quantity === 1) {
        const { [plantId]: removed, ...rest } = prev;
        return rest;
      }

      return {
        ...prev,
        [plantId]: { ...current, quantity: current.quantity - 1 },
      };
    });
  };

  const handleDelete = (plantId) => {
    setCartItems((prev) => {
      const { [plantId]: removed, ...rest } = prev;
      return rest;
    });
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const showHeader = currentPage !== 'landing';

  return (
    <div className="App">
      {showHeader && (
        <Header
          currentPage={currentPage}
          onNavigate={navigateTo}
          totalItems={totalItems}
        />
      )}

      {currentPage === 'landing' && (
        <LandingPage onStart={() => navigateTo('products')} />
      )}

      {currentPage === 'products' && (
        <ProductListing
          plants={PLANTS}
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
        />
      )}

      {currentPage === 'cart' && (
        <CartPage
          cartItems={cartItems}
          totalItems={totalItems}
          totalCost={totalCost}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onDelete={handleDelete}
          onContinue={() => navigateTo('products')}
        />
      )}
    </div>
  );
}

function Header({ currentPage, onNavigate, totalItems }) {
  const navItems = [
    { key: 'landing', label: 'Home' },
    { key: 'products', label: 'Plants' },
    { key: 'cart', label: 'Cart' },
  ];

  return (
    <header className="site-header">
      <button
        type="button"
        className="brand"
        onClick={() => onNavigate('landing')}
      >
        Verdant Vista
      </button>
      <nav className="nav-links">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className={item.key === currentPage ? 'active' : ''}
            onClick={() => onNavigate(item.key)}
            disabled={item.key === currentPage}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <button
        type="button"
        className="cart-button"
        onClick={() => onNavigate('cart')}
      >
        <span role="img" aria-label="Shopping cart">
          🛒
        </span>
        <span className="cart-count">{totalItems}</span>
      </button>
    </header>
  );
}

function LandingPage({ onStart }) {
  return (
    <main className="landing-page">
      <div className="landing-overlay">
        <h1 className="company-name">Verdant Vista</h1>
        <p className="company-description">
          We curate resilient, design-forward houseplants that thrive in real
          homes. From light-drenched lofts to cozy studios, Verdant Vista makes
          it easy to bring nature indoors.
        </p>
        <button type="button" className="cta-button" onClick={onStart}>
          Get Started
        </button>
      </div>
    </main>
  );
}

function ProductListing({ plants, cartItems, onAddToCart }) {
  const groupedPlants = useMemo(() => {
    return plants.reduce((groups, plant) => {
      if (!groups[plant.category]) {
        groups[plant.category] = [];
      }
      groups[plant.category].push(plant);
      return groups;
    }, {});
  }, [plants]);

  return (
    <main className="products-page">
      <h2>Shop Houseplants</h2>
      <div className="categories-wrapper">
        {Object.entries(groupedPlants).map(([category, items]) => (
          <section className="category-section" key={category}>
            <header className="category-header">
              <h3>{category}</h3>
              <p>Handpicked selections for your space.</p>
            </header>
            <div className="product-grid">
              {items.map((plant) => {
                const inCart = Boolean(cartItems[plant.id]);
                return (
                  <article className="product-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} />
                    <h4>{plant.name}</h4>
                    <p className="price">${plant.price.toFixed(2)}</p>
                    <button
                      type="button"
                      onClick={() => onAddToCart(plant)}
                      disabled={inCart}
                    >
                      {inCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

function CartPage({
  cartItems,
  totalItems,
  totalCost,
  onIncrease,
  onDecrease,
  onDelete,
  onContinue,
}) {
  const items = Object.values(cartItems);

  return (
    <main className="cart-page">
      <h2>Your Cart</h2>
      <div className="cart-summary">
        <span>Total plants: {totalItems}</span>
        <span>Total cost: ${totalCost.toFixed(2)}</span>
      </div>

      {items.length === 0 ? (
        <p className="empty-cart-message">
          Your cart is empty. Explore our collection to add some greenery.
        </p>
      ) : (
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-quantity-controls">
                <button
                  type="button"
                  onClick={() => onDecrease(item.id)}
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => onIncrease(item.id)}
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  +
                </button>
              </div>
              <div className="cart-item-actions">
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => onDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="cart-actions">
        <button
          type="button"
          className="continue-button"
          onClick={onContinue}
        >
          Continue Shopping
        </button>
        <button
          type="button"
          className="checkout-button"
          onClick={() => window.alert('Checkout coming soon!')}
        >
          Checkout
        </button>
      </div>
    </main>
  );
}

export default App;
