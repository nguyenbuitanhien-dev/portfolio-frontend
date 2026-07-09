'use client';

import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '@/types';

interface ProjectsProps {
  projects: Project[];
  handleViewProject: (id?: string) => Promise<void>;
  sectionRef: (el: HTMLElement | null) => void;
}

export default function Projects({ projects, handleViewProject, sectionRef }: ProjectsProps) {
  return (
    <section id="projects" className="animated-section" ref={sectionRef}>
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div>
          {projects.map((proj, index) => (
            <div 
              key={proj.id || index} 
              className={`project-block ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="project-visual" onClick={() => handleViewProject(proj.id)}>
                <div className="project-visual-overlay"></div>
                <div style={{ zIndex: 1, textAlign: 'center', padding: '2rem' }}>
                  <h4 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem', color: '#ffffff' }}>
                    {proj.name}
                  </h4>
                  <p style={{ color: 'var(--primary-hover)', fontWeight: 600 }}>{proj.role}</p>
                  {proj.views !== undefined && (
                    <span style={{ 
                      display: 'inline-block',
                      fontSize: '0.8rem', 
                      color: 'var(--text-muted)', 
                      marginTop: '1.5rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px'
                    }}>
                      {proj.views} views
                    </span>
                  )}
                </div>
              </div>

              {/* Left/Right Details Text */}
              <div>
                <span style={{ color: 'var(--primary-hover)', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase' }}>
                  Featured Project
                </span>
                <h3 style={{ fontSize: '2rem', marginTop: '0.25rem', marginBottom: '1rem' }}>
                  {proj.name}
                </h3>
                
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.98rem', textAlign: 'justify' }}>
                  {proj.description}
                </p>

                <div className="project-tech-tags">
                  {proj.techStack?.map((tech, i) => (
                    <span key={i} className="badge">{tech}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <a 
                    href={proj.projectUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-primary"
                    onClick={() => handleViewProject(proj.id)}
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a 
                    href={proj.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary"
                    onClick={() => handleViewProject(proj.id)}
                  >
                    <Github size={16} /> Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
