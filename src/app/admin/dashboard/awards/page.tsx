'use client';

import React, { useState, useEffect } from 'react';
import { crud } from '@/lib/api';
import { Award } from '@/types';
import { Plus, Edit2, Trash2, ArrowLeft } from 'lucide-react';

export default function AdminAwardsPage() {
  const [items, setItems] = useState<Award[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const awardsCrud = crud<Award>('awards');

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await awardsCrud.getAll();
      setItems(data);
    } catch (err) {
      console.error('Failed to load awards:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setTitle('');
    setOrganization('');
    setDescription('');
    setDate('');
    setIsFormOpen(true);
  };

  const openEditForm = (item: Award) => {
    setEditingId(item.id || null);
    setTitle(item.title);
    setOrganization(item.organization);
    setDescription(item.description);
    setDate(item.date);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !organization || !date || !description) return;

    const payload: Award = {
      title,
      organization,
      description,
      date
    };

    try {
      if (editingId) {
        await awardsCrud.update(editingId, payload);
      } else {
        await awardsCrud.create(payload);
      }
      setIsFormOpen(false);
      loadItems();
    } catch (err) {
      console.error('Failed to save award:', err);
      alert('Error saving award.');
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this award?')) return;

    try {
      await awardsCrud.delete(id);
      loadItems();
    } catch (err) {
      console.error('Failed to delete award:', err);
      alert('Error deleting award.');
    }
  };

  if (loading && !isFormOpen) {
    return <div style={{ color: 'var(--text-secondary)' }}>Loading awards data...</div>;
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
        <h1 style={{ fontSize: '2rem' }}>Manage Awards & Research</h1>
        {!isFormOpen && (
          <button className="btn btn-primary" onClick={openAddForm}>
            <Plus size={16} /> Add Award
          </button>
        )}
      </div>

      {isFormOpen ? (
        <div className="card" style={{ maxWidth: '600px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', cursor: 'pointer' }} onClick={() => setIsFormOpen(false)}>
            <ArrowLeft size={16} style={{ color: 'var(--primary)' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Back to list</span>
          </div>

          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>
            {editingId ? 'Edit Award Record' : 'Add New Award / Research'}
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Award Title</label>
              <input 
                type="text" 
                className="form-control" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Granting Organization</label>
              <input 
                type="text" 
                className="form-control" 
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Date Awarded</label>
              <input 
                type="date" 
                className="form-control" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Short Description</label>
              <textarea 
                className="form-control" 
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Award' : 'Save Award'}
            </button>
          </form>
        </div>
      ) : (
        <div className="card table-card">
          {items.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
              No awards added yet. Click "Add Award" to create one.
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Award Title</th>
                  <th>Organization</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.title}</td>
                    <td>{item.organization}</td>
                    <td>
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </td>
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
