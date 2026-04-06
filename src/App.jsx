import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import IntroPage from './pages/IntroPage';
import ExplorePage from './pages/ExplorePage';
import AboutPage from './pages/AboutPage';
import { useEffect } from 'react';

function SessionGuard({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const hasSeen = sessionStorage.getItem('hasSeenIntro');
    if (!hasSeen && location.pathname !== '/') {
      console.log('Force redirecting to Intro for new session...');
      navigate('/', { replace: true });
    }
  }, [navigate, location]);

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <SessionGuard>
        <Routes>
          <Route path="/" element={<IntroPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SessionGuard>
    </BrowserRouter>
  );
}
