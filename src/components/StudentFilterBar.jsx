import React from 'react';
import { Search, Filter, RefreshCw } from 'lucide-react';

export const StudentFilterBar = ({ 
  searchTerm, 
  setSearchTerm, 
  attendanceFilter, 
  setAttendanceFilter,
  totalCount,
  onReset
}) => {
  return (
    <div className="card filter-bar-card">
      <div className="filter-controls">
        {/* Search Input */}
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search student by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter Dropdown */}
        <div className="filter-select-wrapper">
          <Filter size={16} className="filter-icon" />
          <select
            className="form-select"
            value={attendanceFilter}
            onChange={(e) => setAttendanceFilter(e.target.value)}
          >
            <option value="All">All Attendance Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
          </select>
        </div>
      </div>

      <div className="filter-stats">
        <span className="stats-badge">
          Showing <strong>{totalCount}</strong> of 10 Mentees
        </span>
        <button 
          onClick={onReset} 
          className="btn btn-secondary btn-icon-text"
          title="Reset to default student data"
        >
          <RefreshCw size={14} /> Reset Data
        </button>
      </div>
    </div>
  );
};
