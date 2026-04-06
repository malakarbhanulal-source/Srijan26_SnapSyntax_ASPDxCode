import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ModernNavbar({ active = 'EXPLORE', onExploreClick = null, showExplore = true }) {
  const navigate = useNavigate();

  const handleExplore = () => {
    if (onExploreClick) onExploreClick();
    else navigate('/explore');
  };

  const navItems = [
    { name: 'Home', path: '/explore' },
    { name: 'Books', path: '#' },
    { name: 'News', path: '#' },
    { name: 'Celestial Events', path: '#' },
    { name: 'Research', path: '#' },
    { name: 'About', path: '/about' }
  ];

  return (
    <>
      <style>
        {`
          @keyframes navEntry {
            0% { opacity: 0; transform: translateY(-40px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .glass-nav-pill {
            position: fixed;
            top: 2rem;
            left: 2.5rem;
            right: 2.5rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.8rem 1.5rem 0.8rem 2.5rem;
            background: rgba(10, 15, 30, 0.35);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 50px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
            z-index: 1000;
            font-family: 'Segoe UI', system-ui, sans-serif;
            pointer-events: auto;
            animation: navEntry 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
          }
          .explore-btn-nav {
            padding: 0.6rem 1.8rem;
            border-radius: 30px;
            background: rgba(0, 255, 255, 0.05);
            border: 1px solid rgba(0, 255, 255, 0.3);
            color: rgba(200, 255, 255, 0.95);
            font-size: 0.82rem;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.15em;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 0 15px rgba(0, 255, 255, 0.15), inset 0 0 8px rgba(0, 255, 255, 0.05);
          }
          .explore-btn-nav:hover {
            background: rgba(0, 255, 255, 0.15);
            border-color: rgba(0, 255, 255, 0.8);
            box-shadow: 0 0 25px rgba(0, 255, 255, 0.4), inset 0 0 12px rgba(0, 255, 255, 0.2);
            color: #ffffff;
            text-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
          }
          .nav-link-item {
            text-decoration: none;
            font-size: 0.78rem;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            transition: all 0.3s ease;
            cursor: pointer;
          }
        `}
      </style>

      <nav className="glass-nav-pill">
        {/* Links */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href="#" 
              className="nav-link-item"
              onClick={(e) => { 
                e.preventDefault(); 
                if (item.path !== '#') navigate(item.path); 
              }} 
              style={{
                color: (active === item.name.toUpperCase() || (active === 'EXPLORE' && item.name === 'Home')) ? '#ffffff' : 'rgba(180, 200, 230, 0.65)',
                fontWeight: (active === item.name.toUpperCase() || (active === 'EXPLORE' && item.name === 'Home')) ? 500 : 400,
                textShadow: (active === item.name.toUpperCase() || (active === 'EXPLORE' && item.name === 'Home')) ? '0 0 10px rgba(80, 160, 255, 0.6)' : 'none'
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.color = '#ffffff'; 
                e.currentTarget.style.textShadow = '0 0 12px rgba(100, 180, 255, 0.8)'; 
              }} 
              onMouseLeave={e => { 
                if (active !== item.name.toUpperCase() && !(active === 'EXPLORE' && item.name === 'Home')) {
                  e.currentTarget.style.color = 'rgba(180, 200, 230, 0.65)'; 
                  e.currentTarget.style.textShadow = 'none'; 
                }
              }}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Explore CTA */}
        {showExplore && (
          <button 
            className="explore-btn-nav" 
            onClick={handleExplore}
          >
            Explore
          </button>
        )}
      </nav>
    </>
  );
}
