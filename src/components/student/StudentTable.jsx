import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { Flag, Eye, Edit3 } from 'lucide-react';

export const StudentTable = () => {
  const {
    filteredStudents,
    updateAttendance,
    updateProgress,
    toggleFlag,
    setSelectedStudent
  } = useMentor();

  if (filteredStudents.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>No student records match the active search or filters.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel table-responsive">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student Info</th>
            <th>Roll & Reg No</th>
            <th>Dept & Year / Sec</th>
            <th>Attendance Status</th>
            <th>Daily Progress (%)</th>
            <th>Mentor Remarks</th>
            <th>Last Updated</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map(student => (
            <tr key={student.id}>
              {/* Profile Photo & Name */}
              <td>
                <div className="student-profile-cell">
                  <img 
                    src={student.avatar} 
                    alt={student.name} 
                    className="student-avatar" 
                  />
                  <div>
                    <div className="student-info-name">
                      <span>{student.name}</span>
                      {student.flagged && (
                        <Flag size={14} color="#ef4444" fill="#ef4444" title="Flagged for follow-up" />
                      )}
                    </div>
                    <div className="student-info-meta">{student.email}</div>
                  </div>
                </div>
              </td>

              {/* Roll & Register Number */}
              <td>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{student.rollNumber}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Reg: {student.registerNumber}</div>
              </td>

              {/* Department, Year & Section */}
              <td>
                <div style={{ fontWeight: 500 }}>{student.department}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {student.year} • {student.section}
                </div>
              </td>

              {/* Daily Attendance Buttons */}
              <td>
                <div className="att-btn-group">
                  <button
                    onClick={() => updateAttendance(student.id, 'Present')}
                    className={`att-btn ${student.attendanceToday === 'Present' ? 'active present' : ''}`}
                    title="Mark Present"
                  >
                    Present
                  </button>
                  <button
                    onClick={() => updateAttendance(student.id, 'Absent')}
                    className={`att-btn ${student.attendanceToday === 'Absent' ? 'active absent' : ''}`}
                    title="Mark Absent"
                  >
                    Absent
                  </button>
                  <button
                    onClick={() => updateAttendance(student.id, 'Late')}
                    className={`att-btn ${student.attendanceToday === 'Late' ? 'active late' : ''}`}
                    title="Mark Late"
                  >
                    Late
                  </button>
                </div>
              </td>

              {/* Progress (%) Bar & Slider */}
              <td style={{ minWidth: '140px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600 }}>{student.todayProgress}%</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{student.taskStatus}</span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar-fill"
                    style={{ 
                      width: `${student.todayProgress}%`,
                      background: student.todayProgress >= 80 ? 'linear-gradient(90deg, #10b981, #34d399)' :
                                  student.todayProgress >= 50 ? 'linear-gradient(90deg, #3b82f6, #60a5fa)' :
                                  'linear-gradient(90deg, #ef4444, #f87171)'
                    }}
                  />
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={student.todayProgress}
                  onChange={(e) => updateProgress(student.id, e.target.value)}
                  style={{ width: '100%', marginTop: '0.25rem', cursor: 'pointer', height: '4px' }}
                />
              </td>

              {/* Remarks */}
              <td style={{ maxWidth: '220px' }}>
                <div 
                  style={{ 
                    fontSize: '0.82rem', 
                    color: 'var(--text-secondary)', 
                    whiteSpace: 'nowrap', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis',
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedStudent(student)}
                  title={student.remarks}
                >
                  {student.remarks || 'Click to add remarks...'}
                </div>
              </td>

              {/* Last Updated Time */}
              <td>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.lastUpdated}</span>
              </td>

              {/* Actions */}
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <button 
                    onClick={() => toggleFlag(student.id)}
                    className="btn-glass btn-icon"
                    style={{ width: '32px', height: '32px', padding: 0 }}
                    title={student.flagged ? "Unflag student" : "Flag for follow-up"}
                  >
                    <Flag size={14} color={student.flagged ? "#ef4444" : "var(--text-muted)"} fill={student.flagged ? "#ef4444" : "none"} />
                  </button>

                  <button 
                    onClick={() => setSelectedStudent(student)}
                    className="btn-glass btn-icon"
                    style={{ width: '32px', height: '32px', padding: 0 }}
                    title="Edit Student Details"
                  >
                    <Edit3 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
