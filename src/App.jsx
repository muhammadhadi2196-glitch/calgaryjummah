import { Suspense, lazy, Component, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import useCursor from './hooks/useCursor';

gsap.registerPlugin(ScrollTrigger);

const MosqueDetailPage = lazy(() => import('./pages/MosqueDetailPage'));
const DailyPrayersPage = lazy(() => import('./pages/DailyPrayersPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '80px 40px', textAlign: 'center', fontFamily: 'Inter', color: '#6b6560' }}>
          <p style={{ fontFamily: 'Cormorant Garamond', fontSize: '28px', marginBottom: '12px', color: '#0c0c0c', fontWeight: 300 }}>
            Couldn't load prayer times
          </p>
          <p style={{ fontSize: '14px', fontWeight: 300 }}>
            Please check your connection and refresh the page.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function LoadingFallback() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', background: '#faf8f4' }}>
      <span style={{ fontFamily: 'Cormorant Garamond', fontSize: '24px', color: '#c9a84c', fontStyle: 'italic', fontWeight: 300 }}>
        Loading…
      </span>
    </div>
  );
}

function AppInner() {
  const location = useLocation();
  useCursor();

  // Refresh ScrollTrigger on route change
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return (
    <>
      <div id="cursor-dot" style={{ opacity: 0 }} />
      <ScrollToTop />
      <PageTransition />
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/mosque/:id"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <MosqueDetailPage />
              </Suspense>
            }
          />
          <Route
            path="/daily-prayers"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <DailyPrayersPage />
              </Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <AppInner />
      </ErrorBoundary>
    </BrowserRouter>
  );
}
