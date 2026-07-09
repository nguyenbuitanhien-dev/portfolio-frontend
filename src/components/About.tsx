'use client';

import React from 'react';
import { MapPin, Mail, Phone, GraduationCap } from 'lucide-react';
import { Profile, Education } from '@/types';

interface AboutProps {
  profile: Profile;
  educations: Education[];
  sectionRef: (el: HTMLElement | null) => void;
}

export default function About({ profile, educations, sectionRef }: AboutProps) {
  return (
    <section id="about" className="animated-section" ref={sectionRef}>
      <div className="radial-glow left"></div>
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Introduction</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="grid-2">
          <div>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--primary-hover)' }}>
              Professional Objective
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem', textAlign: 'justify' }}>
              {profile.objective}
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <MapPin size={18} style={{ color: 'var(--primary)' }} />
                <span style={{ color: 'var(--text-secondary)' }}>{profile.location}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Mail size={18} style={{ color: 'var(--primary)' }} />
                <span style={{ color: 'var(--text-secondary)' }}>{profile.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Phone size={18} style={{ color: 'var(--primary)' }} />
                <span style={{ color: 'var(--text-secondary)' }}>{profile.phone}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <GraduationCap style={{ color: 'var(--primary)' }} /> Education
            </h3>

            {educations.map((edu, index) => (
              <div key={edu.id || index} className="card" style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{edu.schoolName}</h4>
                <p style={{ color: 'var(--primary-hover)', fontWeight: 500, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                  {edu.major}
                </p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <span>
                    {new Date(edu.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - {new Date(edu.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                  <span style={{ 
                    background: 'rgba(16,185,129,0.1)', 
                    color: 'var(--accent-emerald)', 
                    padding: '0.2rem 0.6rem', 
                    borderRadius: '4px',
                    fontWeight: 600
                  }}>
                    GPA: {edu.gpa}/{edu.gpaScale}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
