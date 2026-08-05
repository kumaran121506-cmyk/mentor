import React, { useState, useMemo, useEffect } from 'react';
import { INITIAL_STUDENTS } from './data/studentData';
import { MentorCard } from './components/MentorCard';
import { StudentFilterBar } from './components/StudentFilterBar';
import { StudentTable } from './components/StudentTable';
import { EditStudentModal } from './components/EditStudentModal';
import { UserCheck, UserX, Clock, Users } from 'lucide-react';
import './App.css';

export default function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('mentor_dashboard_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [attendanceFilter, setAttendanceFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('mentor_dashboard_students', JSON.stringify(students));
  }, [students]);

  // Quick Attendance Update (P / A / L)
  const handleUpdateAttendance = (studentId, newStatus) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          attendanceStatus: newStatus,
          lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return s;
    }));
  };

  // Open Edit Modal
  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  // Save Modal Edits
  const handleSaveStudent = (updatedStudent) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  // Reset to default data
  const handleResetData = () => {
    setStudents(INITIAL_STUDENTS);
    setSearchTerm('');
    setAttendanceFilter('All');
    localStorage.removeItem('mentor_dashboard_students');
  };

  // Filter & Search Logic
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesAttendance = attendanceFilter === 'All' || student.attendanceStatus === attendanceFilter;
      return matchesSearch && matchesAttendance;
    });
  }, [students, searchTerm, attendanceFilter]);

  // Metrics
  const presentCount = students.filter(s => s.attendanceStatus === 'Present').length;
  const absentCount = students.filter(s => s.attendanceStatus === 'Absent').length;
  const lateCount = students.filter(s => s.attendanceStatus === 'Late').length;

  return (
    <div className="app-layout">
      {/* Top Navbar */}
      <header className="top-header">
        <div className="header-container">
          <div className="brand-logo">
            <span className="logo-icon">📊</span>
            <h2>Mentor Dashboard</h2>
          </div>
          <div className="header-tagline">
            Apollo Engineering College • Artificial Intelligence & Data Science
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="main-content">
        {/* Mentor Information Card */}
        <section className="section-mentor">
          <MentorCard />
        </section>

        {/* Attendance Overview Summary */}
        <section className="section-summary-cards">
          <div className="summary-card-item blue">
            <div className="summary-card-icon"><Users size={20} /></div>
            <div>
              <span className="summary-card-label">Assigned Mentees</span>
              <h3 className="summary-card-value">10 Mentees</h3>
            </div>
          </div>

          <div className="summary-card-item green">
            <div className="summary-card-icon"><UserCheck size={20} /></div>
            <div>
              <span className="summary-card-label">Present Today</span>
              <h3 className="summary-card-value">{presentCount} Students</h3>
            </div>
          </div>

          <div className="summary-card-item red">
            <div className="summary-card-icon"><UserX size={20} /></div>
            <div>
              <span className="summary-card-label">Absent Today</span>
              <h3 className="summary-card-value">{absentCount} Students</h3>
            </div>
          </div>

          <div className="summary-card-item orange">
            <div className="summary-card-icon"><Clock size={20} /></div>
            <div>
              <span className="summary-card-label">Late Today</span>
              <h3 className="summary-card-value">{lateCount} Students</h3>
            </div>
          </div>
        </section>

        {/* Student Details Management */}
        <section className="section-students">
          <div className="section-header">
            <h2 className="section-title">Student Details & Daily Tracking</h2>
            <span className="section-subtitle">Manage daily attendance, task progress %, and mentor remarks</span>
          </div>

          {/* Search & Filter Bar */}
          <StudentFilterBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            attendanceFilter={attendanceFilter}
            setAttendanceFilter={setAttendanceFilter}
            totalCount={filteredStudents.length}
            onReset={handleResetData}
          />

          {/* Student Data Table */}
          <StudentTable
            students={filteredStudents}
            onEditStudent={handleEditStudent}
            onUpdateAttendance={handleUpdateAttendance}
          />
        </section>
      </main>

      {/* Edit Student Details Modal */}
      <EditStudentModal
        student={selectedStudent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveStudent}
      />
    </div>
  );
}
