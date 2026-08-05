import React, { useState } from 'react';
import { useMentor } from '../../context/MentorContext';
import { X, Calendar, Megaphone, Send } from 'lucide-react';

export const ScheduleMeetingModal = ({ isOpen, onClose }) => {
  const { setMeetings } = useMentor();
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [studentName, setStudentName] = useState('All Mentees');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !time) return;
    const newM = {
      id: Date.now(),
      title,
      time,
      location: location || 'Zoom Online',
      tag: 'Scheduled',
      studentName
    };
    setMeetings(prev => [newM, ...prev]);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel modal-content" style={{ maxWidth: '450px' }} onClick={e => e.stopPropagation()}>
        <div className="card-header">
          <h3 className="card-title" style={{ fontSize: '1rem' }}><Calendar size={18} /> Schedule Mentorship Sync</h3>
          <button onClick={onClose} className="btn-glass btn-icon" style={{ width: '28px', height: '28px', padding: 0 }}><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit} className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Meeting Title</label>
            <input type="text" className="glass-input" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Capstone Progress Check" />
          </div>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Date & Time</label>
            <input type="text" className="glass-input" required value={time} onChange={e => setTime(e.target.value)} placeholder="e.g. 03:00 PM Today" />
          </div>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Location / Link</label>
            <input type="text" className="glass-input" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Room 402 / Zoom" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button type="button" onClick={onClose} className="btn-glass">Cancel</button>
            <button type="submit" className="btn-glass btn-glass-primary">Schedule</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const BroadcastModal = ({ isOpen, onClose }) => {
  const { setNotifications } = useMentor();
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!message) return;
    const newNotice = {
      id: Date.now(),
      title: 'Mentor Announcement',
      message,
      time: 'Just now',
      unread: true,
      type: 'info'
    };
    setNotifications(prev => [newNotice, ...prev]);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel modal-content" style={{ maxWidth: '450px' }} onClick={e => e.stopPropagation()}>
        <div className="card-header">
          <h3 className="card-title" style={{ fontSize: '1rem' }}><Megaphone size={18} /> Broadcast Announcement</h3>
          <button onClick={onClose} className="btn-glass btn-icon" style={{ width: '28px', height: '28px', padding: 0 }}><X size={16} /></button>
        </div>
        <form onSubmit={handleSend} className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Message to 10 Students</label>
            <textarea className="notes-textarea" rows={4} required value={message} onChange={e => setMessage(e.target.value)} placeholder="Type announcement message..." />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" onClick={onClose} className="btn-glass">Cancel</button>
            <button type="submit" className="btn-glass btn-glass-primary"><Send size={16} /> Broadcast</button>
          </div>
        </form>
      </div>
    </div>
  );
};
