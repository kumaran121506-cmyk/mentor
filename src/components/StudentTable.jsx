import React from 'react';
import { Edit } from 'lucide-react';

export const StudentTable = ({ students, onEditStudent, onUpdateAttendance }) => {
  if (students.length === 0) {
    return (
      <div className="card empty-state">
        <p>No student records found matching the search or filter criteria.</p>
      </div>
    );
  }

  return (
    <div className="card table-container">
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Roll No.</th>
              <th>Register No.</th>
              <th>Department</th>
              <th>Year</th>
              <th>Sec</th>
              <th>Attendance Status</th>
              <th>Daily Progress</th>
              <th>Mentor Remarks</th>
              <th>Last Updated</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                {/* Student Name */}
                <td className="font-semibold text-primary">
                  {student.name}
                </td>

                {/* Roll Number */}
                <td className="font-medium">
                  {student.rollNumber}
                </td>

                {/* Register Number */}
                <td className="text-secondary text-sm">
                  {student.registerNumber}
                </td>

                {/* Department */}
                <td className="text-secondary text-sm">
                  {student.department}
                </td>

                {/* Year */}
                <td className="text-sm">
                  {student.year}
                </td>

                {/* Section */}
                <td className="text-sm font-medium">
                  {student.section}
                </td>

                {/* Attendance Status */}
                <td>
                  <div className="status-button-group">
                    <button
                      type="button"
                      onClick={() => onUpdateAttendance(student.id, 'Present')}
                      className={`status-btn present ${student.attendanceStatus === 'Present' ? 'active' : ''}`}
                    >
                      Present
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateAttendance(student.id, 'Absent')}
                      className={`status-btn absent ${student.attendanceStatus === 'Absent' ? 'active' : ''}`}
                    >
                      Absent
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateAttendance(student.id, 'Late')}
                      className={`status-btn late ${student.attendanceStatus === 'Late' ? 'active' : ''}`}
                    >
                      Late
                    </button>
                  </div>
                </td>

                {/* Daily Progress (%) */}
                <td className="progress-cell">
                  <div className="progress-header">
                    <span className="font-semibold text-sm">{student.dailyProgress}%</span>
                  </div>
                  <div className="progress-track">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${student.dailyProgress}%`,
                        backgroundColor: student.dailyProgress >= 80 ? '#10b981' :
                                         student.dailyProgress >= 50 ? '#2563eb' : '#ef4444'
                      }}
                    />
                  </div>
                </td>

                {/* Mentor Remarks */}
                <td className="remarks-cell" title={student.mentorRemarks}>
                  {student.mentorRemarks || 'No remarks added'}
                </td>

                {/* Last Updated Time */}
                <td className="text-muted text-xs">
                  {student.lastUpdated}
                </td>

                {/* Action Button */}
                <td>
                  <button
                    type="button"
                    onClick={() => onEditStudent(student)}
                    className="btn btn-edit"
                  >
                    <Edit size={14} /> Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
