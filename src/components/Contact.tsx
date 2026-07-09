'use client';

import React from 'react';
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  Globe 
} from 'lucide-react';
import { Profile, SocialLink } from '@/types';

interface ContactProps {
  profile: Profile;
  socials: SocialLink[];
  formName: string;
  setFormName: (val: string) => void;
  formEmail: string;
  setFormEmail: (val: string) => void;
  formSubject: string;
  setFormSubject: (val: string) => void;
  formMessage: string;
  setFormMessage: (val: string) => void;
  formStatus: 'idle' | 'sending' | 'success' | 'error';
  handleSubmitMessage: (e: React.FormEvent) => Promise<void>;
  sectionRef: (el: HTMLElement | null) => void;
}

export default function Contact({
  profile,
  socials,
  formName,
  setFormName,
  formEmail,
  setFormEmail,
  formSubject,
  setFormSubject,
  formMessage,
  setFormMessage,
  formStatus,
  handleSubmitMessage,
  sectionRef
}: ContactProps) {

  const renderSocialIcon = (platform: string) => {
    switch (platform.toUpperCase()) {
      case 'GITHUB': return <Github size={20} />;
      case 'LINKEDIN': return <Linkedin size={20} />;
      case 'FACEBOOK': return <Facebook size={20} />;
      case 'INSTAGRAM': return <Instagram size={20} />;
      case 'YOUTUBE': return <Youtube size={20} />;
      case 'TWITTER': return <Twitter size={20} />;
      default: return <Globe size={20} />;
    }
  };

  return (
    <section id="contact" className="animated-section" ref={sectionRef}>
      <div className="radial-glow right"></div>
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Reach Out</span>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-form-grid">
          
          {/* Contact details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's work together!</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '1.02rem' }}>
                If you are looking for a fullstack developer intern with high responsibility, fast learning capability, and a solid foundation in Spring Boot & ReactJS/NextJS, drop me a message!
              </p>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Direct Email
              </span>
              <a 
                href={`mailto:${profile.email}`} 
                style={{ 
                  display: 'block', 
                  fontSize: '1.75rem', 
                  fontWeight: 700, 
                  color: '#ffffff', 
                  textDecoration: 'none', 
                  marginTop: '0.5rem',
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}
              >
                {profile.email}
              </a>
            </div>

            {/* Social links circles */}
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '1rem', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Follow Me
              </span>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {socials.map((social, index) => (
                  <a 
                    key={social.id || index}
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="social-circle-button"
                    title={social.platform}
                  >
                    {renderSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form card */}
          <div className="card">
            <form onSubmit={handleSubmitMessage}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="John Doe"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="johndoe@example.com"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Project Inquiry / Job Opportunity"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea 
                  className="form-control" 
                  rows={4} 
                  placeholder="Write your message here..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'sending' ? 'Sending Message...' : 'Send Message'}
              </button>

              {formStatus === 'success' && (
                <p style={{ color: 'var(--accent-emerald)', fontSize: '0.9rem', marginTop: '1rem', textAlign: 'center', fontWeight: 600 }}>
                  Message sent successfully! Thank you.
                  </p>
              )}

              {formStatus === 'error' && (
                <p style={{ color: '#ef4444', fontSize: '0.9rem', marginTop: '1rem', textAlign: 'center', fontWeight: 600 }}>
                  Failed to send message. Please try again.
                </p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
