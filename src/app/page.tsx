'use client';

import React, { useState, useEffect, useRef } from 'react';
import { profileApi, crud, publicContactApi } from '@/lib/api';
import { Profile, Education, Skill, Project, Award, SocialLink } from '@/types';

// Subcomponents import
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Awards from '@/components/Awards';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const EMPTY_PROFILE: Profile = {
  fullName: '',
  title: '',
  phone: '',
  email: '',
  githubUrl: '',
  linkedinUrl: '',
  location: '',
  objective: '',
  avatarUrl: ''
};

export default function HomePage() {
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [educations, setEducations] = useState<Education[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [awards, setAwards] = useState<Award[]>([]);
  const [socials, setSocials] = useState<SocialLink[]>([]);

  const [typingText, setTypingText] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  // Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // Load Data from Spring Boot backend
  useEffect(() => {
    const fetchData = async () => {
      setPageLoading(true);
      try {
        const [profileData, eduData, skillsData, projData, awardsData, socialsData] = await Promise.allSettled([
          profileApi.get(),
          crud<Education>('education').getAll(),
          crud<Skill>('skills').getAll(),
          crud<Project>('projects').getAll(),
          crud<Award>('awards').getAll(),
          crud<SocialLink>('social-links').getAll()
        ]);

        if (profileData.status === 'fulfilled' && profileData.value) {
          setProfile(profileData.value);
        }
        if (eduData.status === 'fulfilled' && eduData.value) {
          setEducations(eduData.value);
        }
        if (skillsData.status === 'fulfilled' && skillsData.value) {
          setSkills(skillsData.value.sort((a, b) => a.sortOrder - b.sortOrder));
        }
        if (projData.status === 'fulfilled' && projData.value) {
          setProjects(projData.value.sort((a, b) => a.sortOrder - b.sortOrder));
        }
        if (awardsData.status === 'fulfilled' && awardsData.value) {
          setAwards(awardsData.value);
        }
        if (socialsData.status === 'fulfilled' && socialsData.value) {
          setSocials(socialsData.value.sort((a, b) => a.sortOrder - b.sortOrder));
        }
      } catch (e) {
        console.error('Data fetch completed with errors.', e);
      } finally {
        setPageLoading(false);
      }
    };
    fetchData();
  }, []);

  // Navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typing rotating effect for titles
  useEffect(() => {
    if (pageLoading || !profile.fullName) return;

    const rotatingTitles = [
      profile.title || "Fullstack Developer",
      "Java Backend Developer",
      "React/Next.js Developer"
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: NodeJS.Timeout;

    const tick = () => {
      const currentTitle = rotatingTitles[titleIndex % rotatingTitles.length];
      if (isDeleting) {
        setTypingText(currentTitle.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setTypingText(currentTitle.substring(0, charIndex + 1));
        charIndex++;
      }

      let speed = isDeleting ? 30 : 80;
      if (!isDeleting && charIndex === currentTitle.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex++;
        speed = 400;
      }

      timer = setTimeout(tick, speed);
    };

    tick();
    return () => clearTimeout(timer);
  }, [profile.title, pageLoading]);

  // Intersection Observer for scroll animation
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (pageLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sectionRefs.current.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, [projects, educations, skills, pageLoading]);

  // Handle Project View Increment
  const handleViewProject = async (id?: string) => {
    if (!id) return;
    try {
      await crud<Project>('projects').getById(id);
      setProjects(prev => prev.map(p => {
        if (p.id === id) {
          return { ...p, views: (p.views || 0) + 1 };
        }
        return p;
      }));
    } catch (e) {
      console.error('Failed to increment views', e);
    }
  };

  // Submit Contact Message Form
  const handleSubmitMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formSubject || !formMessage) return;

    setFormStatus('sending');
    try {
      await publicContactApi.send({
        name: formName,
        email: formEmail,
        subject: formSubject,
        message: formMessage
      });
      setFormStatus('success');
      setFormName('');
      setFormEmail('');
      setFormSubject('');
      setFormMessage('');
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (err) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  if (pageLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#030712',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '2rem',
        fontFamily: "'Outfit', 'Inter', sans-serif",
      }}>
        {/* Animated spinner */}
        <div style={{ position: 'relative', width: '72px', height: '72px' }}>
          {/* Outer ring - spinning */}
          <div style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '3px solid transparent',
            borderTopColor: '#8b5cf6',
            borderRightColor: '#7c3aed',
            animation: 'spin 1s linear infinite',
          }} />
          {/* Middle ring - slower reverse spin */}
          <div style={{
            position: 'absolute',
            inset: '10px',
            borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: 'rgba(167,139,250,0.5)',
            animation: 'spinReverse 1.5s linear infinite',
          }} />
          {/* Center dot */}
          <div style={{
            position: 'absolute',
            inset: '28px',
            borderRadius: '50%',
            background: '#8b5cf6',
            boxShadow: '0 0 16px rgba(139,92,246,0.8)',
            animation: 'pulse 1.5s ease-in-out infinite',
          }} />
        </div>

        {/* Text */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p style={{ color: '#e2d9f3', fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.01em' }}>
            Loading Portfolio...
          </p>
          <p style={{ color: '#64748b', fontSize: '0.82rem', maxWidth: '280px', lineHeight: 1.6 }}>
            Vui lòng đợi khoảng <span style={{ color: '#a78bfa', fontWeight: 600 }}>30–60 giây</span> nhé!
          </p>
        </div>

        {/* Pulsing dots */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#8b5cf6',
              opacity: 0.3,
              animation: `dotPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }} />
          ))}
        </div>

        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          @keyframes spinReverse {
            to { transform: rotate(-360deg); }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.3); opacity: 0.7; }
          }
          @keyframes dotPulse {
            0%, 100% { opacity: 0.2; transform: translateY(0); }
            50% { opacity: 1; transform: translateY(-4px); }
          }
        `}</style>
      </div>
    );
  }


  return (
    <>
      <style jsx global>{`
        /* Hero Rotating Animation */
        .typing-cursor::after {
          content: '|';
          color: var(--primary);
          animation: blink 0.8s infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        
        .hero-section-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
        }

        .hero-avatar-glow {
          position: relative;
          width: 320px;
          height: 320px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 0 auto;
        }

        .avatar-radial-circle {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 70%);
          filter: blur(15px);
          animation: pulseGlow 4s infinite alternate;
        }

        @keyframes pulseGlow {
          0% { transform: scale(0.95); opacity: 0.8; }
          100% { transform: scale(1.05); opacity: 1; }
        }

        .hero-avatar-image {
          width: 250px;
          height: 250px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.15);
          object-fit: cover;
          z-index: 2;
          box-shadow: 0 0 30px rgba(255, 255, 255, 0.05);
        }

        /* Skill pill groups */
        .skills-group-title {
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .skills-pills-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-bottom: 2.5rem;
        }

        .skill-pill {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          padding: 0.6rem 1.2rem;
          border-radius: 0.375rem;
          font-size: 0.9rem;
          font-weight: 500;
          transition: var(--transition-smooth);
        }

        .skill-pill:hover {
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.05);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: var(--shadow-glow);
        }

        /* Alternate project layout */
        .project-block {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 7rem;
        }

        .project-block.reverse {
          grid-template-columns: 0.9fr 1.1fr;
        }

        @media (max-width: 968px) {
          .project-block, .project-block.reverse {
            grid-template-columns: 1fr;
            gap: 2rem;
            margin-bottom: 5rem;
          }
        }

        .project-visual {
          background: linear-gradient(135deg, #171717 0%, #000000 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 0.75rem;
          height: 320px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
          transition: var(--transition-smooth);
        }

        .project-visual:hover {
          border-color: var(--primary);
          box-shadow: var(--shadow-glow);
        }

        .project-visual-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, rgba(255, 255, 255, 0.04) 0%, transparent 70%);
        }

        .project-tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 1.25rem 0;
        }

        .project-highlight-list {
          list-style: none;
          margin-top: 1rem;
        }

        .project-highlight-list li {
          position: relative;
          padding-left: 1.25rem;
          margin-bottom: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.92rem;
        }

        .project-highlight-list li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--primary);
        }

        .contact-form-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 4rem;
        }

        @media (max-width: 968px) {
          .contact-form-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .form-control {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #ffffff;
          padding: 0.85rem 1.2rem;
          border-radius: 0.375rem;
          font-family: var(--font-sans);
          transition: var(--transition-smooth);
        }

        .form-control:focus {
          outline: none;
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.04);
          box-shadow: var(--shadow-glow);
        }

        .social-circle-button {
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          display: flex;
          justify-content: center;
          align-items: center;
          transition: var(--transition-smooth);
          background: rgba(255, 255, 255, 0.01);
        }

        .social-circle-button:hover {
          border-color: var(--primary);
          color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-3px);
          box-shadow: var(--shadow-glow);
        }
      `}</style>

      {/* Sticky Navigation Navbar */}
      <Navbar 
        scrolled={scrolled} 
        profile={profile} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />

      {/* Hero Section */}
      <Hero 
        profile={profile} 
        typingText={typingText} 
      />

      {/* About Section */}
      <About 
        profile={profile} 
        educations={educations} 
        sectionRef={el => { sectionRefs.current[0] = el }} 
      />

      {/* Skills Section */}
      <Skills 
        skills={skills} 
        sectionRef={el => { sectionRefs.current[1] = el }} 
      />

      {/* Projects Section */}
      <Projects 
        projects={projects} 
        handleViewProject={handleViewProject} 
        sectionRef={el => { sectionRefs.current[2] = el }} 
      />

      {/* Awards Section */}
      <Awards 
        awards={awards} 
        sectionRef={el => { sectionRefs.current[3] = el }} 
      />

      {/* Contact Section */}
      <Contact 
        profile={profile}
        socials={socials}
        formName={formName}
        setFormName={setFormName}
        formEmail={formEmail}
        setFormEmail={setFormEmail}
        formSubject={formSubject}
        setFormSubject={setFormSubject}
        formMessage={formMessage}
        setFormMessage={setFormMessage}
        formStatus={formStatus}
        handleSubmitMessage={handleSubmitMessage}
        sectionRef={el => { sectionRefs.current[4] = el }}
      />

      {/* Footer */}
      <Footer 
        profile={profile} 
      />
    </>
  );
}
