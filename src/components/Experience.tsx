'use client';

import React from 'react';
import { Project } from '@/types';

interface ExperienceProps {
  projects: Project[];
  sectionRef: (el: HTMLElement | null) => void;
}

export default function Experience({ projects, sectionRef }: ExperienceProps) {
  return (
    <section id="experience" className="animated-section" ref={sectionRef}>
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Journey</span>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          {projects.map((proj, index) => (
            <div key={proj.id || index} className="card experience-card-grid">
              <div className="experience-date">
                {new Date(proj.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - {new Date(proj.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </div>
              
              <div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.25rem' }}>{proj.name}</h3>
                <p style={{ color: 'var(--primary-hover)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '1rem' }}>
                  {proj.role}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {proj.description}
                </p>
                
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>
                  Contributions & Highlights:
                </h4>
                <ul className="project-highlight-list" style={{ marginTop: 0 }}>
                  {proj.highlights?.map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>

                <div className="project-tech-tags" style={{ marginTop: '1.5rem' }}>
                  {proj.techStack?.map((tech, i) => (
                    <span key={i} className="badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
