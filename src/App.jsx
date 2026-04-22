import React, { useState, useEffect } from 'react';
import { fetchProducts, checkout } from './api';
import ShoppingCart from './components/ShoppingCart';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stockWarning, setStockWarning] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);
  const DEFAULT_USER_ID = '00000000-0000-0000-0000-000000000001';

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await fetchProducts();
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('No se pudieron cargar los productos');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.productId === product.id);
    const currentQuantity = existingItem ? existingItem.quantity : 0;

    if (product.stock !== null && currentQuantity + 1 > product.stock) {
      setStockWarning(`No hay suficiente stock de ${product.name}. Stock disponible: ${product.stock}`);
      return;
    }

    setStockWarning('');

    if (existingItem) {
      setCart(cart.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    const product = products.find(p => p.id === productId);

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    if (product && typeof product.stock === 'number' && quantity > product.stock) {
      setStockWarning(`No hay suficiente stock de ${product.name}. Stock disponible: ${product.stock}`);
      return;
    }

    setStockWarning('');
    setCart(cart.map(item =>
      item.productId === productId
        ? { ...item, quantity }
        : item
    ));
  };

  const decrementStock = () => {
    setProducts(products.map(product => {
      const cartItem = cart.find(item => item.productId === product.id);
      if (!cartItem || typeof product.stock !== 'number') {
        return product;
      }
      return {
        ...product,
        stock: Math.max(0, product.stock - cartItem.quantity),
      };
    }));
  };

  const validateStock = () => {
    const overstockItems = cart.filter(item => {
      const product = products.find(p => p.id === item.productId);
      return product && typeof product.stock === 'number' && item.quantity > product.stock;
    });

    if (overstockItems.length > 0) {
      const messages = overstockItems.map(item => {
        const product = products.find(p => p.id === item.productId);
        return `${item.name}: stock disponible ${product.stock}, cantidad en carrito ${item.quantity}`;
      });
      setStockWarning(`No se puede completar la compra. Revisa el stock:
${messages.join(', ')}`);
      return false;
    }

    setStockWarning('');
    return true;
  };

  const handleCheckout = async () => {
    if (!validateStock()) {
      return;
    }

    try {
      setCheckoutLoading(true);
      await checkout(cart, DEFAULT_USER_ID);
      decrementStock();
      setOrderSummary({
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      });
      setCheckoutSuccess(true);
      setSuccessMessage('¡Orden realizada con éxito!');
      setError(null);
      setCart([]);
      setShowConfirmation(true);
      setTimeout(() => {
        setCheckoutSuccess(false);
        setSuccessMessage('');
      }, 3000);
    } catch (err) {
      setError('Error en el pago: ' + (err.response?.data?.error || err.message));
      console.error('Checkout error:', err);
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Carrito de Compras</h1>
        <p>Tu tienda Online</p>
      </header>

      <div className="app-container">
        {stockWarning && (
          <div className="stock-warning">
            <strong>¡Stock insuficiente!</strong>
            <p>{stockWarning}</p>
            <button className="close-warning" onClick={() => setStockWarning('')}>
              Entendido
            </button>
          </div>
        )}
        {error && <div className="error-message">{error}</div>}
        {checkoutSuccess && <div className="success-message">{successMessage}</div>}
        {showConfirmation && orderSummary && (
          <div className="confirmation-panel">
            <h2>Orden confirmada</h2>
            <p>Gracias por tu compra. Tu pedido fue procesado correctamente.</p>
            <div className="order-summary-card">
              <p><strong>Artículos comprados:</strong> {orderSummary.items.length}</p>
              <p><strong>Total:</strong> ${orderSummary.total.toFixed(2)}</p>
            </div>
            <button className="continue-btn" onClick={() => { setShowConfirmation(false); setOrderSummary(null); }}>
              Seguir comprando
            </button>
          </div>
        )}

        <div className="main-content">
          <div className="products-section">
            <h2>Productos</h2>
            {loading ? (
              <div className="loading">Cargando productos...</div>
            ) : (
              <ProductList products={products} onAddToCart={addToCart} />
            )}
          </div>

          <aside className="cart-section">
            <ShoppingCart
              items={cart}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onCheckout={handleCheckout}
              isLoading={checkoutLoading}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}

export default App;
