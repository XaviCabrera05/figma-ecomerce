import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoryGrid } from './components/CategoryGrid';
import { FeaturedMotorcycles } from './components/FeaturedMotorcycles';
import { PromoSection } from './components/PromoSection';
import { PopularProducts } from './components/PopularProducts';
import { Benefits } from './components/Benefits';
import { Footer } from './components/Footer';
import { MobileNavigation } from './components/MobileNavigation';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { ProductDetail } from './pages/ProductDetail';
import { UserProfile } from './pages/UserProfile';
import { Catalog } from './pages/Catalog';
import { Product } from './data/products';

type AuthModal = 'login' | 'register' | 'forgotPassword' | null;
type AppView = 'home' | 'catalog' | 'cart' | 'profile';

function AppContent() {
  const { isMobileView, isAuthenticated } = useApp();
  const [authModal, setAuthModal] = useState<AuthModal>(null);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showCatalog, setShowCatalog] = useState(false);
  const [catalogCategory, setCatalogCategory] = useState<string | undefined>();
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [lastOrderId, setLastOrderId] = useState('');

  const handleLoginClick = () => {
    if (isAuthenticated) {
      setShowProfile(true);
    } else {
      setAuthModal('login');
    }
  };

  const handleCatalogClick = (category?: string) => {
    setCatalogCategory(category);
    setShowCatalog(true);
    setCurrentView('catalog');
  };

  const handleCartClick = () => {
    setShowCart(true);
    setCurrentView('cart');
  };

  const handleProfileClick = () => {
    if (isAuthenticated) {
      setShowProfile(true);
      setCurrentView('profile');
    } else {
      setAuthModal('login');
    }
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = () => {
    const orderId = `ORD-${Date.now()}`;
    setLastOrderId(orderId);
    setShowCheckout(false);
    setShowOrderSuccess(true);
  };

  const handleOrderSuccessClose = () => {
    setShowOrderSuccess(false);
    setCurrentView('home');
  };

  const handleViewOrders = () => {
    setShowOrderSuccess(false);
    setShowProfile(true);
    setCurrentView('profile');
  };

  const handleMobileNavigate = (view: string) => {
    setCurrentView(view as AppView);
    switch (view) {
      case 'home':
        setShowCatalog(false);
        setShowCart(false);
        setShowProfile(false);
        break;
      case 'catalog':
        handleCatalogClick();
        break;
      case 'cart':
        handleCartClick();
        break;
      case 'profile':
        handleProfileClick();
        break;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        onLoginClick={handleLoginClick}
        onCartClick={handleCartClick}
        onProfileClick={handleProfileClick}
        onCatalogClick={handleCatalogClick}
      />

      {currentView === 'home' && (
        <>
          <HeroSection />
          <CategoryGrid />
          <FeaturedMotorcycles onProductClick={setSelectedProduct} />
          <PromoSection />
          <PopularProducts onProductClick={setSelectedProduct} />
          <Benefits />
          <Footer />
        </>
      )}

      {isMobileView && (
        <MobileNavigation
          activeView={currentView}
          onNavigate={handleMobileNavigate}
        />
      )}

      {authModal === 'login' && (
        <Login
          onClose={() => setAuthModal(null)}
          onSwitchToRegister={() => setAuthModal('register')}
          onForgotPassword={() => setAuthModal('forgotPassword')}
        />
      )}

      {authModal === 'register' && (
        <Register
          onClose={() => setAuthModal(null)}
          onSwitchToLogin={() => setAuthModal('login')}
        />
      )}

      {authModal === 'forgotPassword' && (
        <ForgotPassword
          onClose={() => setAuthModal(null)}
          onBack={() => setAuthModal('login')}
        />
      )}

      {showCart && (
        <Cart
          onClose={() => {
            setShowCart(false);
            setCurrentView('home');
          }}
          onCheckout={handleCheckout}
        />
      )}

      {showCheckout && (
        <Checkout
          onClose={() => {
            setShowCheckout(false);
            setCurrentView('home');
          }}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {showOrderSuccess && (
        <OrderSuccess
          orderId={lastOrderId}
          onClose={handleOrderSuccessClose}
          onViewOrders={handleViewOrders}
        />
      )}

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {showProfile && (
        <UserProfile
          onClose={() => {
            setShowProfile(false);
            setCurrentView('home');
          }}
        />
      )}

      {showCatalog && (
        <Catalog
          onClose={() => {
            setShowCatalog(false);
            setCurrentView('home');
          }}
          onProductClick={setSelectedProduct}
          initialCategory={catalogCategory}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}