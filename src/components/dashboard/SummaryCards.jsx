import React from 'react';
import { useMentor } from '../../context/MentorContext';
import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  Percent, 
  Award, 
  FileCheck2, 
  FileClock, 
  AlertTriangle 
} from 'lucide-react';

export const SummaryCards = () => {
  const { metrics } = useMentor();

  const cards = [
    {
      id: 'total',
      title: 'Total Students',
      value: metrics.total,
      subtext: 'Daily tracking active',
      icon: Users,
      color: '#3b82f6',
      bgGlow: 'rgba(59, 130, 246, 0.15)'
    },
    {
      id: 'present',
      title: 'Present Today',
      value: metrics.presentCount,
      subtext: `${((metrics.presentCount / metrics.total) * 100).toFixed(0)}% attendance rate`,
      icon: UserCheck,
      color: '#10b981',
      bgGlow: 'rgba(16, 185, 129, 0.15)'
    },
    {
      id: 'absent',
      title: 'Absent Today',
      value: metrics.absentCount,
      subtext: 'Requires attendance follow-up',
      icon: UserX,
      color: '#ef4444',
      bgGlow: 'rgba(239, 68, 68, 0.15)'
    },
    {
      id: 'late',
      title: 'Late Today',
      value: metrics.lateCount,
      subtext: 'Marked after 09:15 AM',
      icon: Clock,
      color: '#f59e0b',
      bgGlow: 'rgba(245, 158, 11, 0.15)'
    },
    {
      id: 'avg_attendance',
      title: 'Average Attendance',
      value: `${metrics.avgAttendance}%`,
      subtext: 'Weekly overall average',
      icon: Percent,
      color: '#06b6d4',
      bgGlow: 'rgba(6, 182, 212, 0.15)'
    },
    {
      id: 'avg_cgpa',
      title: 'Average CGPA',
      value: metrics.avgCgpa,
      subtext: 'Out of 4.0 scale',
      icon: Award,
      color: '#8b5cf6',
      bgGlow: 'rgba(139, 92, 246, 0.15)'
    },
    {
      id: 'submitted',
      title: 'Assignments Submitted',
      value: metrics.submittedAssignments,
      subtext: 'Sprint deliverables in',
      icon: FileCheck2,
      color: '#10b981',
      bgGlow: 'rgba(16, 185, 129, 0.15)'
    },
    {
      id: 'pending',
      title: 'Pending Assignments',
      value: metrics.pendingAssignments,
      subtext: 'Awaiting student turn-in',
      icon: FileClock,
      color: '#f59e0b',
      bgGlow: 'rgba(245, 158, 11, 0.15)'
    },
    {
      id: 'flagged',
      title: 'Needing Attention',
      value: metrics.flaggedCount,
      subtext: 'Flagged for mentor review',
      icon: AlertTriangle,
      color: '#ef4444',
      bgGlow: 'rgba(239, 68, 68, 0.15)'
    }
  ];

  return (
    <div className="summary-grid">
      {cards.map(card => {
        const Icon = card.icon;
        return (
          <div key={card.id} className="glass-panel summary-card glass-panel-hover">
            <div className="summary-card-header">
              <span className="summary-label">{card.title}</span>
              <div className="summary-icon" style={{ color: card.color, backgroundColor: card.bgGlow }}>
                <Icon size={22} />
              </div>
            </div>
            <div className="summary-value">{card.value}</div>
            <div className="summary-subtext">
              <span>{card.subtext}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
