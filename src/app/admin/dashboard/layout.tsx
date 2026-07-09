'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  User, 
  GraduationCap, 
  Code, 
  Folder, 
  Award, 
  Share2, 
  Mail, 
  LogOut,
  Bell,
  Home
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [username, setUsername] = useState('Admin');
  const [alerts, setAlerts] = useState<string[]>([]);

  // Token Authorization Check
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('username');
      if (!token) {
        router.push('/admin/login');
      } else {
        setAuthorized(true);
        if (storedUser) setUsername(storedUser);
      }
    }
  }, [router]);

  // WebSocket for Real-time Notification Alert
  useEffect(() => {
    if (!authorized) return;

    let socket: WebSocket;
    let reconnectTimeout: NodeJS.Timeout;

    const connectWebSocket = () => {
      const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8080/ws';
      console.log('Connecting to WebSocket:', wsUrl);
      
      try {
        socket = new WebSocket(wsUrl);

        socket.onopen = () => {
          console.log('WebSocket connected. Sending STOMP CONNECT frame.');
          socket.send("CONNECT\naccept-version:1.1,1.0\nheart-beat:10000,10000\n\n\u0000");
        };

        socket.onmessage = (event) => {
          const frame = event.data;
          
          if (frame.startsWith("CONNECTED")) {
            console.log('STOMP connected. Subscribing to contact-messages.');
            socket.send("SUBSCRIBE\nid:sub-0\ndestination:/topic/contact-messages\n\n\u0000");
          }
          
          if (frame.includes("destination:/topic/contact-messages")) {
            console.log('Real-time contact message frame received!');
            // Parse name from JSON payload if possible
            let alertMsg = "New message received!";
            try {
              // Extract the body content of the STOMP message
              const bodyStartIndex = frame.indexOf("\n\n") + 2;
              const bodyEndIndex = frame.lastIndexOf("\u0000");
              const bodyString = frame.substring(bodyStartIndex, bodyEndIndex).trim();
              const parsed = JSON.parse(bodyString);
              if (parsed && parsed.name) {
                alertMsg = `New message from ${parsed.name}: "${parsed.subject}"`;
              }
            } catch (e) {
              // ignore parse errors
            }

            setAlerts(prev => [alertMsg, ...prev].slice(0, 5)); // Keep last 5 alerts
          }
        };

        socket.onclose = () => {
          console.log('WebSocket closed. Attempting reconnect in 5s.');
          reconnectTimeout = setTimeout(connectWebSocket, 5000);
        };

        socket.onerror = (error) => {
          console.error('WebSocket error:', error);
          socket.close();
        };

      } catch (err) {
        console.error('WebSocket connection initialization error:', err);
      }
    };

    connectWebSocket();

    return () => {
      if (socket) socket.close();
      clearTimeout(reconnectTimeout);
    };
  }, [authorized]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    router.push('/admin/login');
  };

  if (!authorized) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--bg-dark)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'var(--text-secondary)'
      }}>
        Authenticating...
      </div>
    );
  }

  const menuItems = [
    { label: 'Overview', path: '/admin/dashboard', icon: <Home size={18} /> },
    { label: 'Profile', path: '/admin/dashboard/profile', icon: <User size={18} /> },
    { label: 'Education', path: '/admin/dashboard/education', icon: <GraduationCap size={18} /> },
    { label: 'Skills', path: '/admin/dashboard/skills', icon: <Code size={18} /> },
    { label: 'Projects', path: '/admin/dashboard/projects', icon: <Folder size={18} /> },
    { label: 'Awards', path: '/admin/dashboard/awards', icon: <Award size={18} /> },
    { label: 'Social Links', path: '/admin/dashboard/social-links', icon: <Share2 size={18} /> },
    { label: 'Messages', path: '/admin/dashboard/contact-messages', icon: <Mail size={18} /> },
  ];

  return (
    <>
      <style jsx>{`
        .dashboard-container {
          min-height: 100vh;
          background-color: #030712; /* Slate-950 */
          color: #f3f4f6;
          display: flex;
        }

        .sidebar {
          width: 260px;
          background: rgba(17, 24, 39, 0.8);
          border-right: 1px solid rgba(139, 92, 246, 0.15);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 10;
        }

        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .sidebar-menu {
          flex: 1;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          overflow-y: auto;
        }

        .menu-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          transition: var(--transition-smooth);
        }

        .menu-link:hover, .menu-link.active {
          color: #ffffff;
          background: rgba(139, 92, 246, 0.15);
          border-left: 3px solid var(--primary);
        }

        .sidebar-footer {
          padding: 1.5rem 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .logout-button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          background: transparent;
          color: #f87171;
          border: 1px solid rgba(239, 68, 68, 0.2);
          cursor: pointer;
          font-weight: 500;
          transition: var(--transition-smooth);
        }

        .logout-button:hover {
          background: rgba(239, 68, 68, 0.1);
          border-color: #ef4444;
        }

        .main-content {
          margin-left: 260px;
          flex: 1;
          padding: 2.5rem;
          overflow-y: auto;
        }

        /* Notification list */
        .notification-tray {
          position: fixed;
          top: 1.5rem;
          right: 1.5rem;
          z-index: 100;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          max-width: 320px;
        }

        .toast-notification {
          background: #1e1b4b;
          border: 1px solid var(--primary);
          box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
          border-radius: 0.5rem;
          padding: 1rem;
          color: #ffffff;
          display: flex;
          gap: 0.75rem;
          align-items: start;
          animation: slideInRight 0.3s ease-out;
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>

      <div className="dashboard-container">
        {/* Real-time Toast Notifications */}
        <div className="notification-tray">
          {alerts.map((alert, index) => (
            <div key={index} className="toast-notification">
              <Bell size={18} style={{ color: 'var(--primary-hover)', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.88rem', marginBottom: '2px' }}>Real-time Alert</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{alert}</span>
              </div>
              <button 
                onClick={() => setAlerts(prev => prev.filter((_, i) => i !== index))}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginLeft: 'auto' }}
              >
                &times;
              </button>
            </div>
          ))}
        </div>

        {/* Sidebar Nav */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <div style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary) 0%, #7c3aed 100%)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: 800,
              fontSize: '0.9rem'
            }}>
              A
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', lineHeight: '1.2' }}>{username}</h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Portfolio Admin</span>
            </div>
          </div>

          <nav className="sidebar-menu">
            {menuItems.map((item, idx) => (
              <Link 
                key={idx} 
                href={item.path} 
                className={`menu-link ${pathname === item.path ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button className="logout-button" onClick={handleLogout}>
              <LogOut size={18} />
              <span>Log Out</span>
            </button>
          </div>
        </aside>

        {/* Main Panel Content */}
        <main className="main-content">
          <div className="radial-glow right" style={{ opacity: 0.5 }}></div>
          {children}
        </main>
      </div>
    </>
  );
}
