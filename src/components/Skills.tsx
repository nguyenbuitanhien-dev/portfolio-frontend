'use client';

import React from 'react';
import { Code, Cpu, Layers, Database, Terminal } from 'lucide-react';
import { Skill } from '@/types';

interface SkillsProps {
  skills: Skill[];
  sectionRef: (el: HTMLElement | null) => void;
}

export default function Skills({ skills, sectionRef }: SkillsProps) {
  // Grouping logic inside the component
  const groupSkills = () => {
    const categories: Record<string, Skill[]> = {
      'Languages': [],
      'Frontend': [],
      'Backend': [],
      'Database & Tools': [],
      'Others': []
    };

    skills.forEach(skill => {
      if (skill.category === 'LANGUAGE') categories['Languages'].push(skill);
      else if (skill.category === 'FRONTEND') categories['Frontend'].push(skill);
      else if (skill.category === 'BACKEND') categories['Backend'].push(skill);
      else if (skill.category === 'DATABASE_TOOLS') categories['Database & Tools'].push(skill);
      else categories['Others'].push(skill);
    });

    return categories;
  };

  const skillGroups = groupSkills();

  return (
    <section id="skills" className="animated-section" ref={sectionRef} style={{ background: 'rgba(255, 255, 255, 0.01)' }}>
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Excellence</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          
          {/* Column 1: Core dev languages and libraries */}
          <div>
            {['Languages', 'Backend'].map(cat => (
              <div key={cat}>
                <h3 className="skills-group-title">
                  {cat === 'Languages' ? <Code size={18} style={{ color: 'var(--primary)' }} /> : <Cpu size={18} style={{ color: 'var(--primary)' }} />}
                  {cat}
                </h3>
                <div className="skills-pills-container">
                  {skillGroups[cat]?.map((skill, index) => (
                    <span key={skill.id || index} className="skill-pill">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Column 2: Frontend framework & database tools */}
          <div>
            {['Frontend', 'Database & Tools', 'Others'].map(cat => (
              <div key={cat}>
                <h3 className="skills-group-title">
                  {cat === 'Frontend' ? <Layers size={18} style={{ color: 'var(--primary)' }} /> : 
                   cat === 'Database & Tools' ? <Database size={18} style={{ color: 'var(--primary)' }} /> : 
                   <Terminal size={18} style={{ color: 'var(--primary)' }} />}
                  {cat}
                </h3>
                <div className="skills-pills-container">
                  {skillGroups[cat]?.map((skill, index) => (
                    <span key={skill.id || index} className="skill-pill">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
