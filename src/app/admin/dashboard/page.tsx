'use client';

import React from 'react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <>
      <style jsx>{`
        .overview-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .stat-card {
          padding: 1.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-card);
          border-radius: 0.75rem;
          text-decoration: none;
          color: inherit;
          transition: var(--transition-smooth);
        }

        .stat-card:hover {
          border-color: var(--border-hover);
          transform: translateY(-2px);
        }
      `}</style>

      <div>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Welcome back! Select a section below to update your portfolio sections.
        </p>

        <div className="overview-grid">
          <Link href="/admin/dashboard/profile" className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-hover)' }}>Profile Info</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Update objective, avatar URL, and socials.</p>
          </Link>
          <Link href="/admin/dashboard/education" className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-hover)' }}>Education</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Manage your universities and qualifications.</p>
          </Link>
          <Link href="/admin/dashboard/skills" className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-hover)' }}>Skills</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Classify languages, backend, and tools.</p>
          </Link>
          <Link href="/admin/dashboard/projects" className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-hover)' }}>Projects</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>CRUD project descriptions, tech stack, and URLs.</p>
          </Link>
          <Link href="/admin/dashboard/awards" className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-hover)' }}>Awards</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Keep records of your scholarships and achievements.</p>
          </Link>
          <Link href="/admin/dashboard/social-links" className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-hover)' }}>Social Links</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Configure social links shown on your page.</p>
          </Link>
          <Link href="/admin/dashboard/contact-messages" className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-hover)' }}>Inbox Messages</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Read and manage messages sent by site visitors.</p>
          </Link>
        </div>
      </div>
    </>
  );
}
