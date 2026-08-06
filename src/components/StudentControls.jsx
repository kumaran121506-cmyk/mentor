import React from 'react';
import { Search, X, Filter, Users, RotateCcw } from 'lucide-react';

export function StudentControls({
  searchTerm,
  setSearchTerm,
  departmentFilter,
  setDepartmentFilter,
  yearFilter,
  setYearFilter,
  departments,
  years,
  totalStudentsCount,
  filteredCount,
  onResetFilters
}) {
  const isFiltered = searchTerm !== '' || departmentFilter !== 'All' || yearFilter !== 'All';

  return (
    <div className="student-controls-wrapper">
      <div className="student-list-header">
        <div className="title-group">
          <h2 className="student-list-title">Student List</h2>
          <div className="total-students-badge">
            <Users size={16} className="badge-icon" />
            <span>Total Students: <strong>{totalStudentsCount}</strong></span>
            {isFiltered && (
              <span className="filtered-indicator">(Filtered: {filteredCount})</span>
            )}
          </div>
        </div>

        {isFiltered && (
          <button className="reset-filters-btn" onClick={onResetFilters}>
            <RotateCcw size={14} />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      <div className="controls-bar glass-card">
        {/* Search Input */}
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by student name, reg no, department, or year..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              className="clear-search-btn" 
              onClick={() => setSearchTerm('')} 
              aria-label="Clear search text"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter Group */}
        <div className="filter-group">
          <div className="filter-item">
            <Filter size={16} className="filter-icon" />
            <select
              className="filter-select"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              aria-label="Filter by Department"
            >
              <option value="All">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div className="filter-item">
            <select
              className="filter-select"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter by Year"
            >
              <option value="All">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
