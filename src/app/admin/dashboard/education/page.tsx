'use client';

import React, { useState, useEffect } from 'react';
import { crud } from '@/lib/api';
import { Education } from '@/types';
import { Plus, Edit2, Trash2, ArrowLeft } from 'lucide-react';

export default function AdminEducationPage() {
  const [items, setItems] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [schoolName, setSchoolName] = useState('');
  const [major, setMajor] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [gpa, setGpa] = useState(0);
  const [gpaScale, setGpaScale] = useState(4.0);

  const educationCrud = crud<Education>('education');

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await educationCrud.getAll();
      setItems(data);
    } catch (err) {
      console.error('Failed to load education items:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setSchoolName('');
    setMajor('');
    setStartDate('');
    setEndDate('');
    setGpa(0);
    setGpaScale(4.0);
    setIsFormOpen(true);
  };

  const openEditForm = (item: Education) => {
    setEditingId(item.id || null);
    setSchoolName(item.schoolName);
    setMajor(item.major);
    setStartDate(item.startDate);
    setEndDate(item.endDate);
    setGpa(item.gpa);
    setGpaScale(item.gpaScale);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolName || !major || !startDate || !endDate) return;

    const payload: Education = {
      schoolName,
      major,
      startDate,
      endDate,
      gpa,
      gpaScale
    };

    try {
      if (editingId) {
        await educationCrud.update(editingId, payload);
      } else {
        await educationCrud.create(payload);
      }
      setIsFormOpen(false);
      loadItems();
    } catch (err) {
      console.error('Failed to save education item:', err);
      alert('Error saving education item.');
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this education item?')) return;

    try {
      await educationCrud.delete(id);
      loadItems();
    } catch (err) {
      console.error('Failed to delete education item:', err);
      alert('Error deleting education item.');
    }
  };

  if (loading && !isFormOpen) {
    return <div style={{ color: 'var(--text-secondary)' }}>Loading education data...</div>;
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
        <h1 style={{ fontSize: '2rem' }}>Manage Education</h1>
        {!isFormOpen && (
          <button className="btn btn-primary" onClick={openAddForm}>
            <Plus size={16} /> Add Education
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
            {editingId ? 'Edit Education Qualification' : 'Add New Education'}
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">School / University Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Field of Study / Major</label>
              <input 
                type="text" 
                className="form-control" 
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <div>
                <label className="form-label">Start Date</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label">End Date</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.75rem' }}>
              <div>
                <label className="form-label">GPA score</label>
                <input 
                  type="number" 
                  step="0.01" 
                  className="form-control" 
                  value={gpa}
                  onChange={(e) => setGpa(parseFloat(e.target.value) || 0)}
                  required
                />
              </div>
              <div>
                <label className="form-label">GPA scale</label>
                <input 
                  type="number" 
                  step="0.1" 
                  className="form-control" 
                  value={gpaScale}
                  onChange={(e) => setGpaScale(parseFloat(e.target.value) || 4.0)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Education' : 'Save Education'}
            </button>
          </form>
        </div>
      ) : (
        <div className="card table-card">
          {items.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
              No education qualifications added yet. Click "Add Education" to create one.
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>School Name</th>
                  <th>Major</th>
                  <th>Duration</th>
                  <th>GPA Score</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.schoolName}</td>
                    <td>{item.major}</td>
                    <td>
                      {new Date(item.startDate).getFullYear()} - {new Date(item.endDate).getFullYear()}
                    </td>
                    <td>
                      <span className="badge" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-emerald)', borderColor: 'rgba(16,185,129,0.2)' }}>
                        {item.gpa} / {item.gpaScale}
                      </span>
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
