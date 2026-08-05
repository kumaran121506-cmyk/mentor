import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { Clock, CheckCircle2, AlertTriangle, Users, BookOpen } from 'lucide-react';

export const ActivityTimeline = () => {
  const { timeline } = useMentor();

  return (
    <div className="glass-panel" style={{ padding: '1.25rem' }}>
      <div className="card-header" style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--glass-border)', marginBottom: '1.25rem' }}>
        <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
          <Clock size={18} /> Daily Activity Timeline
        </h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Live Updates</span>
      </div>

      <div className="timeline-list">
        {timeline.map(item => (
          <div key={item.id} className={`timeline-item ${item.type || ''}`}>
            <div className="timeline-dot" />
            <div className="timeline-header">
              <span className="timeline-title">{item.title}</span>
              <span className="timeline-time">{item.time}</span>
            </div>
            <div className="timeline-desc">{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
