'use client';

import React, { useState, useEffect } from 'react';
import { profileApi } from '@/lib/api';
import { Profile } from '@/types';

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    fullName: '',
    title: '',
    phone: '',
    email: '',
    githubUrl: '',
    linkedinUrl: '',
    location: '',
    objective: '',
    avatarUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await profileApi.get();
        if (data) setProfile(data);
      } catch (err) {
        console.error('Failed to load profile:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');
    try {
      await profileApi.update(profile);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ color: 'var(--text-secondary)' }}>Loading profile data...</div>;
  }

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Edit Profile</h1>

      <div className="card" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSubmit}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                name="fullName" 
                className="form-control" 
                value={profile.fullName} 
                onChange={handleChange}
                required 
              />
            </div>
            <div>
              <label className="form-label">Job Title</label>
              <input 
                type="text" 
                name="title" 
                className="form-control" 
                value={profile.title} 
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                name="email" 
                className="form-control" 
                value={profile.email} 
                onChange={handleChange}
                required 
              />
            </div>
            <div>
              <label className="form-label">Phone Number</label>
              <input 
                type="text" 
                name="phone" 
                className="form-control" 
                value={profile.phone} 
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="form-label">GitHub URL</label>
              <input 
                type="url" 
                name="githubUrl" 
                className="form-control" 
                value={profile.githubUrl} 
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="form-label">LinkedIn URL</label>
              <input 
                type="url" 
                name="linkedinUrl" 
                className="form-control" 
                value={profile.linkedinUrl} 
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="form-label">Location (City, Country)</label>
              <input 
                type="text" 
                name="location" 
                className="form-control" 
                value={profile.location} 
                onChange={handleChange}
                required 
              />
            </div>
            <div>
              <label className="form-label">Avatar URL</label>
              <input 
                type="text" 
                name="avatarUrl" 
                className="form-control" 
                value={profile.avatarUrl} 
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label className="form-label">Objective Summary</label>
            <textarea 
              name="objective" 
              className="form-control" 
              rows={5} 
              value={profile.objective} 
              onChange={handleChange}
              required 
            ></textarea>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={submitting}
            >
              {submitting ? 'Saving changes...' : 'Save Profile'}
            </button>

            {status === 'success' && (
              <span style={{ color: 'var(--accent-emerald)', fontWeight: 600, fontSize: '0.95rem' }}>
                Profile saved successfully!
              </span>
            )}
            {status === 'error' && (
              <span style={{ color: '#ef4444', fontWeight: 600, fontSize: '0.95rem' }}>
                Failed to update profile. Please try again.
              </span>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}
