'use client';

import React, { useState, useEffect } from 'react';
import { crud } from '@/lib/api';
import { Project } from '@/types';
import { Plus, Edit2, Trash2, ArrowLeft, ExternalLink } from 'lucide-react';

export default function AdminProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');
  const [highlightsInput, setHighlightsInput] = useState(''); // Textarea with lines
  const [techStackInput, setTechStackInput] = useState('');   // Comma-separated list
  const [projectUrl, setProjectUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [sortOrder, setSortOrder] = useState(1);
  const [views, setViews] = useState(0);

  const projectsCrud = crud<Project>('projects');

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await projectsCrud.getAll();
      setItems(data.sort((a,b) => a.sortOrder - b.sortOrder));
    } catch (err) {
      console.error('Failed to load projects:', err);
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
    setRole('');
    setStartDate('');
    setEndDate('');
    setDescription('');
    setHighlightsInput('');
    setTechStackInput('');
    setProjectUrl('');
    setGithubUrl('');
    setSortOrder(items.length + 1);
    setViews(0);
    setIsFormOpen(true);
  };

  const openEditForm = (item: Project) => {
    setEditingId(item.id || null);
    setName(item.name);
    setRole(item.role);
    setStartDate(item.startDate);
    setEndDate(item.endDate);
    setDescription(item.description);
    setHighlightsInput(item.highlights ? item.highlights.join('\n') : '');
    setTechStackInput(item.techStack ? item.techStack.join(', ') : '');
    setProjectUrl(item.projectUrl || '');
    setGithubUrl(item.githubUrl || '');
    setSortOrder(item.sortOrder);
    setViews(item.views || 0);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role || !startDate || !endDate || !description) return;

    // Convert inputs
    const highlights = highlightsInput
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    const techStack = techStackInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    const payload: Project = {
      name,
      role,
      startDate,
      endDate,
      description,
      highlights,
      techStack,
      projectUrl,
      githubUrl,
      sortOrder,
      views
    };

    try {
      if (editingId) {
        await projectsCrud.update(editingId, payload);
      } else {
        await projectsCrud.create(payload);
      }
      setIsFormOpen(false);
      loadItems();
    } catch (err) {
      console.error('Failed to save project:', err);
      alert('Error saving project.');
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      await projectsCrud.delete(id);
      loadItems();
    } catch (err) {
      console.error('Failed to delete project:', err);
      alert('Error deleting project.');
    }
  };

  if (loading && !isFormOpen) {
    return <div style={{ color: 'var(--text-secondary)' }}>Loading projects data...</div>;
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
        <h1 style={{ fontSize: '2rem' }}>Manage Projects</h1>
        {!isFormOpen && (
          <button className="btn btn-primary" onClick={openAddForm}>
            <Plus size={16} /> Add Project
          </button>
        )}
      </div>

      {isFormOpen ? (
        <div className="card" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', cursor: 'pointer' }} onClick={() => setIsFormOpen(false)}>
            <ArrowLeft size={16} style={{ color: 'var(--primary)' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Back to list</span>
          </div>

          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>
            {editingId ? 'Edit Project Details' : 'Add New Project'}
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <div>
                <label className="form-label">Project Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label">Your Role</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. Fullstack Developer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                />
              </div>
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

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Project Description</label>
              <textarea 
                className="form-control" 
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              ></textarea>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Highlights / Bullet Points (One per line)</label>
              <textarea 
                className="form-control" 
                rows={4}
                placeholder="e.g. Developed 15+ RESTful APIs with Spring Boot&#10;Integrated Socket.IO for real-time messages"
                value={highlightsInput}
                onChange={(e) => setHighlightsInput(e.target.value)}
              ></textarea>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Tech Stack (Comma-separated)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. Spring Boot, Next.js, Redis, MongoDB"
                value={techStackInput}
                onChange={(e) => setTechStackInput(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <div>
                <label className="form-label">Live Demo URL</label>
                <input 
                  type="url" 
                  className="form-control" 
                  value={projectUrl}
                  onChange={(e) => setProjectUrl(e.target.value)}
                />
              </div>
              <div>
                <label className="form-label">GitHub Repository URL</label>
                <input 
                  type="url" 
                  className="form-control" 
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.75rem' }}>
              <div>
                <label className="form-label">Sort Order</label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={sortOrder}
                  onChange={(e) => setSortOrder(parseInt(e.target.value) || 1)}
                  required
                />
              </div>
              <div>
                <label className="form-label">Views Count (Read-only)</label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={views}
                  disabled
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Project' : 'Save Project'}
            </button>
          </form>
        </div>
      ) : (
        <div className="card table-card">
          {items.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
              No projects added yet. Click "Add Project" to create one.
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Role</th>
                  <th>Duration</th>
                  <th>Views</th>
                  <th>Links</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td>{item.role}</td>
                    <td>
                      {new Date(item.startDate).getFullYear()} - {new Date(item.endDate).getFullYear()}
                    </td>
                    <td>
                      <span className="badge" style={{ background: 'rgba(139,92,246,0.1)' }}>
                        {item.views || 0} views
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {item.projectUrl && (
                          <a href={item.projectUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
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
