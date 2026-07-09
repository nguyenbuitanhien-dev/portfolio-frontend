'use client';

import React from 'react';
import { Code } from 'lucide-react';
import { Profile } from '@/types';

interface FooterProps {
  profile: Profile;
}

export default function Footer({ profile }: FooterProps) {
  return (
    <footer style={{ 
      borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
      padding: '2.5rem 0', 
      textAlign: 'center',
      background: 'rgba(0,0,0,0.3)'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap',
        gap: '1rem' 
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} {profile.fullName}. All rights reserved.
        </p>
        <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }} title="Developer Portfolio">
          <Code size={18} />
        </div>
      </div>
    </footer>
  );
}
