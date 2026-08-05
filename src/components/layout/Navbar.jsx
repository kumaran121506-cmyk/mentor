import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { MENTOR_PROFILE } from '../../data/initialStudents';
import { Search, Bell, Calendar as CalendarIcon, UserCheck, AlertCircle, RefreshCw } from 'lucide-react';

export const Navbar = ({ onOpenNotifications }) => {
  const { 
    searchTerm, 
    setSearchTerm, 
    notifications, 
    metrics, 
    resetAllData 
  } = useMentor();

  const unreadCount = notifications.filter(n => n.unread).length;
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });

  return (
    <header className="navbar glass-panel" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
      {/* Search Input */}
      <div className="search-input-wrapper" style={{ maxWidth: '380px' }}>
        <Search size={18} />
        <input 
          type="text"
          className="glass-input"
          placeholder="Search student by name, roll no, register no..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Center Live Badges */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="mobile-hide">
        <div className="glass-panel" style={{ padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
          <CalendarIcon size={14} color="#3b82f6" />
          <span>{currentDate}</span>
        </div>

        <div className="glass-panel" style={{ padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
          <UserCheck size={14} color="#10b981" />
          <span>{metrics.presentCount}/{metrics.total} Present Today</span>
        </div>

        {metrics.flaggedCount > 0 && (
          <div className="badge badge-absent" style={{ padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-full)' }}>
            <AlertCircle size={14} />
            <span>{metrics.flaggedCount} Flagged</span>
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        {/* Reset Demo Data Button */}
        <button 
          onClick={resetAllData}
          className="btn-glass btn-icon"
          title="Reset Demo Data"
        >
          <RefreshCw size={16} />
        </button>

        {/* Notifications Icon Button */}
        <button 
          onClick={onOpenNotifications} 
          className="btn-glass btn-icon"
          style={{ position: 'relative' }}
          title="View Notifications"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: '#ef4444',
              color: '#ffffff',
              fontSize: '0.68rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)'
            }}>
              {unreadCount}
            </span>
          )}
        </button>

        {/* Mentor Profile Info Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '0.5rem', borderLeft: '1px solid var(--glass-border)' }}>
          <img 
            src={MENTOR_PROFILE.avatar}
            alt={MENTOR_PROFILE.name}
            style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--color-primary)' }}
          />
          <div className="mobile-hide">
            <h4 style={{ fontSize: '0.88rem', fontWeight: 600 }}>{MENTOR_PROFILE.name}</h4>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{MENTOR_PROFILE.role} • Apollo Engg</span>
          </div>
        </div>
      </div>
    </header>
  );
};
