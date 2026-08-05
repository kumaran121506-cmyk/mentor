import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { INITIAL_STUDENTS, INITIAL_TIMELINE, INITIAL_MEETINGS, INITIAL_NOTIFICATIONS } from '../data/initialStudents';

const MentorContext = createContext();

export const MentorProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('mentor_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [timeline, setTimeline] = useState(() => {
    const saved = localStorage.getItem('mentor_timeline');
    return saved ? JSON.parse(saved) : INITIAL_TIMELINE;
  });

  const [meetings, setMeetings] = useState(() => {
    const saved = localStorage.getItem('mentor_meetings');
    return saved ? JSON.parse(saved) : INITIAL_MEETINGS;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('mentor_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [mentorNotes, setMentorNotes] = useState(() => {
    return localStorage.getItem('mentor_scratchpad') || 
      "• Follow up with David Miller regarding missed thermodynamic lab.\n• Capstone presentation scheduled for Friday at 10 AM.\n• Review Chloe's UI/UX redesign wireframes.";
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('mentor_theme') || 'dark';
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [attendanceFilter, setAttendanceFilter] = useState('All');
  const [taskStatusFilter, setTaskStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'students' | 'analytics' | 'meetings' | 'timeline'

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('mentor_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('mentor_timeline', JSON.stringify(timeline));
  }, [timeline]);

  useEffect(() => {
    localStorage.setItem('mentor_meetings', JSON.stringify(meetings));
  }, [meetings]);

  useEffect(() => {
    localStorage.setItem('mentor_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('mentor_scratchpad', mentorNotes);
  }, [mentorNotes]);

  useEffect(() => {
    localStorage.setItem('mentor_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Helper to add activity log
  const addTimelineEvent = (title, description, type = 'attendance') => {
    const newEvent = {
      id: Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      title,
      description,
      type
    };
    setTimeline(prev => [newEvent, ...prev.slice(0, 19)]);
  };

  // Student Actions
  const updateAttendance = (studentId, newStatus) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const updated = {
          ...s,
          attendanceToday: newStatus,
          lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        addTimelineEvent(
          `Attendance Changed: ${s.name}`,
          `Status changed to "${newStatus}" by mentor.`,
          newStatus === 'Absent' ? 'alert' : 'attendance'
        );
        return updated;
      }
      return s;
    }));
  };

  const updateTaskStatus = (studentId, newStatus) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const progressVal = newStatus === 'Completed' ? 100 : (newStatus === 'Overdue' ? 25 : s.todayProgress);
        const updated = {
          ...s,
          taskStatus: newStatus,
          todayProgress: progressVal,
          lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        addTimelineEvent(
          `Task Status Updated: ${s.name}`,
          `Task status set to "${newStatus}".`,
          'assignment'
        );
        return updated;
      }
      return s;
    }));
  };

  const updateProgress = (studentId, newProgress) => {
    const val = Math.min(100, Math.max(0, Number(newProgress)));
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        let autoStatus = s.taskStatus;
        if (val === 100) autoStatus = 'Completed';
        else if (val > 0 && autoStatus === 'Pending') autoStatus = 'In Progress';
        return {
          ...s,
          todayProgress: val,
          taskStatus: autoStatus,
          lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return s;
    }));
  };

  const updateRemarks = (studentId, remarksText) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          remarks: remarksText,
          lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return s;
    }));
  };

  const toggleFlag = (studentId) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const nextFlag = !s.flagged;
        addTimelineEvent(
          nextFlag ? `Flagged for Follow-up: ${s.name}` : `Unflagged: ${s.name}`,
          nextFlag ? `Mentor flagged student for academic review.` : `Follow-up resolved by mentor.`,
          nextFlag ? 'alert' : 'attendance'
        );
        return { ...s, flagged: nextFlag };
      }
      return s;
    }));
  };

  const updateStudentDetails = (updatedStudent) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    addTimelineEvent(`Profile Updated: ${updatedStudent.name}`, `Updated details & academic records.`, `info`);
  };

  const markAllPresent = () => {
    setStudents(prev => prev.map(s => ({
      ...s,
      attendanceToday: 'Present',
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })));
    addTimelineEvent('Batch Action Performed', 'Marked all 10 students as Present for today.', 'attendance');
  };

  const resetAllData = () => {
    setStudents(INITIAL_STUDENTS);
    setTimeline(INITIAL_TIMELINE);
    setMeetings(INITIAL_MEETINGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    localStorage.clear();
  };

  // Filter & Sort Logic
  const filteredStudents = useMemo(() => {
    return students
      .filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = departmentFilter === 'All' || student.department === departmentFilter;
        const matchesAtt = attendanceFilter === 'All' || student.attendanceToday === attendanceFilter;
        const matchesTask = taskStatusFilter === 'All' || student.taskStatus === taskStatusFilter;
        return matchesSearch && matchesDept && matchesAtt && matchesTask;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'cgpa') return b.cgpa - a.cgpa;
        if (sortBy === 'attendance') return b.weeklyAttendance - a.weeklyAttendance;
        if (sortBy === 'progress') return b.todayProgress - a.todayProgress;
        return 0;
      });
  }, [students, searchTerm, departmentFilter, attendanceFilter, taskStatusFilter, sortBy]);

  // Computed Overview Metrics
  const metrics = useMemo(() => {
    const total = students.length;
    const presentCount = students.filter(s => s.attendanceToday === 'Present').length;
    const absentCount = students.filter(s => s.attendanceToday === 'Absent').length;
    const lateCount = students.filter(s => s.attendanceToday === 'Late').length;
    
    const avgAttendance = (students.reduce((acc, s) => acc + s.weeklyAttendance, 0) / total).toFixed(1);
    const avgCgpa = (students.reduce((acc, s) => acc + s.cgpa, 0) / total).toFixed(2);
    
    const submittedAssignments = students.reduce((acc, s) => acc + s.assignmentsSubmitted, 0);
    const pendingAssignments = students.reduce((acc, s) => acc + s.assignmentsPending, 0);
    const flaggedCount = students.filter(s => s.flagged).length;

    return {
      total,
      presentCount,
      absentCount,
      lateCount,
      avgAttendance,
      avgCgpa,
      submittedAssignments,
      pendingAssignments,
      flaggedCount
    };
  }, [students]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <MentorContext.Provider value={{
      students,
      filteredStudents,
      metrics,
      timeline,
      meetings,
      notifications,
      mentorNotes,
      theme,
      searchTerm,
      departmentFilter,
      attendanceFilter,
      taskStatusFilter,
      sortBy,
      selectedStudent,
      viewMode,
      activeTab,
      setSearchTerm,
      setDepartmentFilter,
      setAttendanceFilter,
      setTaskStatusFilter,
      setSortBy,
      setSelectedStudent,
      setViewMode,
      setActiveTab,
      setMentorNotes,
      updateAttendance,
      updateTaskStatus,
      updateProgress,
      updateRemarks,
      toggleFlag,
      updateStudentDetails,
      markAllPresent,
      resetAllData,
      toggleTheme,
      setNotifications,
      setMeetings
    }}>
      {children}
    </MentorContext.Provider>
  );
};

export const useMentor = () => useContext(MentorContext);
