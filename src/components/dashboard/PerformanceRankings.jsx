import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { Award, AlertCircle } from 'lucide-react';

export const PerformanceRankings = () => {
  const { students, setSelectedStudent } = useMentor();

  const topPerformers = [...students].sort((a, b) => b.cgpa - a.cgpa).slice(0, 3);
  const flaggedStudents = students.filter(s => s.flagged || s.weeklyAttendance < 75);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Top Performers Card */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div className="card-header" style={{ padding: '0 0 0.85rem 0', borderBottom: '1px solid var(--glass-border)' }}>
          <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
            <Award size={18} color="#f59e0b" /> Top Academic Honor Roll
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: '0.5rem' }}>
          {topPerformers.map((student, idx) => (
            <div key={student.id} className="ranking-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span className={`ranking-badge rank-${idx + 1}`}>{idx + 1}</span>
                <img 
                  src={student.avatar} 
                  alt={student.name} 
                  style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover' }} 
                />
                <div>
                  <h4 
                    style={{ fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
                    onClick={() => setSelectedStudent(student)}
                  >
                    {student.name}
                  </h4>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{student.department}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f59e0b' }}>{student.cgpa}</span>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>CGPA</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Watchlist Card */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div className="card-header" style={{ padding: '0 0 0.85rem 0', borderBottom: '1px solid var(--glass-border)' }}>
          <h3 className="card-title" style={{ fontSize: '0.95rem', color: 'var(--color-danger)' }}>
            <AlertCircle size={18} color="#ef4444" /> Mentorship Watchlist ({flaggedStudents.length})
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: '0.5rem' }}>
          {flaggedStudents.length === 0 ? (
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', padding: '0.75rem 0' }}>
              All students are performing well without active flags.
            </p>
          ) : (
            flaggedStudents.map(student => (
              <div key={student.id} className="ranking-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img 
                    src={student.avatar} 
                    alt={student.name} 
                    style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #ef4444' }} 
                  />
                  <div>
                    <h4 
                      style={{ fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
                      onClick={() => setSelectedStudent(student)}
                    >
                      {student.name}
                    </h4>
                    <span style={{ fontSize: '0.74rem', color: 'var(--color-danger)' }}>
                      Att: {student.weeklyAttendance}% • {student.attendanceToday}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedStudent(student)} 
                  className="btn-glass"
                  style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
                >
                  Action
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
