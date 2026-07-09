'use client';

import React, { useState, useEffect } from 'react';
import { crud } from '@/lib/api';
import { Skill, SkillCategory } from '@/types';
import { Plus, Edit2, Trash2, ArrowLeft } from 'lucide-react';

export default function AdminSkillsPage() {
  const [items, setItems] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('LANGUAGE');
  const [sortOrder, setSortOrder] = useState(1);

  const skillsCrud = crud<Skill>('skills');

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await skillsCrud.getAll();
      setItems(data.sort((a,b) => a.sortOrder - b.sortOrder));
    } catch (err) {
      console.error('Failed to load skills:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setName('');
    setCategory('LANGUAGE');
    setSortOrder(items.length + 1);
    setIsFormOpen(true);
  };

  const openEditForm = (item: Skill) => {
    setEditingId(item.id || null);
    setName(item.name);
    setCategory(item.category);
    setSortOrder(item.sortOrder);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !category) return;

    const payload: Skill = {
      name,
      category,
      sortOrder
    };

    try {
      if (editingId) {
        await skillsCrud.update(editingId, payload);
      } else {
        await skillsCrud.create(payload);
      }
      setIsFormOpen(false);
      loadItems();
    } catch (err) {
      console.error('Failed to save skill:', err);
      alert('Error saving skill.');
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this skill?')) return;

    try {
      await skillsCrud.delete(id);
      loadItems();
    } catch (err) {
      console.error('Failed to delete skill:', err);
      alert('Error deleting skill.');
    }
  };

  const getCategoryLabel = (cat: SkillCategory) => {
    switch (cat) {
      case 'LANGUAGE': return 'Language';
      case 'FRONTEND': return 'Frontend';
      case 'BACKEND': return 'Backend';
      case 'DATABASE_TOOLS': return 'Database & Tools';
      case 'OTHER': return 'Other';
      default: return cat;
    }
  };

  if (loading && !isFormOpen) {
    return <div style={{ color: 'var(--text-secondary)' }}>Loading skills data...</div>;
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
        <h1 style={{ fontSize: '2rem' }}>Manage Skills</h1>
        {!isFormOpen && (
          <button className="btn btn-primary" onClick={openAddForm}>
            <Plus size={16} /> Add Skill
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
            {editingId ? 'Edit Technical Skill' : 'Add New Skill'}
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Skill Name</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. Spring Boot, Next.js"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Category</label>
              <select 
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                style={{ background: '#111827' }}
              >
                <option value="LANGUAGE">Language</option>
                <option value="FRONTEND">Frontend</option>
                <option value="BACKEND">Backend</option>
                <option value="DATABASE_TOOLS">Database & Tools</option>
                <option value="OTHER">Other</option>
              </select>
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
              {editingId ? 'Update Skill' : 'Save Skill'}
            </button>
          </form>
        </div>
      ) : (
        <div className="card table-card">
          {items.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
              No skills added yet. Click "Add Skill" to create one.
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Skill Name</th>
                  <th>Category</th>
                  <th>Sort Order</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td>
                      <span className="badge">
                        {getCategoryLabel(item.category)}
                      </span>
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
