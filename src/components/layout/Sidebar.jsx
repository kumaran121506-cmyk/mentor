import React, { useState } from 'react';
import { useMentor } from '../../context/MentorContext';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Calendar, 
  Clock, 
  Sun, 
  Moon, 
  PanelLeftClose, 
  PanelLeftOpen,
  GraduationCap,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const Sidebar = () => {
  const { activeTab, setActiveTab, theme, toggleTheme } = useMentor();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'students', label: 'Student Roster (10)', icon: Users },
    { id: 'analytics', label: 'Performance Charts', icon: BarChart3 },
    { id: 'meetings', label: 'Meetings & Sync', icon: Calendar },
    { id: 'timeline', label: 'Daily Activity Feed', icon: Clock },
  ];

  return (
    <aside className={`sidebar glass-panel ${collapsed ? 'collapsed' : ''}`}>
      <div>
        {/* Brand Header */}
        <div className="card-header" style={{ borderBottom: 'none', padding: '0.5rem 0.25rem 1.5rem 0.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: '0 0 15px rgba(59, 130, 246, 0.5)',
              flexShrink: 0
            }}>
              <GraduationCap size={22} />
            </div>
            {!collapsed && (
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, background: 'linear-gradient(90deg, #3b82f6, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  MentorPulse
                </h3>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <ShieldCheck size={12} color="#10b981" /> College Dashboard
                </span>
              </div>
            )}
          </div>
          <button 
            onClick={() => setCollapsed(!collapsed)} 
            className="btn-glass btn-icon"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            style={{ width: '32px', height: '32px', padding: 0 }}
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        </div>

        {/* Nav Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`btn-glass ${isActive ? 'btn-glass-primary' : ''}`}
                style={{
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  padding: collapsed ? '0.75rem 0' : '0.75rem 1rem',
                  fontSize: '0.9rem'
                }}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
        {!collapsed && (
          <div className="glass-panel" style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(59, 130, 246, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
              <Sparkles size={14} color="#3b82f6" />
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>10 Students Managed</span>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
              Daily tracking active for Spring 2026 term.
            </p>
          </div>
        )}

        <button 
          onClick={toggleTheme} 
          className="btn-glass"
          style={{ justifyContent: collapsed ? 'center' : 'space-between', width: '100%' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#3b82f6" />}
            {!collapsed && <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>}
          </div>
          {!collapsed && <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>{theme}</span>}
        </button>
      </div>
    </aside>
  );
};
