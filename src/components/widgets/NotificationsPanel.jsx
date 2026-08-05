import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { Bell, X, Check, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export const NotificationsPanel = ({ isOpen, onClose }) => {
  const { notifications, setNotifications } = useMentor();

  if (!isOpen) return null;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel modal-content" style={{ maxWidth: '480px' }} onClick={e => e.stopPropagation()}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Bell size={18} color="#3b82f6" />
            <h3 className="card-title" style={{ fontSize: '1rem' }}>Notifications Center</h3>
          </div>
          <button onClick={onClose} className="btn-glass btn-icon" style={{ width: '28px', height: '28px', padding: 0 }}>
            <X size={16} />
          </button>
        </div>

        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '60vh', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
            <button onClick={markAllAsRead} className="btn-glass" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>
              Mark All Read
            </button>
            <button onClick={clearAll} className="btn-glass btn-glass-danger" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>
              Clear All
            </button>
          </div>

          {notifications.length === 0 ? (
            <p style={{ textCenter: 'center', color: 'var(--text-muted)', fontSize: '0.88rem', padding: '1.5rem 0' }}>
              No active notifications.
            </p>
          ) : (
            notifications.map(n => (
              <div 
                key={n.id} 
                style={{ 
                  padding: '0.85rem', 
                  borderRadius: 'var(--radius-md)',
                  background: n.unread ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.03)',
                  border: n.unread ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid var(--glass-border)',
                  display: 'flex',
                  gap: '0.75rem'
                }}
              >
                <div>
                  {n.type === 'warning' ? <AlertTriangle size={18} color="#ef4444" /> :
                   n.type === 'success' ? <CheckCircle2 size={18} color="#10b981" /> :
                   <Info size={18} color="#3b82f6" />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 600 }}>{n.title}</h4>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{n.time}</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>{n.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
