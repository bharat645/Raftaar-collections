
import "./App.css"; // Import main application CSS
import React, { useState } from "react"; // Import React and useState hook

// Import common components
import AnnouncementBar from "./Components/AnnouncementBar/AnnouncementBar";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Cart from "./Components/Cart/cart";
import LoginPopup from "./Pages/Login";
import Profile from "./Components/Profile/Profile";

// Import React Router for page navigation
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

// Import all application pages and components
import Home from "./Pages/home";
import About from "./Pages/About";
import Contact from "./Pages/ContactAs";
import Shop from "./Pages/Shop";
import AllProduct from "./Components/AllProduct/AllProduct";
import ProductDetail from "./Pages/ProductDetail";
import Checkout from "./Pages/checkout";
import MyOrders from "./Pages/MyOrders.jsx";
import AdminPanel from "./Pages/Adminpanal.jsx";
import NotFound from "./Pages/NotFound";

// Main application content component
function AppContent() {

  // State to control cart visibility
  const [isCartOpen, setIsCartOpen] = useState(false);

  // State to store cart products
  const [cartItems, setCartItems] = useState([]);

  // State to control login popup visibility
  const [showLogin, setShowLogin] = useState(false);

  // Get current URL location
  const location = useLocation();

  // Check if current page is checkout
  const isCheckout = location.pathname === "/checkout";

  // Check if current page is admin panel
  const isAdmin = location.pathname === "/admin";

  // Function to add products to cart
  const handleAddToCart = (product) => {

    // Update cart items using previous state
    setCartItems((prevItems) => {

      // Check if product already exists in cart
      const existingProduct = prevItems.find(
        (item) => item.id === product.id
      );

      // If product exists, increase its quantity
      if (existingProduct) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // If product is new, add it with quantity 1
      return [
        ...prevItems,
        {
          ...product,
          quantity: 1
        }
      ];
    });

    // Open cart after adding product
    setIsCartOpen(true);
  };

  // Calculate total quantity of all cart products
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      {/* Hide announcement bar and navbar on checkout and admin pages */}
      {!isCheckout && !isAdmin && (
        <>
          <AnnouncementBar />

          {/* Navbar receives cart and login functions */}
          <Navbar
            onCartClick={() => setIsCartOpen(true)}
            cartCount={cartCount}
            onLoginClick={() => setShowLogin(true)}
          />
        </>
      )}

      {/* Define all application routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/myorders" element={<MyOrders />} />

        {/* Admin dashboard route */}
        <Route path="/admin" element={<AdminPanel />} />

        {/* Product category routes */}
        <Route path="/allproducts" element={<AllProduct />} />
        <Route path="/bags" element={<AllProduct />} />
        <Route path="/hoodies" element={<AllProduct />} />
        <Route path="/tees" element={<AllProduct />} />

        {/* Dynamic product detail route */}
        <Route
          path="/products/:id"
          element={
            <ProductDetail onAddToCart={handleAddToCart} />
          }
        />

        {/* Checkout page receives cart data and update function */}
        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        {/* Show NotFound page for invalid routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Hide footer on admin page */}
      {!isAdmin && <Footer />}

      {/* Render cart component outside routes */}
      {!isAdmin && (
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          setCartItems={setCartItems}
        />
      )}

      {/* Show login popup when showLogin is true */}
      {showLogin && (
        <LoginPopup
          onClose={() => setShowLogin(false)}
        />
      )}
    </>
  );
}

// Main App component
function App() {
  return (
    // BrowserRouter enables navigation without page reload
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

// Export App component for use in main.jsx
export default App;
