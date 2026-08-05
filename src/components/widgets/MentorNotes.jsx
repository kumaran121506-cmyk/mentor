import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { StickyNote, Check } from 'lucide-react';

export const MentorNotes = () => {
  const { mentorNotes, setMentorNotes } = useMentor();

  return (
    <div className="glass-panel" style={{ padding: '1.25rem' }}>
      <div className="card-header" style={{ padding: '0 0 0.85rem 0', borderBottom: '1px solid var(--glass-border)', marginBottom: '0.85rem' }}>
        <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
          <StickyNote size={18} color="#f59e0b" /> Mentor Scratchpad
        </h3>
        <span style={{ fontSize: '0.72rem', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
          <Check size={12} /> Auto-saved
        </span>
      </div>

      <textarea
        className="notes-textarea"
        value={mentorNotes}
        onChange={(e) => setMentorNotes(e.target.value)}
        placeholder="Write quick notes, reminders, or observations..."
      />
    </div>
  );
};
