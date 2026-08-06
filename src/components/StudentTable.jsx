import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, SearchX } from 'lucide-react';

export function StudentTable({ students, sortConfig, onSort, onResetFilters }) {
  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <ArrowUpDown size={14} className="sort-icon inactive" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp size={14} className="sort-icon active" />
    ) : (
      <ArrowDown size={14} className="sort-icon active" />
    );
  };

  const getYearBadgeClass = (year) => {
    switch (year) {
      case 'I Year':
        return 'badge-year-1';
      case 'II Year':
        return 'badge-year-2';
      case 'III Year':
        return 'badge-year-3';
      case 'IV Year':
        return 'badge-year-4';
      default:
        return 'badge-year-default';
    }
  };

  const getDepartmentTagClass = (dept) => {
    if (dept.includes('Computer') || dept.includes('Data') || dept.includes('Information')) return 'dept-tech';
    if (dept.includes('Intelligence') || dept.includes('AIML')) return 'dept-ai';
    if (dept.includes('Electronics') || dept.includes('Electrical')) return 'dept-ee';
    if (dept.includes('Mechanical') || dept.includes('Civil')) return 'dept-eng';
    return 'dept-sci';
  };

  if (students.length === 0) {
    return (
      <div className="empty-table-container glass-card">
        <div className="empty-icon-wrapper">
          <SearchX size={44} className="empty-icon" />
        </div>
        <h3 className="empty-title">No Students Found</h3>
        <p className="empty-description">
          We couldn't find any students matching your search criteria or active filters.
        </p>
        <button className="empty-reset-btn" onClick={onResetFilters}>
          Reset Search & Filters
        </button>
      </div>
    );
  }

  return (
    <div className="table-responsive-container glass-card">
      <table className="student-table">
        <thead>
          <tr>
            <th 
              className="sortable-th col-sno" 
              onClick={() => onSort('sNo')}
              title="Click to sort by S.No"
            >
              <div className="th-content">
                <span>S.No</span>
                {getSortIcon('sNo')}
              </div>
            </th>
            <th 
              className="sortable-th col-name" 
              onClick={() => onSort('name')}
              title="Click to sort by Student Name"
            >
              <div className="th-content">
                <span>Student Name</span>
                {getSortIcon('name')}
              </div>
            </th>
            <th 
              className="sortable-th col-reg" 
              onClick={() => onSort('registerNo')}
              title="Click to sort by Register No."
            >
              <div className="th-content">
                <span>Register No.</span>
                {getSortIcon('registerNo')}
              </div>
            </th>
            <th 
              className="sortable-th col-dept" 
              onClick={() => onSort('department')}
              title="Click to sort by Department"
            >
              <div className="th-content">
                <span>Department</span>
                {getSortIcon('department')}
              </div>
            </th>
            <th 
              className="sortable-th col-year" 
              onClick={() => onSort('year')}
              title="Click to sort by Year"
            >
              <div className="th-content">
                <span>Year</span>
                {getSortIcon('year')}
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.registerNo} className="student-table-row">
              <td className="cell-sno">{student.sNo}</td>
              <td className="cell-name">
                <span className="student-full-name">{student.name}</span>
              </td>
              <td className="cell-reg">
                <code className="reg-number-code">{student.registerNo}</code>
              </td>
              <td className="cell-dept">
                <span className={`dept-badge ${getDepartmentTagClass(student.department)}`}>
                  {student.department}
                </span>
              </td>
              <td className="cell-year">
                <span className={`year-badge ${getYearBadgeClass(student.year)}`}>
                  {student.year}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
