import React, { useState } from 'react';
import { useMentor } from '../../context/MentorContext';
import { X, Save, Flag, User, IdCard, Building, Award } from 'lucide-react';

export const StudentDetailModal = () => {
  const { selectedStudent } = useMentor();

  if (!selectedStudent) return null;

  // key remounts the form when a different student is selected
  return <StudentDetailForm key={selectedStudent.id} />;
};

const StudentDetailForm = () => {
  const { selectedStudent, setSelectedStudent, updateStudentDetails, toggleFlag } = useMentor();

  const [formData, setFormData] = useState({ ...selectedStudent });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateStudentDetails({
      ...formData,
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setSelectedStudent(null);
  };

  return (
    <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
      <div className="glass-panel modal-content" onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <img 
              src={formData.avatar} 
              alt={formData.name} 
              style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-primary)' }} 
            />
            <div>
              <h3 className="card-title" style={{ fontSize: '1.15rem' }}>Edit Student Details</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Roll: {formData.rollNumber} • Reg: {formData.registerNumber}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => toggleFlag(formData.id)}
              className="btn-glass btn-icon"
              title={formData.flagged ? "Unflag Student" : "Flag Student"}
              type="button"
            >
              <Flag size={16} color={formData.flagged ? "#ef4444" : "var(--text-muted)"} fill={formData.flagged ? "#ef4444" : "none"} />
            </button>

            <button 
              onClick={() => setSelectedStudent(null)} 
              className="btn-glass btn-icon"
              title="Close Modal"
              type="button"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSave} className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Row 1: Name & Email */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Student Name
              </label>
              <input
                type="text"
                className="glass-input"
                required
                value={formData.name}
                onChange={e => handleChange('name', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Email Address
              </label>
              <input
                type="email"
                className="glass-input"
                required
                value={formData.email}
                onChange={e => handleChange('email', e.target.value)}
              />
            </div>
          </div>

          {/* Row 2: Roll Number & Register Number */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Roll Number
              </label>
              <input
                type="text"
                className="glass-input"
                required
                value={formData.rollNumber}
                onChange={e => handleChange('rollNumber', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Register Number
              </label>
              <input
                type="text"
                className="glass-input"
                required
                value={formData.registerNumber}
                onChange={e => handleChange('registerNumber', e.target.value)}
              />
            </div>
          </div>

          {/* Row 3: Department, Year & Section */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Department
              </label>
              <input
                type="text"
                className="glass-input"
                required
                value={formData.department}
                onChange={e => handleChange('department', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Year
              </label>
              <select
                className="glass-select"
                value={formData.year}
                onChange={e => handleChange('year', e.target.value)}
              >
                <option value="I Year">I Year</option>
                <option value="II Year">II Year</option>
                <option value="III Year">III Year</option>
                <option value="IV Year">IV Year</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Section
              </label>
              <input
                type="text"
                className="glass-input"
                required
                value={formData.section}
                onChange={e => handleChange('section', e.target.value)}
              />
            </div>
          </div>

          {/* Row 4: Attendance Status & Task Status */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Attendance Status
              </label>
              <select
                className="glass-select"
                value={formData.attendanceToday}
                onChange={e => handleChange('attendanceToday', e.target.value)}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Late">Late</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                Daily Task Status
              </label>
              <select
                className="glass-select"
                value={formData.taskStatus}
                onChange={e => handleChange('taskStatus', e.target.value)}
              >
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
          </div>

          {/* Row 5: Progress (%) Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.3rem' }}>
              <label style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Daily Progress (%)</label>
              <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{formData.todayProgress}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={formData.todayProgress}
              onChange={e => handleChange('todayProgress', parseInt(e.target.value))}
              style={{ width: '100%', cursor: 'pointer' }}
            />
          </div>

          {/* Row 6: Mentor Remarks */}
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
              Mentor Remarks
            </label>
            <textarea
              className="notes-textarea"
              rows={3}
              value={formData.remarks}
              onChange={e => handleChange('remarks', e.target.value)}
              placeholder="Enter mentor observations or feedback for this student..."
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--glass-border)' }}>
            <button 
              type="button" 
              onClick={() => setSelectedStudent(null)} 
              className="btn-glass"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-glass btn-glass-primary"
            >
              <Save size={16} /> Save & Update Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
