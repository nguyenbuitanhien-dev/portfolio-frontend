'use client';

import React, { useState, useEffect } from 'react';
import { crud } from '@/lib/api';
import { SocialLink, SocialPlatform } from '@/types';
import { Plus, Edit2, Trash2, ArrowLeft } from 'lucide-react';

export default function AdminSocialLinksPage() {
  const [items, setItems] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [platform, setPlatform] = useState<SocialPlatform>('GITHUB');
  const [url, setUrl] = useState('');
  const [sortOrder, setSortOrder] = useState(1);

  const socialCrud = crud<SocialLink>('social-links');

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await socialCrud.getAll();
      setItems(data.sort((a,b) => a.sortOrder - b.sortOrder));
    } catch (err) {
      console.error('Failed to load social links:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setPlatform('GITHUB');
    setUrl('');
    setSortOrder(items.length + 1);
    setIsFormOpen(true);
  };

  const openEditForm = (item: SocialLink) => {
    setEditingId(item.id || null);
    setPlatform(item.platform);
    setUrl(item.url);
    setSortOrder(item.sortOrder);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!platform || !url) return;

    const payload: SocialLink = {
      platform,
      url,
      sortOrder
    };

    try {
      if (editingId) {
        await socialCrud.update(editingId, payload);
      } else {
        await socialCrud.create(payload);
      }
      setIsFormOpen(false);
      loadItems();
    } catch (err) {
      console.error('Failed to save social link:', err);
      alert('Error saving social link.');
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this social link?')) return;

    try {
      await socialCrud.delete(id);
      loadItems();
    } catch (err) {
      console.error('Failed to delete social link:', err);
      alert('Error deleting social link.');
    }
  };

  if (loading && !isFormOpen) {
    return <div style={{ color: 'var(--text-secondary)' }}>Loading social links...</div>;
  }

  return (
    <div>
      <style jsx>{`
        .table-card {
          width: 100%;
          overflow-x: auto;
          margin-top: 1.5rem;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        th {
          padding: 1rem;
          border-bottom: 2px solid rgba(255, 255, 255, 0.05);
          color: var(--text-muted);
          font-weight: 600;
          font-size: 0.88rem;
          text-transform: uppercase;
        }

        td {
          padding: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          font-size: 0.95rem;
        }

        tr:hover td {
          background: rgba(255, 255, 255, 0.01);
        }

        .action-btns {
          display: flex;
          gap: 0.75rem;
        }

        .icon-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 4px;
          transition: var(--transition-smooth);
        }

        .icon-btn.edit { color: var(--primary-hover); }
        .icon-btn.edit:hover { background: rgba(139, 92, 246, 0.1); }
        .icon-btn.delete { color: #ef4444; }
        .icon-btn.delete:hover { background: rgba(239, 68, 68, 0.1); }
      `}</style>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Manage Social Links</h1>
        {!isFormOpen && (
          <button className="btn btn-primary" onClick={openAddForm}>
            <Plus size={16} /> Add Social Link
          </button>
        )}
      </div>

      {isFormOpen ? (
        <div className="card" style={{ maxWidth: '500px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', cursor: 'pointer' }} onClick={() => setIsFormOpen(false)}>
            <ArrowLeft size={16} style={{ color: 'var(--primary)' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Back to list</span>
          </div>

          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>
            {editingId ? 'Edit Social Link' : 'Add New Social Link'}
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Platform</label>
              <select 
                className="form-control"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as SocialPlatform)}
                style={{ background: '#111827' }}
              >
                <option value="GITHUB">GitHub</option>
                <option value="LINKEDIN">LinkedIn</option>
                <option value="FACEBOOK">Facebook</option>
                <option value="INSTAGRAM">Instagram</option>
                <option value="YOUTUBE">YouTube</option>
                <option value="TWITTER">Twitter / X</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Profile / Page URL</label>
              <input 
                type="url" 
                className="form-control" 
                placeholder="https://github.com/username"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Sort Order</label>
              <input 
                type="number" 
                className="form-control" 
                value={sortOrder}
                onChange={(e) => setSortOrder(parseInt(e.target.value) || 1)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Social Link' : 'Save Social Link'}
            </button>
          </form>
        </div>
      ) : (
        <div className="card table-card">
          {items.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
              No social links added yet. Click "Add Social Link" to create one.
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>URL</th>
                  <th>Sort Order</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.platform}</td>
                    <td>
                      <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-hover)', textDecoration: 'none' }}>
                        {item.url}
                      </a>
                    </td>
                    <td>{item.sortOrder}</td>
                    <td>
                      <div className="action-btns">
                        <button className="icon-btn edit" title="Edit" onClick={() => openEditForm(item)}>
                          <Edit2 size={16} />
                        </button>
                        <button className="icon-btn delete" title="Delete" onClick={() => handleDelete(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
