'use client';

import React from 'react';
import { Menu, X } from 'lucide-react';
import { Profile } from '@/types';

interface NavbarProps {
  scrolled: boolean;
  profile: Profile;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Navbar({ scrolled, profile, mobileMenuOpen, setMobileMenuOpen }: NavbarProps) {
  const initials = profile.fullName ? profile.fullName.split(' ').map(n => n[0]).join('') : 'P';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="navbar-brand">
          {initials}
        </a>
        
        <div className="hidden-mobile">
          <div className="navbar-links">
            <a href="#home" className="navbar-link">Home</a>
            <a href="#about" className="navbar-link">About</a>
            <a href="#skills" className="navbar-link">Skills</a>
            <a href="#projects" className="navbar-link">Projects</a>
            <a href="#contact" className="navbar-link">Contact</a>
          </div>
        </div>

        {/* Mobile hamburger icon */}
        <div className="show-mobile" style={{ display: 'none' }}>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '4.5rem',
          left: 0,
          width: '100%',
          background: 'rgba(10,10,10,0.95)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          padding: '2rem',
          borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}>
          <a href="#home" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#skills" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Skills</a>
          <a href="#projects" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          <a href="#contact" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}
