import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

export const EditStudentModal = ({ student, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    registerNumber: '',
    department: '',
    year: '',
    section: '',
    attendanceStatus: 'Present',
    dailyProgress: 0,
    mentorRemarks: ''
  });

  useEffect(() => {
    if (student) {
      setFormData({ ...student });
    }
  }, [student]);

  if (!isOpen || !student) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'dailyProgress' ? Math.min(100, Math.max(0, Number(value))) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Edit Student Details</h3>
          <button type="button" onClick={onClose} className="btn-close" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Row 1: Name & Roll Number */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Student Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Roll Number</label>
              <input
                type="text"
                name="rollNumber"
                className="form-input"
                required
                value={formData.rollNumber}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Row 2: Register Number & Department */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Register Number</label>
              <input
                type="text"
                name="registerNumber"
                className="form-input"
                required
                value={formData.registerNumber}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input
                type="text"
                name="department"
                className="form-input"
                required
                value={formData.department}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Row 3: Year & Section */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Year</label>
              <select
                name="year"
                className="form-select"
                value={formData.year}
                onChange={handleChange}
              >
                <option value="I Year">I Year</option>
                <option value="II Year">II Year</option>
                <option value="III Year">III Year</option>
                <option value="IV Year">IV Year</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Section</label>
              <input
                type="text"
                name="section"
                className="form-input"
                required
                value={formData.section}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Row 4: Attendance & Progress */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Attendance Status</label>
              <select
                name="attendanceStatus"
                className="form-select"
                value={formData.attendanceStatus}
                onChange={handleChange}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Late">Late</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Daily Progress (%)</label>
              <input
                type="number"
                name="dailyProgress"
                min="0"
                max="100"
                className="form-input"
                required
                value={formData.dailyProgress}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Row 5: Mentor Remarks */}
          <div className="form-group">
            <label className="form-label">Mentor Remarks</label>
            <textarea
              name="mentorRemarks"
              className="form-textarea"
              rows={3}
              value={formData.mentorRemarks}
              onChange={handleChange}
              placeholder="Enter remarks or recommendations..."
            />
          </div>

          {/* Modal Actions */}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Save & Update Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
