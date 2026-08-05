import { useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Nav from './components/Nav';
import PrivateRoute from './components/PrivateRoute';
import About from './pages/About';
import Resources from './pages/Resources';
import Login from './pages/Login';
import Trips from './pages/Trips';
import TripDetail from './pages/TripDetail';
import Profile from './pages/Profile';
import PositioningHome from './pages/positioning/PositioningHome';
import StaticDemo from './pages/positioning/StaticDemo';
import RelativeDemo from './pages/positioning/RelativeDemo';
import AbsoluteDemo from './pages/positioning/AbsoluteDemo';
import FixedDemo from './pages/positioning/FixedDemo';
import StickyDemo from './pages/positioning/StickyDemo';
import StackingDemo from './pages/positioning/StackingDemo';
import Playground from './pages/positioning/Playground';
import { trackPageView } from './analytics';

const pageMetadata = [
  { match: (pathname) => pathname === '/', title: 'About | Bryce Kennedy', description: 'Bryce Kennedy — software engineer.' },
  { match: (pathname) => pathname === '/login', title: 'Private Access | Bryce Kennedy', description: 'Sign in to access restricted content.' },
  { match: (pathname) => pathname === '/profile', title: 'Profile | Bryce Kennedy', description: 'Manage your Bryce Kennedy profile.' },
  { match: (pathname) => pathname === '/trips', title: 'Trips | Bryce Kennedy', description: 'Travel plans and trip guides.' },
  { match: (pathname) => pathname.startsWith('/trips/'), title: 'Trip Detail | Bryce Kennedy', description: 'Detailed travel plans and recommendations.' },
  { match: (pathname) => pathname === '/resources', title: 'Resources | Bryce Kennedy', description: 'Web development guides, references, and interactive tools.' },
  { match: (pathname) => pathname.startsWith('/resources/positioning'), title: 'CSS Positioning | Bryce Kennedy', description: 'Interactive CSS positioning references and demos.' },
];

function PageAnalytics() {
  const location = useLocation();
  const trackedLocation = useRef('');

  useEffect(() => {
    const locationKey = `${location.pathname}${location.search}`;
    if (trackedLocation.current === locationKey) return;
    trackedLocation.current = locationKey;

    const metadata = pageMetadata.find((page) => page.match(location.pathname));
    const title = metadata?.title ?? 'Bryce Kennedy';

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      metadata?.description ?? 'Bryce Kennedy — software engineer.',
    );
    trackPageView({
      path: `${location.pathname}${location.search}`,
      title,
    });
  }, [location.pathname, location.search]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PageAnalytics />
        <div className="app-wrapper">
          <Nav />
          <main className="page-content">
            <Routes>
              <Route path="/" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/trips" element={
                <PrivateRoute permission="trips">
                  <Trips />
                </PrivateRoute>
              } />
              <Route path="/trips/:tripSlug" element={
                <PrivateRoute permission="trips">
                  <TripDetail />
                </PrivateRoute>
              } />
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/positioning" element={<PositioningHome />} />
              <Route path="/resources/positioning/static" element={<StaticDemo />} />
              <Route path="/resources/positioning/relative" element={<RelativeDemo />} />
              <Route path="/resources/positioning/absolute" element={<AbsoluteDemo />} />
              <Route path="/resources/positioning/fixed" element={<FixedDemo />} />
              <Route path="/resources/positioning/sticky" element={<StickyDemo />} />
              <Route path="/resources/positioning/stacking" element={<StackingDemo />} />
              <Route path="/resources/positioning/playground" element={<Playground />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
