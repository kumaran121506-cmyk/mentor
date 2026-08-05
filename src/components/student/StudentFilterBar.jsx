import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { Search, Filter, ArrowUpDown, LayoutGrid, List } from 'lucide-react';

export const StudentFilterBar = () => {
  const {
    searchTerm,
    setSearchTerm,
    departmentFilter,
    setDepartmentFilter,
    attendanceFilter,
    setAttendanceFilter,
    taskStatusFilter,
    setTaskStatusFilter,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    filteredStudents
  } = useMentor();

  return (
    <div className="glass-panel filter-bar">
      <div className="filter-group">
        {/* Search */}
        <div className="search-input-wrapper" style={{ minWidth: '220px' }}>
          <Search size={16} />
          <input
            type="text"
            className="glass-input"
            placeholder="Search student or roll..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Department Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Filter size={15} color="var(--text-muted)" />
          <select
            className="glass-select"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            style={{ width: '160px' }}
          >
            <option value="All">All Departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Tech">Information Tech</option>
            <option value="Electronics & Comm">Electronics & Comm</option>
            <option value="Mechanical Eng">Mechanical Eng</option>
          </select>
        </div>

        {/* Attendance Filter */}
        <select
          className="glass-select"
          value={attendanceFilter}
          onChange={(e) => setAttendanceFilter(e.target.value)}
          style={{ width: '140px' }}
        >
          <option value="All">All Attendance</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Late">Late</option>
        </select>

        {/* Task Status Filter */}
        <select
          className="glass-select"
          value={taskStatusFilter}
          onChange={(e) => setTaskStatusFilter(e.target.value)}
          style={{ width: '140px' }}
        >
          <option value="All">All Tasks</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>

        {/* Sort By */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ArrowUpDown size={15} color="var(--text-muted)" />
          <select
            className="glass-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ width: '140px' }}
          >
            <option value="name">Sort by Name</option>
            <option value="cgpa">Sort by CGPA</option>
            <option value="attendance">Sort by Attendance</option>
            <option value="progress">Sort by Progress</option>
          </select>
        </div>
      </div>

      {/* Right Controls: Count & View Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
          Showing {filteredStudents.length} of 10
        </span>

        <div className="att-btn-group">
          <button
            onClick={() => setViewMode('table')}
            className={`att-btn ${viewMode === 'table' ? 'active present' : ''}`}
            title="Table View"
          >
            <List size={16} />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`att-btn ${viewMode === 'grid' ? 'active present' : ''}`}
            title="Grid Card View"
          >
            <LayoutGrid size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
