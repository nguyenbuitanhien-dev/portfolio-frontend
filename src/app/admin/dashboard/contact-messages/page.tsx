'use client';

import React, { useState, useEffect } from 'react';
import { adminContactApi } from '@/lib/api';
import { ContactMessage } from '@/types';
import { Trash2, Mail, MailOpen, Calendar, User, Eye, X } from 'lucide-react';

export default function AdminContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const loadMessages = async () => {
    try {
      const data = await adminContactApi.getAll();
      // Sort: newest messages first (assuming createdAt exists)
      const sorted = (data as ContactMessage[] || []).sort((a: ContactMessage, b: ContactMessage) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
      setMessages(sorted);
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleSelectMessage = async (msg: ContactMessage) => {
    setSelectedMessage(msg);

    // If message is unread, mark it as read automatically
    if (!msg.isRead && msg.id) {
      try {
        await adminContactApi.markAsRead(msg.id);
        
        // Update local state to reflect read status instantly
        setMessages(prev => prev.map(m => {
          if (m.id === msg.id) {
            return { ...m, isRead: true };
          }
          return m;
        }));
      } catch (err) {
        console.error('Failed to mark message as read:', err);
      }
    }
  };

  const handleDelete = async (e: React.MouseEvent, id?: string) => {
    e.stopPropagation(); // Prevent opening the details modal
    if (!id) return;
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      await adminContactApi.delete(id);
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage(null);
      }
      loadMessages();
    } catch (err) {
      console.error('Failed to delete message:', err);
      alert('Error deleting message.');
    }
  };

  if (loading) {
    return <div style={{ color: 'var(--text-secondary)' }}>Loading inbox messages...</div>;
  }

  return (
    <div>
      <style jsx>{`
        .inbox-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-top: 1.5rem;
        }

        .message-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border-card);
          border-radius: 0.75rem;
          cursor: pointer;
          transition: var(--transition-smooth);
          position: relative;
        }

        .message-row:hover {
          border-color: var(--border-hover);
          background: rgba(139, 92, 246, 0.03);
        }

        .message-row.unread {
          border-left: 4px solid var(--primary);
          background: rgba(139, 92, 246, 0.05);
        }

        .message-meta {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex: 1;
        }

        .unread-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #ef4444;
          box-shadow: 0 0 8px #ef4444;
          flex-shrink: 0;
        }

        .sender-info {
          width: 180px;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .message-row.unread .sender-info {
          font-weight: 700;
          color: #ffffff;
        }

        .subject-preview {
          flex: 1;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-right: 1.5rem;
        }

        .message-row.unread .subject-preview {
          font-weight: 600;
          color: #ffffff;
        }

        .message-date {
          font-size: 0.85rem;
          color: var(--text-muted);
          width: 120px;
          text-align: right;
          margin-right: 1rem;
        }

        /* Modal Overlay */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(4px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .modal-card {
          width: 100%;
          max-width: 600px;
          margin: 1.5rem;
          background: #090d16;
          border: 1px solid var(--border-hover);
          animation: scaleUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes scaleUp {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 1rem;
          margin-bottom: 1.5rem;
        }

        .modal-body {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .meta-detail-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.92rem;
          color: var(--text-secondary);
        }

        .message-body-text {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 0.5rem;
          padding: 1.25rem;
          color: #ffffff;
          line-height: 1.6;
          white-space: pre-wrap;
          font-size: 0.96rem;
          min-height: 150px;
        }
      `}</style>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Inbox Messages</h1>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          {messages.filter(m => !m.isRead).length} unread messages
        </span>
      </div>

      <div className="inbox-container">
        {messages.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 0' }}>
            <p style={{ color: 'var(--text-secondary)' }}>Your inbox is empty. No messages received yet.</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`message-row ${!msg.isRead ? 'unread' : ''}`}
              onClick={() => handleSelectMessage(msg)}
            >
              <div className="message-meta">
                {!msg.isRead ? (
                  <div className="unread-indicator" title="Unread Message"></div>
                ) : (
                  <div style={{ width: '8px', flexShrink: 0 }}></div>
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: !msg.isRead ? 'var(--primary-hover)' : 'var(--text-muted)' }}>
                  {msg.isRead ? <MailOpen size={16} /> : <Mail size={16} />}
                </div>

                <div className="sender-info">
                  {msg.name}
                </div>

                <div className="subject-preview">
                  {msg.subject}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div className="message-date">
                  {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}
                </div>
                
                <button 
                  style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.25rem' }} 
                  onClick={(e) => handleDelete(e, msg.id)}
                  title="Delete message"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message View Modal Overlay */}
      {selectedMessage && (
        <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
          <div className="card modal-card" onClick={(e) => e.stopPropagation()}>
            
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: '#ffffff' }}>Contact Message Details</h3>
              <button 
                onClick={() => setSelectedMessage(null)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="meta-detail-row">
                <User size={16} style={{ color: 'var(--primary-hover)' }} />
                <span>
                  <strong>From:</strong> {selectedMessage.name} &lt;{selectedMessage.email}&gt;
                </span>
              </div>

              <div className="meta-detail-row">
                <Calendar size={16} style={{ color: 'var(--primary-hover)' }} />
                <span>
                  <strong>Date:</strong> {selectedMessage.createdAt ? new Date(selectedMessage.createdAt).toLocaleString() : ''}
                </span>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
                <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  SUBJECT
                </strong>
                <h4 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '1rem' }}>
                  {selectedMessage.subject}
                </h4>
              </div>

              <div>
                <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  MESSAGE CONTENT
                </strong>
                <div className="message-body-text">
                  {selectedMessage.message}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button 
                  className="btn btn-secondary" 
                  style={{ borderColor: '#ef4444', color: '#ef4444' }}
                  onClick={(e) => handleDelete(e, selectedMessage.id)}
                >
                  <Trash2 size={16} /> Delete Message
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
