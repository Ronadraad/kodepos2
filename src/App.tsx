import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { CartProvider } from './contexts/CartContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { OrderProvider } from './contexts/OrderContext';
import { WishlistDrawer } from './components/WishlistDrawer';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ScrollToTop } from './components/ScrollToTop';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { MotionConfig } from 'framer-motion';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Faq } from './pages/Faq';
import { Legal } from './pages/Legal';
import { OrderDetail, Orders } from './pages/Orders';
import { NotFound } from './pages/NotFound';

function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster position="top-center" richColors closeButton theme={theme} />;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
    <ThemeProvider>
    <BrowserRouter>
      <CartProvider>
      <OrderProvider>
      <WishlistProvider>
        <SmoothScroll />
        <ScrollToTop />
        <div className="flex min-h-screen w-full flex-col bg-cream font-sans text-ink">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/katalog" element={<Catalog />} />
              <Route path="/produk/:id" element={<ProductDetail />} />
              <Route path="/layanan" element={<Services />} />
              <Route path="/layanan/:slug" element={<ServiceDetail />} />
              <Route path="/tentang" element={<About />} />
              <Route path="/pesanan" element={<Orders />} />
              <Route path="/pesanan/:number" element={<OrderDetail />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/kontak" element={<Contact />} />
              <Route path="/kebijakan-privasi" element={<Legal type="privacy" />} />
              <Route path="/syarat-ketentuan" element={<Legal type="terms" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <CartDrawer />
        <WishlistDrawer />
        <CheckoutModal />
        <WhatsAppFloat />
        <ThemedToaster />
      </WishlistProvider>
      </OrderProvider>
      </CartProvider>
    </BrowserRouter>
    </ThemeProvider>
    </MotionConfig>);

}