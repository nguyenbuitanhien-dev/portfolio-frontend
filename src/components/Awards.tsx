'use client';

import React from 'react';
import { Award as AwardIcon } from 'lucide-react';
import { Award } from '@/types';

interface AwardsProps {
  awards: Award[];
  sectionRef: (el: HTMLElement | null) => void;
}

export default function Awards({ awards, sectionRef }: AwardsProps) {
  return (
    <section id="awards" className="animated-section" ref={sectionRef} style={{ background: 'rgba(255, 255, 255, 0.01)' }}>
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Honors</span>
          <h2 className="section-title">Awards & Research</h2>
        </div>

        <div className="grid-2">
          {awards.map((award, index) => (
            <div key={award.id || index} className="card" style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ 
                background: 'rgba(139, 92, 246, 0.1)', 
                padding: '1rem', 
                borderRadius: '0.75rem', 
                height: 'fit-content',
                border: '1px solid rgba(139, 92, 246, 0.2)' 
              }}>
                <AwardIcon size={28} style={{ color: 'var(--primary)' }} />
              </div>
              
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary-hover)', fontWeight: 600 }}>
                  {new Date(award.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
                
                <h3 style={{ fontSize: '1.3rem', margin: '0.25rem 0' }}>{award.title}</h3>
                <p style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.75rem' }}>
                  {award.organization}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  {award.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
