import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Nav from './components/Nav';
import PrivateRoute from './components/PrivateRoute';
import About from './pages/About';
import Projects from './pages/Projects';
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

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          <Nav />
          <main className="page-content">
            <Routes>
              <Route path="/" element={<About />} />
              <Route path="/projects" element={<Projects />} />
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
