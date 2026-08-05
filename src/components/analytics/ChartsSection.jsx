import React from 'react';
import { useMentor } from '../../context/MentorContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { BarChart3, TrendingUp, PieChart, Activity, Award } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const ChartsSection = () => {
  const { students, metrics, theme } = useMentor();

  const isDark = theme === 'dark';
  const textColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)';

  // 1. Daily Attendance Bar Data
  const dailyAttendanceData = {
    labels: ['Present', 'Absent', 'Late'],
    datasets: [{
      label: 'Students Count',
      data: [metrics.presentCount, metrics.absentCount, metrics.lateCount],
      backgroundColor: [
        'rgba(16, 185, 129, 0.85)',
        'rgba(239, 68, 68, 0.85)',
        'rgba(245, 158, 11, 0.85)'
      ],
      borderColor: [
        '#10b981',
        '#ef4444',
        '#f59e0b'
      ],
      borderWidth: 1.5,
      borderRadius: 8
    }]
  };

  // 2. Weekly Attendance Line Data (5-day simulated trend)
  const weeklyAttendanceData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri (Today)'],
    datasets: [{
      label: 'Average Cohort Attendance %',
      data: [88, 92, 85, 94, parseFloat(metrics.avgAttendance)],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.18)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#3b82f6',
      pointRadius: 5
    }]
  };

  // 3. Assignment Status Doughnut Data
  const completedCount = students.filter(s => s.taskStatus === 'Completed').length;
  const inProgressCount = students.filter(s => s.taskStatus === 'In Progress').length;
  const pendingCount = students.filter(s => s.taskStatus === 'Pending').length;
  const overdueCount = students.filter(s => s.taskStatus === 'Overdue').length;

  const assignmentStatusData = {
    labels: ['Completed', 'In Progress', 'Pending', 'Overdue'],
    datasets: [{
      data: [completedCount, inProgressCount, pendingCount, overdueCount],
      backgroundColor: [
        'rgba(16, 185, 129, 0.85)',
        'rgba(59, 130, 246, 0.85)',
        'rgba(6, 182, 212, 0.85)',
        'rgba(239, 68, 68, 0.85)'
      ],
      borderColor: isDark ? '#0f172a' : '#ffffff',
      borderWidth: 2
    }]
  };

  // 4. Student Today's Progress Area/Line Data across 10 students
  const progressLabels = students.map(s => s.name.split(' ')[0]);
  const progressData = {
    labels: progressLabels,
    datasets: [{
      label: 'Today Progress (%)',
      data: students.map(s => s.todayProgress),
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.25)',
      fill: true,
      tension: 0.3,
      pointRadius: 4
    }]
  };

  // 5. CGPA Comparison Bar Data
  const cgpaSortedStudents = [...students].sort((a, b) => b.cgpa - a.cgpa);
  const cgpaData = {
    labels: cgpaSortedStudents.map(s => s.name.split(' ')[0]),
    datasets: [{
      label: 'CGPA',
      data: cgpaSortedStudents.map(s => s.cgpa),
      backgroundColor: 'rgba(245, 158, 11, 0.85)',
      borderColor: '#f59e0b',
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: textColor, font: { family: 'Inter', size: 11 } }
      }
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Inter', size: 10 } }
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Inter', size: 10 } }
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Row 1: Daily Bar & Weekly Line */}
      <div className="dashboard-grid">
        <div className="col-6 glass-panel" style={{ padding: '1.25rem' }}>
          <div className="card-header" style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
            <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
              <BarChart3 size={18} /> Daily Attendance Breakdown
            </h3>
          </div>
          <div style={{ height: '240px', marginTop: '1rem' }}>
            <Bar data={dailyAttendanceData} options={chartOptions} />
          </div>
        </div>

        <div className="col-6 glass-panel" style={{ padding: '1.25rem' }}>
          <div className="card-header" style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
            <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
              <TrendingUp size={18} /> Weekly Attendance Trend
            </h3>
          </div>
          <div style={{ height: '240px', marginTop: '1rem' }}>
            <Line data={weeklyAttendanceData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Row 2: Assignment Doughnut & Progress Area & CGPA Bar */}
      <div className="dashboard-grid">
        <div className="col-4 glass-panel" style={{ padding: '1.25rem' }}>
          <div className="card-header" style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
            <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
              <PieChart size={18} /> Assignment Task Status
            </h3>
          </div>
          <div style={{ height: '230px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Doughnut data={assignmentStatusData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: textColor } } } }} />
          </div>
        </div>

        <div className="col-4 glass-panel" style={{ padding: '1.25rem' }}>
          <div className="card-header" style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
            <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
              <Activity size={18} /> Student Progress Area Chart
            </h3>
          </div>
          <div style={{ height: '230px', marginTop: '1rem' }}>
            <Line data={progressData} options={chartOptions} />
          </div>
        </div>

        <div className="col-4 glass-panel" style={{ padding: '1.25rem' }}>
          <div className="card-header" style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
            <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
              <Award size={18} /> CGPA Comparison Chart
            </h3>
          </div>
          <div style={{ height: '230px', marginTop: '1rem' }}>
            <Bar data={cgpaData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};
