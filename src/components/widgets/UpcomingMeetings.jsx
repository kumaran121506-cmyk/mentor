import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { Calendar, MapPin, Plus, User } from 'lucide-react';

export const UpcomingMeetings = ({ onOpenAddMeeting }) => {
  const { meetings } = useMentor();

  return (
    <div className="glass-panel" style={{ padding: '1.25rem' }}>
      <div className="card-header" style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--glass-border)', marginBottom: '1rem' }}>
        <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
          <Calendar size={18} color="#8b5cf6" /> Upcoming Sync & Meetings
        </h3>
        <button 
          onClick={onOpenAddMeeting} 
          className="btn-glass btn-icon" 
          style={{ width: '28px', height: '28px', padding: 0 }}
          title="Schedule New Meeting"
        >
          <Plus size={14} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {meetings.map(m => (
          <div 
            key={m.id} 
            style={{ 
              padding: '0.85rem', 
              borderRadius: 'var(--radius-md)', 
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h4 style={{ fontSize: '0.86rem', fontWeight: 600 }}>{m.title}</h4>
              <span className="badge badge-in-progress" style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem' }}>{m.tag}</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <span><Calendar size={12} style={{ verticalAlign: 'middle', marginRight: '3px' }} />{m.time}</span>
              <span><MapPin size={12} style={{ verticalAlign: 'middle', marginRight: '3px' }} />{m.location}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
