import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ModernNavbar from '../components/ModernNavbar';
import Lenis from 'lenis';
import gsap from 'gsap';

export default function AboutPage() {
  const navigate = useNavigate();
  const mainRef = useRef();

  // Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis();
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // Entry Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-hero', {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.3
      });
      
      gsap.from('.reveal-card', {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        delay: 0.8
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} style={{ 
      width: '100vw', 
      minHeight: '100vh', 
      background: '#02040a',
      color: '#fff',
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      overflowX: 'hidden',
      position: 'relative'
    }}>
      {/* Immersive Space Background */}
      <NebulaBackground />

      <ModernNavbar active="ABOUT" showExplore={false} />

      <main style={{ 
        position: 'relative', 
        zIndex: 10, 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '12rem 2rem 10rem' 
      }}>
        
        {/* 1. HERO SECTION */}
        <header style={{ textAlign: 'center', marginBottom: '8rem' }} className="reveal-hero">
          <h1 style={{ 
            fontSize: 'max(5vw, 3rem)', 
            fontWeight: 800, 
            letterSpacing: '-0.02em',
            margin: '0 0 1rem',
            background: 'linear-gradient(to bottom, #fff 30%, rgba(255,255,255,0.5) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            About Our Mission
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: 'rgba(200, 220, 255, 0.6)', 
            letterSpacing: '0.1em',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            To expand human understanding and inspire the next generation of space explorers through immersive digital experiences.
          </p>
        </header>

        {/* 2. DESCRIPTION SECTION */}
        <section style={{ marginBottom: '10rem' }} className="reveal-card">
          <MagneticCard variant="wide">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '1px', background: '#00ccff' }} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '0.3em', color: '#00ccff', textTransform: 'uppercase' }}>Our Purpose</span>
              </div>
              <p style={{ 
                fontSize: '1.15rem', 
                lineHeight: 1.8, 
                color: 'rgba(255,255,255,0.85)',
                fontWeight: 300
              }}>
                This project was born from a deep passion for the silent majesty of the cosmos. We believe that space exploration should be more than just static data; it should be a living, breathing interface that anyone can touch. By combining advanced 3D rendering with cinematic UI design, we transform planetary data into an educational odyssey that bridges the gap between technology and the infinite.
              </p>
            </div>
          </MagneticCard>
        </section>

        {/* 3. CREW SECTION */}
        <section style={{ marginBottom: '10rem' }}>
          <h2 className="reveal-card" style={{ 
            fontSize: '1rem', 
            letterSpacing: '0.4em', 
            textAlign: 'center', 
            marginBottom: '4rem',
            color: '#fff',
            textTransform: 'uppercase',
            opacity: 0.5
          }}>
            Meet The Crew
          </h2>
          
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            justifyContent: 'center', 
            alignItems: 'stretch', // Changed to stretch to help with centering and uniform height
            gap: '2.5rem',
            width: '100%',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            <CrewMemberCard 
              name="Shubham Malakar" 
              role="UI/UX Designer" 
              img="/avatars/shubham.jpg" 
              delay={0}
            />
            <CrewMemberCard 
              name="Aritra Roy" 
              role="UI/UX & Frontend" 
              img="/avatars/aritra.jpg" 
              delay={0.1}
            />
            <CrewMemberCard 
              name="Sayan Banik" 
              role="Backend Developer" 
              img="/avatars/sayan.jpg" 
              delay={0.2}
            />
            <CrewMemberCard 
              name="Sudipto Saha" 
              role="Database Specialist" 
              img="/avatars/sudipto.jpg" 
              delay={0.3}
            />
          </div>
        </section>

        {/* FOOTER CALL TO ACTION */}
        <footer style={{ textAlign: 'center', paddingTop: '4rem' }} className="reveal-card">
            <button 
                onClick={() => navigate('/explore')}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(0, 204, 255, 0.4)',
                  color: '#00ccff',
                  padding: '1.2rem 4rem',
                  borderRadius: '100px',
                  fontSize: '0.85rem',
                  letterSpacing: '0.3em',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(0, 204, 255, 0.1)';
                  e.currentTarget.style.borderColor = '#00ccff';
                  e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 204, 255, 0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(0, 204, 255, 0.4)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
            >
                Return to Orbit
            </button>
        </footer>
      </main>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          @keyframes glow {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.6; }
          }
        `}
      </style>
    </div>
  );
}

function NebulaBackground() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      {/* Deep Space Gradient */}
      <div style={{ 
        position: 'absolute', inset: 0, 
        background: 'radial-gradient(circle at 20% 30%, #151a3a 0%, #02040a 60%)' 
      }} />
      
      {/* Animated Nebula 1 */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-10%', width: '60%', height: '60%',
        background: 'radial-gradient(circle, rgba(100, 50, 255, 0.08) 0%, transparent 70%)',
        filter: 'blur(100px)',
        animation: 'float 25s infinite ease-in-out'
      }} />

      {/* Animated Nebula 2 */}
      <div style={{
        position: 'absolute', bottom: '-20%', left: '-5%', width: '50%', height: '50%',
        background: 'radial-gradient(circle, rgba(0, 200, 255, 0.05) 0%, transparent 70%)',
        filter: 'blur(100px)',
        animation: 'float 30s infinite ease-in-out reverse'
      }} />

      {/* Tiny Stars Layer */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(1px 1px at 25px 35px, #fff, rgba(0,0,0,0)), radial-gradient(1px 1px at 150px 250px, #fff, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 350px 120px, #fff, rgba(0,0,0,0)), radial-gradient(1px 1px at 500px 350px, #fff, rgba(0,0,0,0))',
        backgroundSize: '800px 800px',
        opacity: 0.4
      }} />
    </div>
  );
}

function MagneticCard({ children, variant = 'standard' }) {
  const cardRef = useRef();
  
  const onMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 25;
    const rotateY = (centerX - x) / 25;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000
    });
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="reveal-card"
      style={{
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '32px',
        padding: variant === 'wide' ? '4rem' : '3rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        transition: 'border-color 0.3s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '320px',
        minHeight: '400px'
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0, 204, 255, 0.3)'}
    >
      {children}
    </div>
  );
}

function CrewMemberCard({ name, role, img, delay }) {
  return (
    <MagneticCard>
      <div style={{ 
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%'
      }}>
        <div style={{ 
          width: '220px', 
          height: '220px', 
          marginBottom: '2rem',
          borderRadius: '16px',
          border: '2px solid rgba(0, 204, 255, 0.4)',
          padding: '4px',
          background: 'rgba(0,0,0,0.3)',
          boxShadow: '0 0 30px rgba(0, 204, 255, 0.15)',
          overflow: 'hidden',
          flexShrink: 0
        }}>
          <img src={img} alt={name} style={{ width: '100%', height: '100%', borderRadius: '12px', objectFit: 'cover' }} />
        </div>
        <h3 style={{ 
          fontSize: '1.4rem', 
          fontWeight: 600, 
          margin: '0 0 0.5rem', 
          letterSpacing: '0.05em',
          whiteSpace: 'nowrap',
          color: '#fff',
          width: '100%',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>{name}</h3>
        <p style={{ 
          fontSize: '0.85rem', 
          color: '#00ccff', 
          textTransform: 'uppercase', 
          letterSpacing: '0.2em', 
          fontWeight: 500,
          whiteSpace: 'nowrap',
          width: '100%',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>{role}</p>
      </div>
    </MagneticCard>
  );
}

// Simple wrapper for the first profile to match original list request
function CrewProfile({ name, role, img }) {
  return <CrewMemberCard name={name} role={role} img={img} />;
}
