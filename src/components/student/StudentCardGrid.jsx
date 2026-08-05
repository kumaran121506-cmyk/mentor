import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { Flag, Eye, Mail, BookOpen, Award, CheckCircle2 } from 'lucide-react';

export const StudentCardGrid = () => {
  const {
    filteredStudents,
    updateAttendance,
    updateTaskStatus,
    toggleFlag,
    setSelectedStudent
  } = useMentor();

  return (
    <div className="student-card-grid">
      {filteredStudents.map(student => (
        <div key={student.id} className="glass-panel student-grid-card glass-panel-hover">
          {/* Card Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <img src={student.avatar} alt={student.name} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-primary)' }} />
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{student.name}</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{student.rollNumber} • {student.department}</span>
              </div>
            </div>
            <button
              onClick={() => toggleFlag(student.id)}
              className="btn-glass btn-icon"
              style={{ width: '32px', height: '32px', padding: 0 }}
            >
              <Flag size={14} color={student.flagged ? "#ef4444" : "var(--text-muted)"} fill={student.flagged ? "#ef4444" : "none"} />
            </button>
          </div>

          {/* Quick Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', background: 'rgba(255,255,255,0.03)', padding: '0.65rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Weekly</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-primary)' }}>{student.weeklyAttendance}%</span>
            </div>
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>CGPA</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f59e0b' }}>{student.cgpa}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Assignments</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-success)' }}>{student.assignmentsSubmitted}/8</span>
            </div>
          </div>

          {/* Attendance Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Attendance Today:</span>
            <div className="att-btn-group">
              <button
                onClick={() => updateAttendance(student.id, 'Present')}
                className={`att-btn ${student.attendanceToday === 'Present' ? 'active present' : ''}`}
              >
                Present
              </button>
              <button
                onClick={() => updateAttendance(student.id, 'Absent')}
                className={`att-btn ${student.attendanceToday === 'Absent' ? 'active absent' : ''}`}
              >
                Absent
              </button>
              <button
                onClick={() => updateAttendance(student.id, 'Late')}
                className={`att-btn ${student.attendanceToday === 'Late' ? 'active late' : ''}`}
              >
                Late
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.2rem' }}>
              <span>Task Progress</span>
              <span style={{ fontWeight: 600 }}>{student.todayProgress}%</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: `${student.todayProgress}%`, background: 'var(--color-primary)' }} />
            </div>
          </div>

          {/* Card Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid var(--glass-border)' }}>
            <span className={`badge badge-${student.taskStatus.toLowerCase().replace(' ', '-')}`}>
              {student.taskStatus}
            </span>
            <button
              onClick={() => setSelectedStudent(student)}
              className="btn-glass"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
            >
              <Eye size={14} /> Profile
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
