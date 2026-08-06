import React, { useState, useMemo, useEffect } from 'react';
import { INITIAL_STUDENTS, MENTOR_NAME } from './data/studentData';
import { Header } from './components/Header';
import { StudentControls } from './components/StudentControls';
import { StudentTable } from './components/StudentTable';
import { Pagination } from './components/Pagination';
import './App.css';

export default function App() {
  const [students] = useState(INITIAL_STUDENTS);

  // Filters & Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');

  // Sorting State
  const [sortConfig, setSortConfig] = useState({ key: 'sNo', direction: 'asc' });

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('mentor_dashboard_theme');
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('mentor_dashboard_theme', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  }, [darkMode]);

  // Extract unique departments & years for dropdowns
  const departments = useMemo(() => {
    const set = new Set(students.map(s => s.department));
    return Array.from(set).sort();
  }, [students]);

  const years = useMemo(() => {
    return ['I Year', 'II Year', 'III Year', 'IV Year'];
  }, []);

  // Filter & Search Logic
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const term = searchTerm.trim().toLowerCase();
      const matchesSearch =
        term === '' ||
        student.name.toLowerCase().includes(term) ||
        student.registerNo.toLowerCase().includes(term) ||
        student.department.toLowerCase().includes(term) ||
        student.year.toLowerCase().includes(term);

      const matchesDept = departmentFilter === 'All' || student.department === departmentFilter;
      const matchesYear = yearFilter === 'All' || student.year === yearFilter;

      return matchesSearch && matchesDept && matchesYear;
    });
  }, [students, searchTerm, departmentFilter, yearFilter]);

  // Sorting Logic
  const sortedStudents = useMemo(() => {
    const sorted = [...filteredStudents];
    if (!sortConfig.key) return sorted;

    sorted.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [filteredStudents, sortConfig]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, departmentFilter, yearFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(sortedStudents.length / pageSize);
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedStudents.slice(startIndex, startIndex + pageSize);
  }, [sortedStudents, currentPage, pageSize]);

  // Toggle sorting column
  const handleSort = (columnKey) => {
    setSortConfig(prev => {
      if (prev.key === columnKey) {
        return {
          key: columnKey,
          direction: prev.direction === 'asc' ? 'desc' : 'asc'
        };
      }
      return { key: columnKey, direction: 'asc' };
    });
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setDepartmentFilter('All');
    setYearFilter('All');
    setSortConfig({ key: 'sNo', direction: 'asc' });
    setCurrentPage(1);
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['S.No', 'Student Name', 'Register No.', 'Department', 'Year'];
    const rows = sortedStudents.map(s => [
      s.sNo,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.registerNo}"`,
      `"${s.department.replace(/"/g, '""')}"`,
      `"${s.year}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Student_List_${MENTOR_NAME.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export PDF / Print
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className={`app-root ${darkMode ? 'dark' : 'light'}`}>
      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
      />

      {/* Main Content Area */}
      <main className="main-container">
        {/* Student List Section */}
        <section className="student-section">
          {/* Controls, Search & Filters */}
          <StudentControls
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            departmentFilter={departmentFilter}
            setDepartmentFilter={setDepartmentFilter}
            yearFilter={yearFilter}
            setYearFilter={setYearFilter}
            departments={departments}
            years={years}
            totalStudentsCount={students.length}
            filteredCount={filteredStudents.length}
            onResetFilters={handleResetFilters}
          />

          {/* Student Table */}
          <StudentTable
            students={paginatedStudents}
            sortConfig={sortConfig}
            onSort={handleSort}
            onResetFilters={handleResetFilters}
          />

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={sortedStudents.length}
            onPageChange={setCurrentPage}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="mentor-footer">
        <p>© {new Date().getFullYear()} Mentor Portal – S. Logeshwari. All rights reserved.</p>
      </footer>
    </div>
  );
}
