'use client';

import React from 'react';
import { Profile } from '@/types';

interface HeroProps {
  profile: Profile;
  typingText: string;
}

export default function Hero({ profile, typingText }: HeroProps) {
  const firstName = profile.fullName ? profile.fullName.split(' ')[0] : '';

  return (
    <header id="home" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden', paddingTop: '5rem' }}>
      {/* Purple radial glows */}
      <div style={{
        position: 'absolute', width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
        top: '5%', right: '-100px', zIndex: 0, pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(109,40,217,0.1) 0%, transparent 70%)',
        bottom: '10%', left: '-100px', zIndex: 0, pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>

        {/* === TOP ROW: Avatar Left | Greeting + Title Right === */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: '3rem',
          alignItems: 'center',
          marginBottom: '4rem'
        }}>
          {/* Avatar with glow */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <div style={{
              position: 'absolute', width: '320px', height: '320px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
              filter: 'blur(20px)',
              animation: 'pulseGlow 4s infinite alternate'
            }} />
            <img
              src={profile.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=portfolio'}
              alt={profile.fullName}
              style={{
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid rgba(139,92,246,0.35)',
                boxShadow: '0 0 50px rgba(139,92,246,0.2)',
                position: 'relative',
                zIndex: 2
              }}
            />
            {/* Callout - floating text + curved arrow like reference image */}
            <div style={{
              position: 'absolute',
              top: '-30px',
              right: '-80px',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              pointerEvents: 'none'
            }}>
              {/* Text label */}
              <p style={{
                fontSize: '1rem',
                fontWeight: 500,
                color: '#e2d9f3',
                whiteSpace: 'nowrap',
                marginBottom: '4px',
                letterSpacing: '0.01em',
                fontFamily: "'Outfit', sans-serif",
              }}>
                Hello! I Am{' '}
                <span style={{
                  background: 'linear-gradient(90deg, #a78bfa, #8b5cf6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 700,
                }}>
                  {profile.fullName}
                </span>
              </p>
              {/* Curved arrow SVG pointing down-left to avatar */}
              <svg
                width="90"
                height="70"
                viewBox="0 0 90 70"
                fill="none"
                style={{ marginLeft: '10px' }}
              >
                <path
                  d="M 75 5 C 60 10, 20 20, 10 58"
                  stroke="#a78bfa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Arrowhead at bottom-left */}
                <path
                  d="M 10 58 L 4 46 M 10 58 L 22 52"
                  stroke="#a78bfa"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Right: intro text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', fontWeight: 400 }}>
              A Developer who
            </p>
            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              color: '#ffffff'
            }}>
              Builds things for{' '}
              <span style={{
                position: 'relative',
                display: 'inline-block',
                color: 'var(--primary)'
              }}>
                the web
                <svg
                  viewBox="0 0 200 20"
                  style={{
                    position: 'absolute',
                    bottom: '-6px',
                    left: 0,
                    width: '100%',
                    height: '12px',
                    overflow: 'visible'
                  }}
                >
                  <ellipse cx="100" cy="10" rx="98" ry="7" fill="none" stroke="rgba(139,92,246,0.5)" strokeWidth="2" />
                </svg>
              </span>
              ...
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.25rem' }}>
              Because if the product does not impress you, what else can?
            </p>
          </div>
        </div>

        {/* === BOTTOM ROW: Full-width typing title + description + buttons === */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '3rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          alignItems: 'flex-start'
        }}>
          {/* Left: big typing heading */}
          <div>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: '#ffffff'
            }}>
              I&apos;m a{' '}
              <span
                className="typing-cursor"
                style={{ color: 'var(--primary-hover)' }}
              >
                {typingText}
              </span>
            </h2>
            {profile.title && (
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', fontSize: '0.95rem' }}>
                Currently working as a{' '}
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{profile.title}</span>
              </p>
            )}
          </div>

          {/* Right: objective + CTA buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1rem',
              lineHeight: 1.7
            }}>
              {profile.objective || 'A passionate developer who creates meaningful and delightful digital products that balance user needs and business goals.'}
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">View My Projects</a>
              <a href="#contact" className="btn btn-secondary">Let&apos;s Talk</a>
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes pulseGlow {
          0% { transform: scale(0.95); opacity: 0.8; }
          100% { transform: scale(1.08); opacity: 1; }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        .typing-cursor::after {
          content: '|';
          color: var(--primary);
          animation: blink 0.8s infinite;
        }
        @media (max-width: 768px) {
          .hero-top-row { grid-template-columns: 1fr !important; }
          .hero-bottom-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </header>
  );
}
