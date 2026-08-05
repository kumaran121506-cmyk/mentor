import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { exportStudentsToCSV } from '../../utils/exportHelper';
import { CheckCheck, Download, CalendarPlus, Megaphone } from 'lucide-react';

export const QuickActions = ({ onOpenMeetingModal, onOpenBroadcastModal }) => {
  const { markAllPresent, students } = useMentor();

  return (
    <div className="glass-panel" style={{ padding: '1.25rem' }}>
      <h3 className="card-title" style={{ marginBottom: '1rem', fontSize: '1rem' }}>
        Quick Mentor Actions
      </h3>
      <div className="quick-actions-grid">
        <button className="action-card-btn" onClick={markAllPresent}>
          <CheckCheck size={24} color="#10b981" />
          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Mark All Present</span>
        </button>

        <button className="action-card-btn" onClick={() => exportStudentsToCSV(students)}>
          <Download size={24} color="#3b82f6" />
          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Export CSV Report</span>
        </button>

        <button className="action-card-btn" onClick={onOpenMeetingModal}>
          <CalendarPlus size={24} color="#8b5cf6" />
          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Schedule Meeting</span>
        </button>

        <button className="action-card-btn" onClick={onOpenBroadcastModal}>
          <Megaphone size={24} color="#f59e0b" />
          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Broadcast Notice</span>
        </button>
      </div>
    </div>
  );
};
